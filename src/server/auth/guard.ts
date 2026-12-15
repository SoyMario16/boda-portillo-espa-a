import type { APIContext, MiddlewareNext } from 'astro'
import { createHmac } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { INVITATION_EVENT_ID, INVITATION_RATE_LIMIT_SECRET, SITE_URL,
  SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, SUPABASE_URL } from 'astro:env/server'
import type { Database } from '../../types/database'
import { invitationOrigin } from '../services/InvitationService'
import { invitationAccessKey } from '../security/invitation-access-key'
import { isInvitationToken } from '../security/invitation-token'
import { SupabaseInvitationRepository } from '../repositories/SupabaseInvitationRepository'
import { adminSession } from './session'

const login = '/api/admin/login'
const logout = '/api/admin/logout'
const publicPage = '/admin/login'
const groups = '/api/admin/invitations'
const attendance = '/api/admin/rsvp'
const report = '/api/admin/export'

async function authorize(context: APIContext, next: MiddlewareNext) {
  const { request, locals, routePattern, url } = context
  const path = url.pathname.replace(/\/$/, '')
  const route = routePattern.replace(/\/$/, '')
  const item = route === groups + '/[id]' && path.startsWith(groups + '/')
  if (!item && (path !== route ||
    ![publicPage, login, logout, '/admin', '/api/admin/session', groups, attendance, report].includes(path))) {
    return new Response(null, { status: 404 })
  }
  const authAction = path === login || path === logout
  const methods = authAction ? ['POST'] : item ? ['PATCH']
    : path === groups || path === attendance ? ['GET','POST']
    : path === report ? ['GET'] : ['GET','HEAD']
  if (!methods.includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: methods.join(', ') } })
  }
  if (!SITE_URL || !SUPABASE_URL || !SUPABASE_SECRET_KEY || !SUPABASE_PUBLISHABLE_KEY ||
      !INVITATION_EVENT_ID || !INVITATION_RATE_LIMIT_SECRET || !isInvitationToken(INVITATION_RATE_LIMIT_SECRET)) {
    return new Response('Acceso temporalmente no disponible.', { status: 503 })
  }
  const origin = invitationOrigin(SITE_URL)
  const write = ['POST','PATCH'].includes(request.method)
  if (write && request.headers.get('origin') !== origin) return new Response(null, { status: 403 })
  const key = createHmac('sha256', Buffer.from(INVITATION_RATE_LIMIT_SECRET, 'base64url'))
    .update(path === login ? 'admin-login' : path === logout ? 'admin-logout' : write ? 'admin-write' : 'admin-read').digest()
  const limits = new SupabaseInvitationRepository(createClient<Database>(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  }))
  if (!await limits.consumeAccess(invitationAccessKey(context.clientAddress, key))) {
    return new Response('Espera un minuto antes de volver a intentarlo.', { status: 429, headers: { 'Retry-After': '60' } })
  }
  if (path === publicPage) return next()
  const session = adminSession(context, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, INVITATION_EVENT_ID, origin.startsWith('https:'))
  if (authAction) {
    locals.adminSession = session
    return next()
  }
  locals.admin = await session.current()
  if (!locals.admin) return path === '/admin' ? context.redirect(publicPage, 303) : new Response(null, { status: 401 })
  return next()
}

export async function guardAdmin(context: APIContext, next: MiddlewareNext) {
  let response: Response
  try {
    response = await authorize(context, next)
  } catch {
    response = new Response('Acceso temporalmente no disponible.', { status: 503 })
  }
  const headers = new Headers(response.headers)
  headers.set('Cache-Control', 'private, no-store')
  headers.set('CDN-Cache-Control', 'no-store')
  headers.set('Netlify-CDN-Cache-Control', 'no-store')
  headers.set('X-Robots-Tag', 'noindex, nofollow')
  // Same-origin forms need their Origin header. Suppress referrers to other sites.
  headers.set('Referrer-Policy', 'same-origin')
  const panel = context.routePattern === '/admin' ? "script-src 'self'; connect-src 'self'; " : ''
  headers.set('Content-Security-Policy', panel + "default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'")
  return new Response(context.request.method === 'HEAD' ? null : response.body, { status: response.status, headers })
}
