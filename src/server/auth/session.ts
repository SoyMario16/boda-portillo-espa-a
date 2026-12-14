import type { APIContext } from 'astro'
import { createServerClient, parseCookieHeader } from '@supabase/ssr'
import { z } from 'zod'
import type { Database } from '../../types/database'
import { permitted } from '../../domain/admin'

const credentials = z.strictObject({
  email: z.email().max(254),
  password: z.string().min(1).max(256),
  code: z.string().regex(/^(?:[0-9]{6})?$/).optional(),
})

async function readCredentials(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/x-www-form-urlencoded') return
  const reader = request.body?.getReader()
  if (!reader) return
  const chunks: Uint8Array[] = []
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 4096) {
      await reader.cancel()
      return
    }
    chunks.push(value)
  }
  const params = new URLSearchParams(Buffer.concat(chunks).toString())
  if (new Set(params.keys()).size !== params.size) return
  return credentials.safeParse(Object.fromEntries(params)).data
}

export function adminSession({ request, cookies }: APIContext, url: string, key: string, eventId: string, secure: boolean) {
  const name = secure ? '__Host-wedding-admin' : 'wedding-admin-local'
  const incoming = parseCookieHeader(request.headers.get('cookie') ?? '')
    .filter(c => c.name === name || c.name.startsWith(name + '.'))
  const pending = new Map<string, string>()
  const client = createServerClient<Database>(url, key, {
    cookieOptions: { name },
    cookies: {
      encode: 'tokens-only',
      getAll: () => incoming,
      setAll(changes) {
        for (const change of changes) pending.set(change.name, change.value)
      },
    },
  })
  // Only commit refreshed cookies after checking the current event membership.
  function persist(clear = false) {
    const options = { path: '/', httpOnly: true, sameSite: 'strict', secure } as const
    if (clear) {
      for (const cookie of incoming) pending.set(cookie.name, '')
    }
    for (const [key, value] of pending) {
      if (clear || !value) cookies.delete(key, options)
      else cookies.set(key, value, { ...options, maxAge: 8 * 3600 })
    }
  }

  async function current() {
    const { data: { user }, error } = await client.auth.getUser()
    if (error || !user) return
    const membership = await client.from('event_admins').select('role')
      .eq('event_id', eventId).eq('user_id', user.id).maybeSingle()
    if (membership.error) throw new Error('No se pudo comprobar el acceso.')
    const role = membership.data?.role
    if (permitted(role, 'session')) {
      persist()
      return { role, eventId, userId: user.id }
    }
  }

  async function logout() {
    try {
      const { error } = await client.auth.signOut({ scope: 'local' })
      if (error) throw new Error('No se pudo cerrar la sesión remota.')
    } finally {
      persist(true)
    }
  }

  async function login() {
    const input = await readCredentials(request)
    if (!input) return false
    const { data, error } = await client.auth.signInWithPassword({ email: input.email, password: input.password })
    if (error || !data.user) return false
    const factor = data.user.factors?.find(f => f.status === 'verified' && f.factor_type === 'totp')
    if (factor && (!input.code || (await client.auth.mfa.challengeAndVerify({
      factorId: factor.id, code: input.code,
    })).error)) {
      await logout()
      return false
    }
    if (await current()) return true
    await logout()
    return false
  }

  return { current, login, logout }
}
