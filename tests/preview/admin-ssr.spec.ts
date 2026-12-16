import { execFileSync } from 'node:child_process'
import { randomBytes, randomUUID } from 'node:crypto'
import { createInvitationToken, hashInvitationToken } from '../../src/server/security/invitation-token'
import { deliveryCsv, type Issued } from '../../src/components/admin/delivery'
import { reconcile } from '../../scripts/validar-entrega'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { expect, test } from '@playwright/test'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '../../src/types/database'

const site = process.env.SITE_URL!
const url = process.env.SUPABASE_URL!
const event = randomUUID()
if (url !== 'http://127.0.0.1:54321' || !process.env.SUPABASE_PUBLISHABLE_KEY ||
    !/^[a-f0-9-]{36}$/.test(event)) throw new Error('Se requiere el Supabase local de pruebas.')
const service = createClient<Database>(url, process.env.SUPABASE_SECRET_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
})
type Entry = (request: Request, context: { ip: string }) => Promise<Response>
let invoke: Entry
test.beforeAll(async () => {
  process.env.INVITATION_EVENT_ID = event
  process.env.INVITATION_DELIVERY_KEY = randomBytes(32).toString('base64url')
  invoke = (await import(pathToFileURL(resolve('.netlify/v1/functions/ssr/ssr.mjs')).href)).default
})

function call(path: string, cookie = '', body?: URLSearchParams, origin = site) {
  return invoke(new Request(new URL(path, site), {
    method: body ? 'POST' : 'GET', headers: { cookie, origin }, body,
  }), { ip: '192.0.2.61' })
}

test('deniega sesión anónima, flags, alta pública, métodos y orígenes incorrectos', async () => {
  const session = await call('/api/admin/session?role=admin', 'role=admin')
  expect(session.status).toBe(401)
  expect(session.headers.get('cache-control')).toBe('private, no-store')
  expect((await call('/admin')).status).toBe(303)
  expect((await call('/admin/login')).status).toBe(200)
  expect((await call('/api/admin/signup')).status).toBe(404)
  expect((await call('/api/admin/invitations')).status).toBe(401)
  for (const path of ['/api/admin/export', '/api/admin/rsvp']) {
    expect((await call(path)).status).toBe(401)
    expect((await call(path, '', new URLSearchParams())).status).toBe(path.endsWith('export') ? 405 : 401)
  }
  for (const path of ['/api/admin/login', '/api/admin/logout']) {
    expect((await call(path)).status).toBe(405)
    expect((await call(path, '', new URLSearchParams(), 'https://otro.example')).status).toBe(403)
  }
})

test('el formulario conserva el origen al enviar desde Chromium', async ({ page }) => {
  const login = await call('/admin/login')
  const html = await login.text()
  let origin: string | undefined
  await page.route('**/*', async route => {
    const request = route.request()
    if (request.method() === 'POST') {
      origin = (await request.allHeaders()).origin
      await route.fulfill({ status: 200, body: 'Recibido' })
    } else if (request.isNavigationRequest()) {
      await route.fulfill({ headers: Object.fromEntries(login.headers), body: html })
    } else await route.abort()
  })
  await page.goto(new URL('/admin/login', site).href)
  await page.getByLabel('Correo electrónico').fill('prueba@example.test')
  await page.getByLabel('Contraseña').fill(randomUUID())
  await page.getByRole('button').click()
  expect(origin).toBe(new URL(site).origin)
})

