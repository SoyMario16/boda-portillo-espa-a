import type { Family } from '../../schemas/import'

export type Issued = Family & { url: string }

export function deliveryCsv(rows: Issued[]) {
  const quote = (value: string) => '"' + value.replaceAll('"','""') + '"'
  return '\uFEFFdisplay_name,reserved_passes,url\r\n' + rows.map(row => {
    const name = /^[=+\-@＝＋－＠]/u.test(row.name.trimStart()) ? "'" + row.name : row.name
    return [quote(name), row.passes, quote(row.url)].join(',')
  }).join('\r\n')
}

export function download(rows: Issued[]) {
  const file = new Blob([deliveryCsv(rows)], { type: 'text/csv;charset=utf-8' })
  const anchor = document.createElement('a')
  anchor.href = URL.createObjectURL(file)
  anchor.download = 'entrega-privada.csv'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000)
}
