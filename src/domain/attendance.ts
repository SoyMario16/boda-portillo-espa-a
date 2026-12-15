import type { AttendanceGroup } from '../schemas/attendance'

export const statusText = { pending: 'Pendiente', confirmed: 'Confirmado', declined: 'Declinado' }
export const channelText = { web: 'Web', whatsapp: 'WhatsApp', admin: 'Administración' }

export function totals(groups: AttendanceGroup[]) {
  const result = { confirmed: 0, pending: 0, declined: 0, people: 0, passes: 0, reviews: 0 }
  for (const group of groups) {
    result[group.status]++
    result.passes += group.passes
    if (group.status === 'confirmed') result.people += group.count
    if (group.reviews.length) result.reviews++
  }
  return result
}
