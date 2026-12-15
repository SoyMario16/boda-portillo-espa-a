import type { APIRoute } from 'astro'
import { createClient } from '@supabase/supabase-js'
import { SITE_URL, SUPABASE_SECRET_KEY, SUPABASE_URL, INVITATION_RATE_LIMIT_SECRET } from 'astro:env/server'
import { permitted } from '../../domain/admin'
import type { Database } from '../../types/database'
import { AdminService } from '../services/AdminService'
import { SupabaseAdminRepository } from '../repositories/SupabaseAdminRepository'

async function read(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return
  const reader = request.body?.getReader()
  if (!reader) return
  const chunks: Uint8Array[] = []
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 1048576) {
      await reader.cancel()
      return
    }
    chunks.push(value)
  }
  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))) as unknown
  } catch { return }
}

export const invitations: APIRoute = async ({ request, locals, params }) => {
  const actor = locals.admin
  if (!actor || !permitted(actor.role, 'manage')) return new Response(null, { status: 403 })
  const client = createClient<Database>(SUPABASE_URL!, SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  const service = new AdminService(new SupabaseAdminRepository(client, actor.eventId, actor.userId),
    SITE_URL!, actor, INVITATION_RATE_LIMIT_SECRET!)
  const result = await service.execute(request.method, await read(request), params.id)
  return Response.json(result.body, { status: result.status })
}
