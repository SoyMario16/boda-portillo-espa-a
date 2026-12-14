import { execFileSync } from 'node:child_process'
import { randomBytes, randomUUID } from 'node:crypto'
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
  for (const path of ['/api/admin/export', '/api/admin/invitations', '/api/admin/rsvp']) {
    expect((await call(path)).status).toBe(404)
    expect((await call(path, '', new URLSearchParams())).status).toBe(404)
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
  const login = () => call('/api/admin/login', '', new URLSearchParams({ email, password }))
  try {
    const fixture = await service.from('events').insert([event, other].map(key => ({
      id: key, slug: 'admin-test-' + key, couple_display_name: 'Evento sintético',
    })))
    expect(fixture.error).toBeNull()
    expect((await login()).headers.get('location')).toContain('error=1')
    assign(other, 'admin')
    expect((await login()).headers.get('location')).toContain('error=1')
    assign(event, 'operator')
    const response = await login()
    expect(response.status).toBe(303)
    const values = response.headers.getSetCookie()
    expect(values.length > 0 && values.every(v => /HttpOnly/i.test(v) && /SameSite=Strict/i.test(v)
      && /; Secure/i.test(v))).toBe(true)
    const cookie = values.map(v => v.split(';')[0]).join('; ')
    const status = () => call('/api/admin/session?role=admin&event=' + other, cookie)
    expect(await (await status()).json()).toEqual({ role: 'operator' })
    execFileSync('docker', ['exec', 'supabase_db_boda-portillo-espa-a', 'psql', '-U', 'postgres',
      '-v', 'ON_ERROR_STOP=1', '-c', `delete from public.event_admins where user_id='${id}' and event_id='${event}'`])
    expect((await status()).status).toBe(401)
    assign(event, 'admin')
    expect(await (await status()).json()).toEqual({ role: 'admin' })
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
