import type { APIRoute } from 'astro'
import { createClient } from '@supabase/supabase-js'
import { INVITATION_EVENT_ID, INVITATION_RATE_LIMIT_SECRET, SITE_URL, SUPABASE_SECRET_KEY, SUPABASE_URL } from 'astro:env/server'
import type { Database } from '../../types/database'
import { rsvpRequest } from '../../schemas/rsvp'
import { SupabaseRsvpRepository } from '../../server/repositories/SupabaseRsvpRepository'
import { RsvpService } from '../../server/services/RsvpService'
import { invitationOrigin } from '../../server/services/InvitationService'

export const prerender = false

function reply(status: number, body: object) {
  const headers = new Headers({
    'Cache-Control': 'private, no-store',
    'CDN-Cache-Control': 'no-store',
    'Netlify-CDN-Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'X-Robots-Tag': 'noindex, nofollow',
  })
  if (status === 429) headers.set('Retry-After', '60')
  if (status === 405) headers.set('Allow', 'POST')
  return Response.json(body, { status, headers })
}

async function readInput(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 2048) {
        await reader.cancel()
        return
      }
      text += decoder.decode(value, { stream: true })
    }
    return rsvpRequest.safeParse(JSON.parse(text + decoder.decode())).data
  } catch {
    return
  }
}

const codes = { invalid: 404, closed: 410, conflict: 409, capacity: 422 } as const

export const POST: APIRoute = async (context) => {
  const { request } = context
  try {
    if (!SITE_URL || !SUPABASE_URL || !SUPABASE_SECRET_KEY || !INVITATION_EVENT_ID || !INVITATION_RATE_LIMIT_SECRET) {
      return reply(500, { error: 'unavailable' })
    }
    if (request.headers.get('origin') !== invitationOrigin(SITE_URL)) return reply(403, { error: 'origin' })
    const client = createClient<Database>(SUPABASE_URL, SUPABASE_SECRET_KEY, {
      auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    })
    const service = new RsvpService(new SupabaseRsvpRepository(client), INVITATION_EVENT_ID, INVITATION_RATE_LIMIT_SECRET)
    if (!await service.allow(context.clientAddress)) return reply(429, { error: 'rate-limited' })
    const media = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase()
    const input = media === 'application/json' && await readInput(request)
    if (!input) return reply(422, { error: 'input' })
    const result = await service.submit(input)
    return typeof result === 'string' ? reply(codes[result], { error: result }) : reply(200, result)
  } catch {
    return reply(500, { error: 'unavailable' })
  }
}

export const ALL: APIRoute = () => reply(405, { error: 'method' })
