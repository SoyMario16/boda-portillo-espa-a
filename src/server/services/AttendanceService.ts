import { permitted, type AdminRole } from '../../domain/admin'
import { channelText, statusText, totals } from '../../domain/attendance'
import { manualAnswer, type AttendanceGroup } from '../../schemas/attendance'
import { csvText } from '../../utils/csv'
import type { SupabaseAttendanceRepository } from '../repositories/SupabaseAttendanceRepository'

export function attendanceCsv(groups: AttendanceGroup[]) {
  const header = 'Grupo,Pases,Estado,Asistentes,Canal,En revisión'
  return '\uFEFF' + [header, ...groups.map(g => [
    csvText(g.name), g.passes, statusText[g.status], g.status === 'pending' ? '' : g.count,
    g.source && g.status !== 'pending' ? channelText[g.source] : '', g.reviews.length ? 'Sí' : 'No',
  ].join(','))].join('\r\n')
}

export class AttendanceService {
  constructor(private repo: SupabaseAttendanceRepository, private role: AdminRole) {}

  async report(exporting: boolean) {
    if (!permitted(this.role, exporting ? 'export' : 'record')) return null
    const data = await this.repo.read(exporting)
    if (!data) return null
    return exporting ? attendanceCsv(data.groups) : { ...data, totals: totals(data.groups) }
  }

  async record(body: unknown) {
    if (!permitted(this.role, 'record')) return { status: 403, code: 'denied' }
    const input = manualAnswer.safeParse(body).data
    if (!input) return { status: 422, code: 'invalid' }
    const result = await this.repo.record(input)
    switch (result) {
      case 'capacity': return { status: 422, code: result }
      case 'closed': return { status: 410, code: result }
      case 'conflict': return { status: 409, code: result }
      case 'invalid': return { status: 404, code: result }
      case 'review_required':
      case 'kept': return { status: 200, code: result }
      default:
        if (typeof result !== 'object' || !result || !('version' in result)) throw Error('Respuesta inesperada.')
        return { status: 200, code: 'saved' }
    }
  }
}
