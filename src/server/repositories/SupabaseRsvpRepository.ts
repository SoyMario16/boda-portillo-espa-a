import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../../types/database'
import { rsvpResult } from '../../schemas/rsvp'
import type { RsvpRepository } from '../services/RsvpService'
import { SupabaseInvitationRepository } from './SupabaseInvitationRepository'

export class SupabaseRsvpRepository implements RsvpRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  consumeAccess(key: string) {
    return new SupabaseInvitationRepository(this.client).consumeAccess(key)
  }

  async submit(input: Parameters<RsvpRepository['submit']>[0]) {
    const { data, error } = await this.client.rpc('submit_web_rsvp', {
      p_event_id: input.eventId,
      p_token_hash: input.tokenHash,
      p_status: input.status,
      p_attendee_count: input.attendeeCount,
      p_expected_version: input.expectedVersion,
    })
    if (error) throw new Error('No se pudo procesar la respuesta.')
    return rsvpResult.parse(data)
  }
}
