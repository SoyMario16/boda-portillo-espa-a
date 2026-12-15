import type { Family } from '../../schemas/import'
import { csvText } from '../../utils/csv'

export type Issued = Family & { url: string }

export function deliveryCsv(rows: Issued[], general = false) {
  const header = general ? 'Invitado o grupo,Pases,Enlace de invitación' : 'display_name,reserved_passes,url'
  return '\uFEFF' + header + '\r\n' + rows.map(row => {
    return [csvText(row.name), row.passes, csvText(row.url)].join(',')
  }).join('\r\n')
}

export function download(rows: Issued[], general = false) {
  const file = new Blob([deliveryCsv(rows, general)], { type: 'text/csv;charset=utf-8' })
  const anchor = document.createElement('a')
  anchor.href = URL.createObjectURL(file)
  anchor.download = general ? 'invitaciones-y-pases.csv' : 'entrega-privada.csv'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000)
}
