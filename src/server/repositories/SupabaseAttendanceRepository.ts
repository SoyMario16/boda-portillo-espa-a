import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../../types/database'
import { snapshot, type ManualAnswer } from '../../schemas/attendance'

export class SupabaseAttendanceRepository {
  constructor(private client: SupabaseClient<Database>, private event: string, private actor: string) {}

  async read(exporting: boolean) {
    const { data, error } = await this.client.rpc('attendance_snapshot', {
      p_event: this.event, p_actor: this.actor, p_export: exporting,
    })
    if (error) throw Error('No se pudo consultar la asistencia.')
    return data === null ? null : snapshot.parse(data)
  }

  async record(input: ManualAnswer) {
    const { data, error } = await this.client.rpc('record_whatsapp_rsvp', {
      p_event_id: this.event, p_actor_id: this.actor, p_invitation_id: input.id,
      p_status: input.count ? 'confirmed' : 'declined', p_attendee_count: input.count,
      p_expected_version: input.version, p_action: input.action,
    })
    if (error || !data) throw Error('No se pudo verificar el registro.')
    return data
  }
}