test('comprueba membresía, evento, cambio de rol, revocación y cierre real de Auth', async () => {
  const email = randomUUID() + '@example.test'
  const password = randomBytes(24).toString('hex')
  const account = await service.auth.admin.createUser({ email, password, email_confirm: true })
  const id = account.data.user?.id
  if (!id || !/^[a-f0-9-]{36}$/.test(id)) throw new Error('Falta la cuenta sintética.')
  const other = randomUUID()
  // Maintenance only, limited to this disposable user. No service-role grants on memberships.
  function assign(eventId: string, role: 'admin' | 'operator') {
    execFileSync('docker', ['exec', 'supabase_db_boda-portillo-espa-a', 'psql', '-U', 'postgres',
      '-v', 'ON_ERROR_STOP=1', '-c', `insert into public.event_admins(event_id,user_id,role)
        values ('${eventId}','${id}','${role}') on conflict(event_id,user_id) do update set role=excluded.role`])
  }
  const admin = (cookie: string, payload?: object, group?: string) => invoke(new Request(
    new URL('/api/admin/invitations' + (group ? '/' + group : ''), site), {
      method: group ? 'PATCH' : payload ? 'POST' : 'GET',
      headers: { cookie, origin: site, 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    }), { ip: '192.0.2.62' })
  const login = () => call('/api/admin/login', '', new URLSearchParams({ email, password }))
  try {
    const fixture = await service.from('events').insert([event, other].map(key => ({
      id: key, slug: 'admin-test-' + key, couple_display_name: 'Evento sintético',
      invitation_expires_at: new Date(Date.now() + 3600000).toISOString(),
      rsvp_deadline_at: new Date(Date.now() + 1800000).toISOString(), web_rsvp_policy: 'editable',
    })))
    expect(fixture.error).toBeNull()
    expect((await login()).headers.get('location')).toContain('error=1')
    assign(other, 'admin')
    expect((await login()).headers.get('location')).toContain('error=1')
    assign(event, 'operator')
    expect((await login()).headers.get('location')).toContain('error=1')
    assign(event, 'admin')
    const response = await login()
    expect(response.status).toBe(303)
    const values = response.headers.getSetCookie()
    expect(values.length > 0 && values.every(v => /HttpOnly/i.test(v) && /SameSite=Strict/i.test(v)
      && /; Secure/i.test(v))).toBe(true)
    const cookie = values.map(v => v.split(';')[0]).join('; ')
    const status = () => call('/api/admin/session?role=admin&event=' + other, cookie)
    expect(await (await status()).json()).toEqual({ role: 'admin' })
    assign(event, 'operator')
    expect((await admin(cookie)).status).toBe(401)
    expect((await call('/api/admin/export',cookie)).status).toBe(401)
    expect((await admin(cookie, {action:'preview'})).status).toBe(401)
    execFileSync('docker', ['exec', 'supabase_db_boda-portillo-espa-a', 'psql', '-U', 'postgres',
      '-v', 'ON_ERROR_STOP=1', '-c', `delete from public.event_admins where user_id='${id}' and event_id='${event}'`])
    expect((await status()).status).toBe(401)
    assign(event, 'admin')
    expect(await (await status()).json()).toEqual({ role: 'admin' })
    const source = { csv: 'display_name,reserved_passes\nFamilia ficticia,3\nFamilia B,1' }
    const preview = () => admin(cookie, { action: 'preview', source })
    expect((await admin(cookie, { action: 'preview', source: { csv: source.csv + '\nX,0' } })).status).toBe(422)
    const { ticket } = await (await preview()).json()
    const issue = () => admin(cookie, { action: 'issue', source, ticket, separate: false })
    const attempts = await Promise.all([issue(), issue()])
    expect(attempts.map(r => r.status).sort()).toEqual([201,409])
    const emission = attempts.find(r => r.status === 201)!
    expect(emission.headers.get('cache-control')).toBe('private, no-store')
    const { issued } = await emission.json()
    expect(issued.length).toBe(2)
    const delivery = async () => (await admin(cookie, {action:'delivery'})).json()
    const initial = await delivery()
    expect(initial.issued.length).toBe(2)
    expect(reconcile(source.csv, 2, 4, {
      origin: site, general: deliveryCsv(initial.issued, true), issued: deliveryCsv(issued),
    })).toEqual({ groups: 2, passes: 4, links: 2 })
    for (const row of initial.issued as Issued[]) {
      const page = await invoke(new Request(row.url), { ip: '192.0.2.64' })
      expect(page.status).toBe(200)
      const html = await page.text()
      const head = html.split('</head>')[0]
      expect(head.includes('property="og:title" content="Invitación de boda"')).toBe(true)
      expect([row.name, '/i/', new URL(row.url).pathname.slice(3)].some(v => head.includes(v))).toBe(false)
      expect(html.includes('>' + row.name + '</h2>')).toBe(true)
      expect(html.includes(row.passes === 1 ? 'Hemos reservado 1 espacio para ti.' : 'Hemos reservado 3 espacios para ti.')).toBe(true)
    }
    expect(initial.issued.every((row: {url:string}) => issued.some((i: {url:string}) => i.url === row.url))).toBe(true)
    const before = await (await admin(cookie)).json()
    expect(before.groups).toHaveLength(2)
    expect(JSON.stringify(before).includes('/i/')).toBe(false)
    expect(Object.keys(before.groups[0]).sort()).toEqual(['active','confirmed','id','name','passes'])
    const repeated = await (await preview()).json()
    expect(repeated.repeated).toBe(true)
    expect((await admin(cookie, { action:'issue', source, ticket: repeated.ticket, separate:false })).status).toBe(409)
    const group = before.groups.find((g: { passes: number }) => g.passes === 3)
    // Carry the same synthetic household from CSV issuance to web and manual reconciliation.
    const token = new URL(issued[0].url).pathname.slice(3)
    const rsvp = await invoke(new Request(new URL('/api/rsvp', site), {
      method: 'POST', headers: { origin: site, 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, status: 'confirmed', attendeeCount: 2, expectedVersion: 0 }),
    }), { ip: '192.0.2.65' })
    expect(rsvp.status).toBe(200)
    expect(await rsvp.json()).toMatchObject({ status: 'confirmed', attendeeCount: 2, version: 1 })
    const edit = { action:'edit', name:'Familia nueva', passes:'1', revision:1 }
    expect((await admin(cookie, edit, group.id)).status).toBe(409)
    expect((await admin(cookie, { ...edit, passes:'2' }, group.id)).status).toBe(200)
    const open = async (url: string) => (await invoke(new Request(url), {ip:'192.0.2.63'})).status
    expect(await open(issued[0].url)).toBe(200)
    expect((await admin(cookie, { action:'revoke', revision:2, confirmed:true }, group.id)).status).toBe(200)
    expect(await open(issued[0].url)).toBe(404)
    expect((await delivery()).issued.length).toBe(1)
    const rotate = { action:'reissue', revision:3, confirmed:true }
    const replacement = await admin(cookie, rotate, group.id)
    expect(replacement.status).toBe(200)
    const newUrl = (await replacement.json()).url
    expect(await open(newUrl)).toBe(200)
    expect(await open(issued[0].url)).toBe(404)
    expect((await admin(cookie, rotate, group.id)).status).toBe(409)
    expect((await service.from('rsvps').select('attendee_count,version').eq('invitation_id',group.id).single()).data)
      .toEqual({ attendee_count:2, version:1 })
    const report = async () => (await call('/api/admin/rsvp', cookie)).json()
    const manual = (payload: object, origin = site) => invoke(new Request(new URL('/api/admin/rsvp', site), {
      method: 'POST', headers: { cookie, origin, 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    }), { ip: '192.0.2.64' })
    const input = { id: group.id, version: 1, action: 'record', count: 1 }
    expect((await manual(input,'https://otro.example')).status).toBe(403)
    expect((await manual({ ...input, actor: id })).status).toBe(422)
    expect((await manual({ ...input, count: 3 })).status).toBe(422)
    expect((await manual({ ...input, count: 2 })).status).toBe(200)
    expect(await (await manual(input)).json()).toEqual({ code: 'review_required' })
    const pending = await report()
    expect(pending.totals).toEqual({ pending:1, confirmed:1, declined:0, passes:3, people:2, reviews:1 })
    expect(pending.groups.every((g: {history: unknown}) => Array.isArray(g.history))).toBe(true)
    const replace = { ...input, action:'verified_replace' }
    expect((await manual(replace)).status).toBe(422)
    expect((await manual({ ...replace, verified:true })).status).toBe(200)
    expect((await manual({ ...input, count:0 })).status).toBe(409)
    const updated = await report()
    expect(updated.totals).toEqual({ pending:1, confirmed:1, declined:0, passes:3, people:1, reviews:0 })
    expect(updated.groups.find((g: {id:string}) => g.id === group.id).history[0])
      .toMatchObject({ before:2, after:1, source:'whatsapp', actor:id.slice(0,8) })
    const file = await call('/api/admin/export',cookie)
    expect(file.status).toBe(200)
    expect(file.headers.get('cache-control')).toBe('private, no-store')
    expect(file.headers.get('content-disposition')).toContain('attachment')
    const csv = await file.text()
    expect(csv.split('\r\n')).toHaveLength(3)
    expect(csv.includes('"Familia nueva",2,Confirmado,1,WhatsApp,No')).toBe(true)
    expect([group.id, id, '/i/', 'token', 'hash'].some(x => csv.includes(x))).toBe(false)
    const old = createInvitationToken()
    const legacy = await service.from('invitations').insert({
      event_id:event, display_name:'Grupo anterior', reserved_passes:4, token_hash:hashInvitationToken(old),
    }).select('id').single()
    expect(legacy.error).toBeNull()
    expect((await service.from('rsvps').insert({ invitation_id:legacy.data!.id, status:'confirmed', attendee_count:3, source:'web' })).error).toBeNull()
    const plan = await delivery()
    expect(plan.missing).toEqual(['Grupo anterior'])
    expect(plan.issued).toBeUndefined()
    const init = { action:'initialize', ticket:plan.ticket }
    expect((await admin(cookie,init)).status).toBe(422)
    expect(await open(site + '/i/' + old)).toBe(200)
    const result = await admin(cookie,{ ...init, confirmed:true })
    expect(result.status).toBe(200)
    const general = (await result.json()).issued
    expect(general.length).toBe(3)
    expect(general.some((row: {url:string}) => row.url === newUrl)).toBe(true)
    expect(JSON.stringify(general) === JSON.stringify((await delivery()).issued)).toBe(true)
    expect((await admin(cookie,{ ...init, confirmed:true })).status).toBe(409)
    expect(await open(site + '/i/' + old)).toBe(404)
    expect(await open(general.find((row:{name:string}) => row.name === 'Grupo anterior').url)).toBe(200)
    expect((await report()).totals.people).toBe(4)
    const close = await service.from('events').update({rsvp_deadline_at:new Date(Date.now()-60000).toISOString()}).eq('id',event)
    expect(close.error).toBeNull()
    expect((await manual({ ...input, version:2, count:0 })).status).toBe(410)
    expect((await report()).open).toBe(false)
    const panel = await call('/admin', cookie)
    expect(panel.status).toBe(200)
    expect((await panel.text()).includes(email)).toBe(false)
    expect((await call('/api/admin/logout', cookie, new URLSearchParams())).status).toBe(303)
    expect((await status()).status).toBe(401)
  } finally {
    const cleanup = await service.auth.admin.deleteUser(id)
    expect(cleanup.error).toBeNull()
  }
})
