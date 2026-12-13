import { createClient } from '@supabase/supabase-js'
import { INVITATION_EVENT_ID, INVITATION_RATE_LIMIT_SECRET, SITE_URL, SUPABASE_SECRET_KEY, SUPABASE_URL } from 'astro:env/server'
import type { Database } from '../../types/database'
import { SupabaseInvitationRepository } from '../repositories/SupabaseInvitationRepository'
import { InvitationService } from './InvitationService'

export async function resolveInvitationPage(token: string, clientAddress: () => string) {
  if (!INVITATION_EVENT_ID || !INVITATION_RATE_LIMIT_SECRET || !SITE_URL || !SUPABASE_SECRET_KEY || !SUPABASE_URL) {
    return { kind: 'unavailable' } as const
  }

  try {
    const client = createClient<Database>(SUPABASE_URL, SUPABASE_SECRET_KEY, {
      auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    })
    const service = new InvitationService(new SupabaseInvitationRepository(client), {
      eventId: INVITATION_EVENT_ID,
      accessSecret: INVITATION_RATE_LIMIT_SECRET,
      siteUrl: SITE_URL,
    })
    return await service.resolve(token, clientAddress())
  } catch {
    return { kind: 'unavailable' } as const
  }
}
