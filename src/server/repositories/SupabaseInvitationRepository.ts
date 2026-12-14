import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../../types/database'
import { rsvpSnapshot } from '../../schemas/rsvp'
import type { InvitationRepository } from '../services/InvitationService'

export class SupabaseInvitationRepository implements InvitationRepository {
  constructor(private readonly client: SupabaseClient<Database>) {}

  async insert(input: Parameters<InvitationRepository['insert']>[0]) {
    const { data, error } = await this.client
      .from('invitations')
      .insert({
        event_id: input.eventId,
        display_name: input.displayName,
        reserved_passes: input.reservedPasses,
        token_hash: input.tokenHash,
      })
      .select('id')
      .single()
    if (error?.code === '23505') return 'collision' as const
    if (error) throw new Error('No se pudo guardar la invitación.')
    return data
  }

  async currentHash(eventId: string, invitationId: string) {
    const { data, error } = await this.client
      .from('invitations')
      .select('token_hash')
      .eq('event_id', eventId)
      .eq('id', invitationId)
      .eq('active', true)
      .maybeSingle()
    if (error) throw new Error('No se pudo preparar la reemisión.')
    return data?.token_hash ?? null
  }

  async rotate(input: Parameters<InvitationRepository['rotate']>[0]) {
    const { data, error } = await this.client.rpc('rotate_invitation_token', {
      p_event_id: input.eventId,
      p_invitation_id: input.invitationId,
      p_expected_hash: input.expectedHash,
      p_new_hash: input.newHash,
    })
    if (error?.code === '23505') return 'collision' as const
    if (error) throw new Error('No se pudo guardar la reemisión.')
    return data ? 'rotated' as const : 'unavailable' as const
  }

  async consumeAccess(clientKey: string) {
    const { data, error } = await this.client.rpc('consume_invitation_access', { p_client_key: clientKey })
    if (error) throw new Error('No se pudo verificar el límite de acceso.')
    return data
  }

  async findAvailable(eventId: string, tokenHash: string) {
    const { data, error } = await this.client
      .rpc('resolve_invitation_with_rsvp', { p_event_id: eventId, p_token_hash: tokenHash })
      .maybeSingle()
    if (error) throw new Error('No se pudo consultar la invitación.')
    if (!data) return null
    const family = { displayName: data.display_name, reservedPasses: data.reserved_passes }
    return data.reply === null ? family : { ...family, reply: rsvpSnapshot.parse(data.reply) }
  }
}
