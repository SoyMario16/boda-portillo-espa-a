import { defineMiddleware } from 'astro:middleware'
import { EXPECTED_SUPABASE_ORIGIN, SUPABASE_URL } from 'astro:env/server'
import { guardAdmin } from './server/auth/guard'

const adminPath = /^\/(?:api\/)?admin(?:\/|$)/

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, routePattern, url } = context
  // Netlify pins the database origin at build time. Local builds use the local test harness.
  if (EXPECTED_SUPABASE_ORIGIN && SUPABASE_URL !== EXPECTED_SUPABASE_ORIGIN) {
    return new Response(null, { status: 503, headers: {
      'Cache-Control': 'private, no-store', 'Netlify-CDN-Cache-Control': 'no-store',
      'CDN-Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow',
    } })
  }
  if (adminPath.test(routePattern) || adminPath.test(url.pathname)) return guardAdmin(context, next)
  if (routePattern !== '/i/[token]' && !url.pathname.startsWith('/i/')) return next()

  const readable = request.method === 'GET' || request.method === 'HEAD'
  const response = readable
    ? await next()
    : new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })

  const headers = new Headers(response.headers)
  headers.set('Cache-Control', 'private, no-store')
  headers.set('CDN-Cache-Control', 'no-store')
  headers.set('Netlify-CDN-Cache-Control', 'no-store')
  headers.set('X-Robots-Tag', 'noindex, nofollow')
  headers.set('Referrer-Policy', 'no-referrer')
  const scripts = response.status === 200 ? "'self'" : "'none'"
  headers.set('Content-Security-Policy', `default-src 'none'; script-src ${scripts}; connect-src ${scripts}; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; media-src ${scripts}; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`)

  return new Response(request.method === 'HEAD' ? null : response.body, {
    status: response.status,
    headers,
  })
})
