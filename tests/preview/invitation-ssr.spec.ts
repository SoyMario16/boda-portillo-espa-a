import { readFile, readdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { format } from 'node:util'
import { reviewMobile } from './review-mobile'
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { createClient } from '@supabase/supabase-js'
import { SupabaseInvitationRepository } from '../../src/server/repositories/SupabaseInvitationRepository'
import { createInvitationToken, hashInvitationToken } from '../../src/server/security/invitation-token'
import { InvitationService } from '../../src/server/services/InvitationService'
import type { Database } from '../../src/types/database'

const url = URL.parse(process.env.SUPABASE_URL ?? '')
const secret = process.env.SUPABASE_SECRET_KEY
const accessSecret = process.env.INVITATION_RATE_LIMIT_SECRET
const siteUrl = process.env.SITE_URL
const eventId = process.env.INVITATION_EVENT_ID
if (!url || url.hostname !== '127.0.0.1' || !secret || !accessSecret || !siteUrl || !eventId) {
  throw new Error('Prepara el Supabase local y las variables de la prueba SSR.')
}

const client = createClient<Database>(url.origin, secret, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const service = new InvitationService(new SupabaseInvitationRepository(client), { eventId, siteUrl, accessSecret })
const dist = resolve('dist')
const familyA = 'Familia ficticia A <em>invitada</em> ' + 'NombreLargo'.repeat(8)
const familyB = 'Familia ficticia B'
const privateHeaders = {
  'cache-control': 'private, no-store',
  'cdn-cache-control': 'no-store',
  'netlify-cdn-cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow',
  'referrer-policy': 'no-referrer',
}

type Handler = (request: Request, context: { ip?: string }) => Promise<Response>
let invoke: Handler
let origin: string
let linkA: URL
let linkB: URL
let revokedLink: URL
let invitationA: string
let invitationB: string
let server: ReturnType<typeof createServer>
// Each browser scenario represents a separate synthetic household. Reloads
// within one scenario share a client, including all seven visual viewports.
let household = 70
test.beforeEach(() => { household++ })

test.beforeAll(async () => {
  const { error } = await client.from('events').insert({
    id: eventId, slug: `evento-preview-${eventId}`, couple_display_name: 'Pareja ficticia',
    rsvp_deadline_at: new Date(Date.now() - 3_600_000).toISOString(),
    invitation_expires_at: new Date(Date.now() + 3_600_000).toISOString(),
  })
  if (error) throw new Error('No se pudo preparar el evento ficticio.')

  const a = await service.issue({ displayName: familyA, reservedPasses: 1 })
  const b = await service.issue({ displayName: familyB, reservedPasses: 4 })
  const revoked = await service.issue({ displayName: 'Familia ficticia revocada', reservedPasses: 2 })
  invitationA = a.invitationId
  invitationB = b.invitationId
  linkA = new URL(a.url)
  linkB = new URL(b.url)
  revokedLink = new URL(revoked.url)
  const updates = await Promise.all([
    client.from('invitations').update({ active: false }).eq('id', revoked.invitationId),
    client.from('rsvps').insert({ invitation_id: invitationB, status: 'confirmed', attendee_count: 2, source: 'web' }),
  ])
  if (updates.some((update) => update.error)) throw new Error('No se pudieron completar los fixtures de SSR.')

  const moduleUrl = pathToFileURL(resolve('.netlify/v1/functions/ssr/ssr.mjs')).href
  const entry: { default: Handler } = await import(moduleUrl)
  invoke = entry.default
  const mime = new Map([
    ['.css', 'text/css'], ['.js', 'text/javascript'], ['.png', 'image/png'],
    ['.svg', 'image/svg+xml'], ['.woff2', 'font/woff2'], ['.webp', 'image/webp'],
  ])
  server = createServer(async (request, outgoing) => {
    try {
      const requestUrl = new URL(request.url ?? '/', origin)
      const file = resolve(dist, `.${decodeURIComponent(requestUrl.pathname)}`)
      const contentType = mime.get(extname(file))
      if (contentType && file.startsWith(dist + sep)) {
        outgoing.writeHead(200, { 'Content-Type': contentType })
        outgoing.end(await readFile(file))
        return
      }
      const headers = new Headers(Object.entries(request.headers).flatMap(([key, value]) =>
        typeof value === 'string' ? [[key, value]] : []))
      // Translate only the exact loopback origin to the configured test site.
      if (headers.get('origin') === origin) headers.set('origin', new URL(siteUrl!).origin)
      const chunks: Buffer[] = []
      if (request.method === 'POST') {
        for await (const chunk of request) chunks.push(chunk)
      }
      const body = chunks.length ? Buffer.concat(chunks) : undefined
      const response = await invoke(new Request(requestUrl, { method: request.method, headers, body }), {
        ip: '192.0.2.' + household,
      })
      outgoing.writeHead(response.status, Object.fromEntries(response.headers))
      outgoing.end(Buffer.from(await response.arrayBuffer()))
    } catch {
      if (!outgoing.headersSent) outgoing.writeHead(500)
      outgoing.end()
    }
  })
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('No se pudo iniciar la vista previa local.')
  origin = `http://127.0.0.1:${address.port}`
})

test.afterAll(async () => {
  if (server) await new Promise<void>((done) => server.close(() => done()))
})

function expectPrivate(headers: Headers) {
  for (const [key, value] of Object.entries(privateHeaders)) expect(headers.get(key)).toBe(value)
  expect(headers.get('set-cookie')).toBeNull()
}

async function invitationState() {
  const ids = [invitationA, invitationB]
  const [invitations, rsvps, history] = await Promise.all([
    client.from('invitations').select('id,updated_at,active').in('id', ids).order('id'),
    client.from('rsvps').select('*').in('invitation_id', ids).order('invitation_id'),
    client.from('rsvp_history').select('id').in('invitation_id', ids).order('id'),
  ])
  if (invitations.error || rsvps.error || history.error) throw new Error('No se pudo verificar el estado de RSVP.')
  return { invitations: invitations.data, rsvps: rsvps.data, history: history.data }
}

test('QA móvil con RSVP abierto, texto largo y navegación por teclado', async ({ page }) => {
  test.setTimeout(240000)
  const group = await service.issue({ displayName: 'Familia de prueba con apellidos extensos ' + 'Apellido'.repeat(4), reservedPasses: 4 })
  const change = async (open: boolean) => {
    const { error } = await client.from('events').update({
      web_rsvp_policy: open ? 'editable' : 'disabled',
      rsvp_deadline_at: new Date(Date.now() + (open ? 1800000 : -3600000)).toISOString(),
    }).eq('id', eventId!)
    expect(error).toBeNull()
  }
  await change(true)
  try {
    await reviewMobile(page, origin + new URL(group.url).pathname)
  } finally {
    await change(false)
  }
})

test('alterna enlaces, recarga en el mismo navegador y mantiene la portada genérica', async ({ page }) => {
  const externalRequests: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) externalRequests.push(request.resourceType())
  })
  await page.setViewportSize({ width: 320, height: 690 })
  const response = await page.goto(origin + linkA.pathname)
  expect(response?.status()).toBe(200)
  expectPrivate(new Headers(response?.headers()))
  const policy = response?.headers()['content-security-policy']?.split(';').map(rule => rule.trim())
  expect(policy).toEqual(expect.arrayContaining([
    "default-src 'none'", "script-src 'self'", "connect-src 'self'", "base-uri 'none'",
    "form-action 'none'", "frame-ancestors 'none'",
  ]))
  await expect(page.getByRole('heading', { name: familyA, exact: true })).toBeVisible()
  await expect(page.locator('.reservation')).toHaveText(/para ti\s*01\s*Pase\s*$/)
  await expect(page.getByRole('heading', { name: 'El gran día' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Celebración' })).toBeVisible()
  await expect(page.locator('.activity time[datetime="2027-01-17T00:00:00Z"]')).toHaveText('6:00 p. m.')
  const maps = page.getByRole('link', { name: 'Ver ubicación · celebración' })
  await expect(maps).toHaveAttribute('href', 'https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7')
  await expect(maps).toHaveAttribute('referrerpolicy', 'no-referrer')
  await expect(page.getByRole('link', { name: /Descargar calendario/ })).toHaveAttribute('href', '/api/calendar.ics')
  await expect(page.getByRole('link', { name: /Google Calendar/ })).toHaveCount(0)
  await expect(page.locator('.countdown-units')).toBeVisible()
  await expect(page.locator('audio, [data-music-source]')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Lluvia de sobres' })).toBeVisible()
  await expect(page.locator('.gift p')).toHaveText(/habrá una lluvia de sobres\./)
  await expect(page.locator('.finale')).toContainText('Nos alegrará verlos el 16 de enero.')
  await expect(page.locator('.date-actions time .script')).toHaveText('16 de enero')
  await expect(page.locator('.date-actions time .rubric')).toHaveText('sábado · 2027')
  await expect(page.locator('main em')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)

  await page.goto(origin + linkB.pathname)
  await expect(page.getByRole('heading', { name: familyB, exact: true })).toBeVisible()
  await expect(page.locator('.reservation')).toHaveText(/para ustedes\s*04\s*Pases\s*$/)
  await expect(page.getByRole('heading', { name: familyA })).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('heading', { name: familyB })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: familyA, exact: true })).toBeVisible()
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(violations).toEqual([])
  expect(externalRequests).toEqual([])

  await page.goto(origin)
  await expect(page.getByRole('heading', { name: 'Verificación técnica' })).toBeVisible()
  await expect(page.getByText(familyA)).toHaveCount(0)
  await expect(page.getByText(familyB)).toHaveCount(0)
})

