import type { APIRoute } from 'astro'
import { createClient } from '@supabase/supabase-js'
import { SITE_URL, SUPABASE_SECRET_KEY, SUPABASE_URL, INVITATION_RATE_LIMIT_SECRET, INVITATION_DELIVERY_KEY } from 'astro:env/server'
import { permitted } from '../../domain/admin'
import type { Database } from '../../types/database'
import { AdminService } from '../services/AdminService'
import { SupabaseAdminRepository } from '../repositories/SupabaseAdminRepository'

import { readAdminJson } from './read-json'

export const invitations: APIRoute = async ({ request, locals, params }) => {
  const actor = locals.admin
  if (!actor || !permitted(actor.role, 'manage')) return new Response(null, { status: 403 })
  const client = createClient<Database>(SUPABASE_URL!, SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  const service = new AdminService(new SupabaseAdminRepository(client, actor.eventId, actor.userId),
    SITE_URL!, actor, INVITATION_RATE_LIMIT_SECRET!, INVITATION_DELIVERY_KEY)
  const result = await service.execute(request.method, await readAdminJson(request), params.id)
  return Response.json(result.body, { status: result.status })
}
