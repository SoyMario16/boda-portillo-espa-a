import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database, Json } from '../../types/database'

export class SupabaseAdminRepository {
  constructor(private client: SupabaseClient<Database>, private event: string, private actor: string) {}

  async run(action: 'list' | 'issue' | 'edit' | 'revoke' | 'reissue' | 'delivery' | 'initialize', input: Json) {
    const { data, error } = await this.client.rpc('manage_invitations', {
      p_action: action, p_input: input, p_event: this.event, p_actor: this.actor,
    })
    if (error) throw new Error('No se pudo verificar la operación.')
    return data
  }
}