test('la dedicatoria SSR admite nombres cortos y familias con distintos cupos', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  for (const [displayName, reservedPasses] of [
    ['Sol', 1], ['Dúo de prueba', 2], ['Familia sintética de apellidos muy extensos', 4],
    ['Grupo ficticio', 12], ['Grupo de prueba límite', 2147483647],
  ] as const) {
    const link = await service.issue({ displayName, reservedPasses })
    await page.goto(origin + new URL(link.url).pathname)
    await expect(page.locator('#invitado')).toHaveText(displayName)
    await expect(page.locator('.number')).toHaveText(String(reservedPasses).padStart(2, '0'))
    await expect(page.locator('.reservation .rubric')).toHaveText(reservedPasses === 1 ? 'Pase' : 'Pases')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
})

test('las vistas previas usan metadatos genéricos y GET, HEAD y POST preservan el RSVP', async () => {
  const before = await invitationState()
  const headers = { 'User-Agent': 'WhatsApp/2.26 Preview', Forwarded: 'for=192.0.2.100' }
  for (const link of [linkA, linkB]) {
    const preview = await invoke(new Request(link, { headers }), { ip: '192.0.2.31' })
    expect(preview.status).toBe(200)
    expectPrivate(preview.headers)
    const html = await preview.text()
    const head = html.slice(0, html.indexOf('</head>'))
    expect(head).toContain('property="og:title" content="Invitación de boda"')
    expect(head).toContain('name="robots" content="noindex, nofollow"')
    expect([familyA, familyB, '/i/', invitationA, invitationB].some((value) => head.includes(value))).toBe(false)
    expect(html.includes(link.pathname.slice(3))).toBe(false)
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    expect(scripts.length).toBeGreaterThan(0)
    expect(scripts.every(([, attributes, code]) => /\bsrc="\/_astro\//.test(attributes) && !code.trim())).toBe(true)
  }
  const head = await invoke(new Request(linkB, { method: 'HEAD' }), { ip: '192.0.2.31' })
  expect(head.status).toBe(200)
  expectPrivate(head.headers)
  expect(await head.text()).toBe('')
  const post = await invoke(new Request(linkB, { method: 'POST' }), { ip: '192.0.2.31' })
  expect(post.status).toBe(405)
  expect(post.headers.get('allow')).toBe('GET, HEAD')
  expectPrivate(post.headers)
  expect(await invitationState()).toEqual(before)
})

test('abre con teclado, reproduce la transición local y mueve el foco sin cambiar el RSVP', async ({ page }) => {
  const before = await invitationState()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(origin + linkA.pathname)
  const open = page.getByRole('button', { name: 'Abrir invitación' })
  await expect(open).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(open).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('[data-letter]')).toHaveAttribute('style', /translate/)
  await expect(page.locator('[data-flap]')).toHaveAttribute('style', /rotateX/)
  await expect(page.locator('[data-envelope]')).toBeHidden()
  await expect(page.locator('#portada')).toBeFocused()
  await expect(page.locator('.cover .crest')).toBeInViewport()
  await expect(page.locator('section[aria-labelledby="portada"] time')).toHaveText('16 de enero de 2027')
  expect(await invitationState()).toEqual(before)
})

test('omitir y movimiento reducido revelan la portada sin descargar GSAP', async ({ page }) => {
  const animation = /\/_astro\/envelope\.[\w-]+\.js$/i
  let loads = 0
  page.on('request', (request) => { if (animation.test(request.url())) loads++ })
  await page.setViewportSize({ width: 430, height: 850 })
  await page.goto(origin + linkB.pathname)
  await expect(page.getByRole('button', { name: 'Abrir invitación' })).toBeVisible()
  await page.getByRole('link', { name: 'Omitir apertura' }).click()
  await expect(page.locator('#portada')).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(430)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(origin + linkB.pathname)
  await page.getByRole('button', { name: 'Abrir invitación' }).click()
  await expect(page.locator('[data-envelope]')).toBeHidden()
  await expect(page.locator('#portada')).toBeFocused()
  expect(loads).toBe(0)
})

test('el acceso directo funciona sin JavaScript y si falla la carga de la animación', async ({ browser, page }) => {
  const noJs = await browser.newContext({ javaScriptEnabled: false })
  try {
    const guest = await noJs.newPage()
    await guest.goto(origin + linkA.pathname)
    await guest.getByRole('link', { name: 'Omitir apertura' }).click()
    await expect(guest.locator('#portada')).toBeInViewport()
    await expect(guest.locator('.reservation')).toHaveText(/para ti\s*01\s*Pase\s*$/)
  } finally {
    await noJs.close()
  }

  let attempted = false
  await page.route(/\/_astro\/envelope\.[\w-]+\.js$/i, (route) => {
    attempted = true
    return route.abort()
  })
  await page.goto(origin + linkA.pathname)
  await page.getByRole('button', { name: 'Abrir invitación' }).click()
  await expect(page.locator('#portada')).toBeFocused()
  expect(attempted).toBe(true)
})

test('POST RSVP valida origen, cupos, edición, cierre y límites en la función compilada', async () => {
  const issued = await service.issue({ displayName: 'Grupo RSVP ficticio', reservedPasses: 4 })
  const token = new URL(issued.url).pathname.slice(3)
  const input = { token, status: 'confirmed', attendeeCount: 1, expectedVersion: 0 }
  const api = new URL('/api/rsvp', siteUrl)
  async function post(body: object, status: number, origin = api.origin, ip = '192.0.2.128') {
    const response = await invoke(new Request(api, {
      method: 'POST', headers: { origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    }), { ip })
    expect(response.status).toBe(status)
    expectPrivate(response.headers)
    const text = await response.text()
    expect(text.includes(token)).toBe(false)
    return JSON.parse(text) as unknown
  }
  expect((await invoke(new Request(api), { ip: '192.0.2.128' })).status).toBe(405)
  await post(input, 403, 'https://otro.example')
  await post(input, 403, '')
  await post(input, 410)
  const update = await client.from('events').update({
    web_rsvp_policy: 'editable', rsvp_deadline_at: new Date(Date.now() + 600000).toISOString(),
  }).eq('id', eventId!)
  expect(update.error).toBeNull()
  try {
    await post({ ...input, token: createInvitationToken() }, 404)
    await post({ ...input, source: 'admin' }, 422)
    await post({ ...input, invitationId: invitationB }, 422)
    await post({ ...input, eventId }, 422)
    for (const [type, body] of [
      ['application/json', '{'], ['text/plain', JSON.stringify(input)],
    ] as const) {
      const rejected = await invoke(new Request(api, {
        method: 'POST', headers: { origin: api.origin, 'Content-Type': type }, body,
      }), { ip: '192.0.2.128' })
      expect(rejected.status).toBe(422)
      expectPrivate(rejected.headers)
    }
    await post({ ...input, token: 'x'.repeat(3000) }, 422)
    for (const attendeeCount of [0, -1, 1.2, 5]) await post({ ...input, attendeeCount }, 422)
    for (const attendeeCount of [1, 2, 3, 4]) {
      const change = { ...input, attendeeCount, expectedVersion: attendeeCount - 1 }
      const saved = await post(change, 200)
      expect(saved).toEqual({ status: 'confirmed', attendeeCount, version: attendeeCount, updatedAt: expect.any(String) })
      expect(await post(change, 200)).toEqual(saved)
    }
    await post(input, 409)
    await post({ ...input, status: 'declined', attendeeCount: 0, expectedVersion: 4 }, 200)
    const limited = await Promise.all(Array.from({ length: 61 }, () => invoke(new Request(api, {
      method: 'POST', headers: { origin: api.origin, 'Content-Type': 'application/json' }, body: '{}',
    }), { ip: '192.0.2.129' })))
    expect(limited.find(r => r.status === 429)?.headers.get('retry-after')).toBe('60')
    await post(input, 500, api.origin, '')
  } finally {
    const restored = await client.from('events').update({
      web_rsvp_policy: 'disabled', rsvp_deadline_at: new Date(Date.now() - 3600000).toISOString(),
    }).eq('id', eventId!)
    expect(restored.error).toBeNull()
  }
})

test('la familia confirma, recarga y declina con la versión vigente', async ({ page, browser }) => {
  const group = await service.issue({ displayName: 'Grupo sintético del formulario', reservedPasses: 4 })
  const path = origin + new URL(group.url).pathname + '#asistencia'
  const setDeadline = async (offset: number, policy = 'editable') => {
    const { error } = await client.from('events').update({
      web_rsvp_policy: policy, rsvp_deadline_at: new Date(Date.now() + offset).toISOString(),
    }).eq('id', eventId!)
    expect(error).toBeNull()
  }
  await setDeadline(600000)
  try {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    const panel = page.locator('#asistencia')
    const submit = panel.getByRole('button', { name: 'Guardar respuesta' })
    await submit.click()
    await expect(panel.getByRole('alert')).toBeVisible()
    await panel.getByLabel('Sí, asistiré').check()
    const count = panel.getByRole('combobox')
    await expect(count.locator('option')).toHaveCount(4)
    await count.evaluate(el => el.append(new Option('5', '5')))
    await count.selectOption('5')
    const chat = panel.getByRole('link', { name: 'Abrir WhatsApp' })
    const syntheticChat = process.env.WHATSAPP_NUMBER === '12025550100'
    await expect(chat).toHaveCount(0)
    await submit.click()
    await expect(panel.getByRole('alert')).toContainText('entre 1 y 4')
    await count.selectOption('3')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    const axe = await new AxeBuilder({ page }).include('#asistencia').withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
    expect(axe.violations.map(v => v.id)).toEqual([])
    await page.route('**/api/rsvp', route => route.abort(), { times: 1 })
    await submit.click()
    await expect(panel.getByRole('status')).toContainText('No pudimos verificar')
    await expect(panel).toContainText('Respuesta pendiente')
    const db = async () => {
      const { data, error } = await client.from('rsvps').select('status,attendee_count,version')
        .eq('invitation_id', group.invitationId).maybeSingle()
      expect(error).toBeNull()
      return data
    }
    expect(await db()).toBeNull()
    if (syntheticChat) {
      await expect(panel).toContainText('Abrir el chat no registra')
      let referer: string | undefined
      await page.context().route('https://wa.me/**', async route => {
        referer = (await route.request().allHeaders()).referer
        await route.fulfill({ contentType: 'text/plain', body: 'Destino interceptado' })
      })
      const [popup] = await Promise.all([page.context().waitForEvent('page'), chat.click()])
      await popup.waitForLoadState()
      const target = new URL(popup.url())
      expect(target.origin + target.pathname).toBe('https://wa.me/12025550100')
      expect(target.searchParams.get('text')).toBe('Hola, Mario y Dorita. Invitación de Grupo sintético del formulario. Sí asistiremos. Total de asistentes: 3.')
      expect(target.href.includes(new URL(group.url).pathname.slice(3))).toBe(false)
      expect(referer).toBeUndefined()
      await popup.close()
      await expect(panel).toContainText('Respuesta pendiente')
      expect(await db()).toBeNull()
    } else if (!process.env.WHATSAPP_NUMBER) {
      await expect(chat).toHaveCount(0)
      await expect(panel).toContainText('a quien te envió la invitación')
    }
    const stale = await page.context().newPage()
    await stale.goto(path)
    await stale.getByLabel('No asistiré').check()
    let requests = 0
    await page.route('**/api/rsvp', async route => {
      requests++
      await new Promise(resolve => setTimeout(resolve, 350))
      await route.continue()
    })
    await panel.getByRole('button', { name: 'Reintentar' }).evaluate((button: HTMLButtonElement) => {
      button.click()
      button.click()
    })
    await expect(panel.getByRole('status')).toContainText('Enviando')
    await expect(panel.getByRole('button')).toBeDisabled()
    await expect(panel).toContainText('3 asistentes confirmados')
    expect(requests).toBe(1)
    expect(await db()).toEqual({ status: 'confirmed', attendee_count: 3, version: 1 })
    await stale.getByText('Guardar respuesta').click()
    await expect(stale.locator('#asistencia [role=status]')).toContainText('Recarga')
    await stale.getByText('Recargar invitación').click()
    await expect(stale.locator('#asistencia')).toContainText('3 asistentes confirmados')
    await stale.close()
    await page.reload()
    await expect(panel).toContainText('3 asistentes confirmados')
    await panel.getByText('Editar respuesta').click()
    await expect(count).toHaveValue('3')
    await panel.getByLabel('No asistiré').check()
    if (syntheticChat) await expect(chat).toHaveAttribute('href', /No\+podremos.*asistentes%3A\+0/)
    await submit.click()
    await expect(panel).toContainText('Respuesta guardada')
    expect(await db()).toEqual({ status: 'declined', attendee_count: 0, version: 2 })
    const guest = await browser.newPage({ javaScriptEnabled: false })
    await guest.goto(path)
    await expect(guest.locator('#asistencia')).toContainText('Respuesta guardada')
    await expect(guest.locator('#asistencia')).toContainText('WhatsApp')
    if (syntheticChat) await expect(guest.getByRole('link', { name: 'Abrir WhatsApp' })).toHaveAttribute('href', /coordinar/)
    await guest.close()
    await panel.getByText('Editar respuesta').click()
    await panel.getByLabel('Sí, asistiré').check()
    await setDeadline(-3600000)
    await submit.click()
    await expect(panel).toContainText('ha terminado')
    expect(await db()).toEqual({ status: 'declined', attendee_count: 0, version: 2 })
    await page.reload()
    await expect(panel).toContainText('ha terminado')
    await expect(panel.locator('form')).toHaveCount(0)
    await expect(chat).toHaveCount(0)
  } finally {
    await setDeadline(-3600000, 'disabled')
  }
})

test('si se pierde la respuesta después del commit, el reintento conserva una sola confirmación', async ({ page }) => {
  const group = await service.issue({ displayName: 'Reintento sintético', reservedPasses: 2 })
  const deadline = async (open: boolean) => {
    const { error } = await client.from('events').update({
      web_rsvp_policy: open ? 'editable' : 'disabled',
      rsvp_deadline_at: new Date(Date.now() + (open ? 600000 : -3600000)).toISOString(),
    }).eq('id', eventId!)
    expect(error).toBeNull()
  }
  await deadline(true)
  try {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(origin + new URL(group.url).pathname + '#asistencia')
    const panel = page.locator('#asistencia')
    await panel.getByLabel('Sí, asistiré').check()
    await panel.getByRole('combobox').selectOption('2')
    let committed = false
    await page.route('**/api/rsvp', async route => {
      const response = await route.fetch()
      committed = response.status() === 200
      await route.abort()
    }, { times: 1 })
    await panel.getByText('Guardar respuesta').click()
    await expect(panel.getByRole('status')).toContainText('No pudimos verificar')
    await expect(panel).toContainText('Respuesta pendiente')
    expect(committed).toBe(true)
    await panel.getByRole('button', { name: 'Reintentar' }).click()
    await expect(panel).toContainText('2 asistentes confirmados')
    const result = await client.from('rsvp_history').select('new_count').eq('invitation_id', group.invitationId)
    expect(result.error).toBeNull()
    expect(result.data).toEqual([{ new_count: 2 }])
  } finally {
    await deadline(false)
  }
})

test('presenta un error uniforme y mantiene las cabeceras ante limitación o fallo', async () => {
  const html: string[] = []
  for (const path of ['/i/manipulado', `/i/${createInvitationToken()}`, revokedLink.pathname]) {
    const response = await invoke(new Request(new URL(path, siteUrl)), { ip: '192.0.2.33' })
    expect(response.status).toBe(404)
    expectPrivate(response.headers)
    expect(response.headers.get('content-security-policy')).toContain("script-src 'none'")
    html.push(await response.text())
  }
  expect(new Set(html).size).toBe(1)
  expect(html[0]).toContain('Invitación no disponible')
  const unavailable = await invoke(new Request(linkA), {})
  expect(unavailable.status).toBe(503)
  expectPrivate(unavailable.headers)
  const limited = await Promise.all(Array.from({ length: 61 }, (_, index) =>
    invoke(new Request(new URL('/i/manipulado', linkA), {
      headers: { 'X-Forwarded-For': `198.51.100.${index + 1}` },
    }), { ip: '192.0.2.34' })))
  const blocked = limited.find((response) => response.status === 429)
  expect(blocked).toBeDefined()
  if (!blocked) throw new Error('El limitador no respondió con HTTP 429.')
  expectPrivate(blocked.headers)
  expect(blocked.headers.get('retry-after')).toBe('60')
})

test('los recursos públicos y los logs de la función excluyen credenciales y datos de familias', async () => {
  const token = linkA.pathname.slice(3)
  const sensitive = [familyA, familyB, invitationA, invitationB, token, linkB.pathname.slice(3), hashInvitationToken(token),
    secret, accessSecret, eventId]
  if (process.env.INVITATION_DELIVERY_KEY) sensitive.push(process.env.INVITATION_DELIVERY_KEY)
  const clientOnlyForbidden = [...sensitive, 'resolve_invitation', 'consume_invitation_access', 'Salón de demostración']
  for (const path of ['/__evento', '/__evento/boda.ics', '/__movimiento', '/audio/prueba-43.wav']) {
    const response = await invoke(new Request(new URL(path, siteUrl)), { ip: '192.0.2.38' })
    expect(response.status).toBe(404)
    expect(await response.text()).not.toContain('Salón de demostración')
  }
  const calendar = await invoke(new Request(new URL('/api/calendar.ics', siteUrl)), { ip: '192.0.2.38' })
  expect(calendar.status).toBe(200)
  const ical = await calendar.text()
  expect(ical).toContain('DTSTART:20270117T000000Z')
  expect(ical).toContain('LOCATION:Balneario Atulapa')
  expect(ical).not.toContain('DTEND:')
  for (const file of await readdir(dist, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue
    const contents = await readFile(resolve(file.parentPath, file.name))
    expect(clientOnlyForbidden.some((value) => contents.includes(value))).toBe(false)
  }

  const calls: string[] = []
  const methods = ['log', 'debug', 'info', 'warn', 'error'] as const
  const originals = methods.map((method) => console[method])
  try {
    for (const method of methods) console[method] = (...args: unknown[]) => { calls.push(format(...args)) }
    const results = await Promise.all([linkA, revokedLink].map((link) => invoke(new Request(link), { ip: '192.0.2.35' })))
    expect(results.map((item) => item.status)).toEqual([200, 404])
    await Promise.all(results.map((item) => item.text()))
  } finally {
    methods.forEach((method, index) => { console[method] = originals[index]! })
  }
  expect(calls.some((entry) => sensitive.some((value) => entry.includes(value ?? '')))).toBe(false)
})
