import { createClient } from '@supabase/supabase-js'
import { startPreview } from './preview-server.ts'
import { createInvitationToken, hashInvitationToken } from '../src/server/security/invitation-token.ts'

const { SUPABASE_URL, SUPABASE_SECRET_KEY, INVITATION_EVENT_ID: id, SITE_URL } = process.env
if (SUPABASE_URL !== 'http://127.0.0.1:54321' || SITE_URL !== 'http://127.0.0.1:57473' ||
    process.env.WHATSAPP_NUMBER !== '12025550100' || !id) throw Error('Solo se admite el piloto local.')

const client = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})
const { default: invoke } = await import('../.netlify/v1/functions/ssr/ssr.mjs')
const event = await client.from('events').insert({
  id, slug: 'piloto-' + id, couple_display_name: 'Piloto sintético', web_rsvp_policy: 'editable',
  starts_at: '2027-01-17T00:00:00Z', rsvp_deadline_at: '2027-01-06T06:00:00Z',
  // Fixture only. Production expiry still needs DP-12.
  invitation_expires_at: '2027-01-18T06:00:00Z',
})
if (event.error) throw Error('No se pudo crear el evento sintético.')

const routes = new Map()
const groups = [['/individual', 'Invitación de prueba individual', 1], ['/familia', 'Familia de prueba', 4]]
const issued = await client.from('invitations').insert(groups.map(([path, name, passes]) => {
  const token = createInvitationToken()
  routes.set(path, '/i/' + token)
  return { event_id: id, display_name: name, reserved_passes: passes, token_hash: hashInvitationToken(token) }
}))
if (issued.error) throw Error('No se pudieron preparar las invitaciones sintéticas.')

const { origin } = await startPreview((request, context) => {
  const path = new URL(request.url).pathname
  if (routes.has(path) && request.method === 'GET') {
    return new Response(null, { status: 302, headers: {
      Location: routes.get(path), 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer',
    } })
  }
  if (![...routes.values(), '/api/calendar.ics', '/api/rsvp'].includes(path)) {
    return new Response(null, { status: 404 })
  }
  return invoke(request, context)
}, SITE_URL, () => '127.0.0.1', 57473)
console.log('Piloto sintético. No enviar mensajes ni compartir enlaces.')
for (const path of routes.keys()) console.log(origin + path)
