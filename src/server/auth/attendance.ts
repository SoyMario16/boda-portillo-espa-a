import { createClient } from '@supabase/supabase-js'
import { SUPABASE_SECRET_KEY, SUPABASE_URL } from 'astro:env/server'
import type { Database } from '../../types/database'
import { SupabaseAttendanceRepository } from '../repositories/SupabaseAttendanceRepository'
import { AttendanceService } from '../services/AttendanceService'

export function attendance(actor: NonNullable<App.Locals['admin']>) {
  const client = createClient<Database>(SUPABASE_URL!, SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
  return new AttendanceService(new SupabaseAttendanceRepository(client, actor.eventId, actor.userId), actor.role)
}
