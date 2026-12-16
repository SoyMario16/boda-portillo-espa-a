import { readFileSync, statSync } from 'node:fs'
import { markDuplicates, readFamilies } from '../src/schemas/import.ts'
import { isInvitationToken } from '../src/server/security/invitation-token.ts'
import { csvText } from '../src/utils/csv.ts'

// Offline, one approved list per event. Never print input, URLs or filesystem exceptions.
class ReviewError extends Error {}

function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw new ReviewError(message)
}

export function reconcile(list: string, groups: number, passes: number,
  files?: { origin: string; general: string; issued?: string }) {
  check(Buffer.byteLength(list) <= 262144, 'La lista supera 256 KiB.')
  const { rows, errors } = readFamilies({ csv: list })
  check(!errors.length, errors.join('\n'))
  const repeated = markDuplicates(rows, []).flatMap((row, i) => row.duplicate ? [i + 2] : [])
  check(!repeated.length, 'Revisar posibles duplicados en filas ' + repeated.join(', '))
  const total = rows.reduce((sum, row) => sum + row.passes, 0)
  check(rows.length === groups && passes === total, 'Totales distintos de los aprobados.')
  if (!files) return { groups, passes, links: 0 }

  const url = URL.parse(files.origin)
  check(url?.protocol === 'https:' && url.origin === files.origin, 'Revisar origen HTTPS sin ruta.')
  const prefix = files.origin + '/i/'
  const expected = new Set(rows.map(r => csvText(r.name) + ',' + r.passes))
  check(expected.size === groups, 'Nombres ambiguos al exportar. Revisar la lista.')
  function validate(csv: string, header: string) {
    const lines = csv.replace(/^\uFEFF/, '').replace(/\r?\n$/, '').split(/\r?\n/)
    check(lines.shift() === header, 'Cabecera de entrega incorrecta.')
    check(lines.length === groups, 'Cantidad de filas de entrega distinta del total.')
    const links = new Map<string, string>()
    const unique = new Set<string>()
    for (const [index, line] of lines.entries()) {
      // The panel quotes both text fields. Names can contain commas and escaped quotes.
      const split = line.lastIndexOf(',"')
      const key = line.slice(0, split)
      const link = line.slice(split + 2, -1)
      check(line.endsWith('"') && expected.has(key) && !links.has(key),
        'Nombre o pases distintos, o grupo repetido en fila ' + (index + 2))
      check(link.startsWith(prefix) && isInvitationToken(link.slice(prefix.length)) && !unique.has(link),
        'Enlace inválido o repetido en fila ' + (index + 2))
      unique.add(link)
      links.set(key, link)
    }
    return links
  }
  const general = validate(files.general, 'Invitado o grupo,Pases,Enlace de invitación')
  if (files.issued !== undefined) {
    const initial = validate(files.issued, 'display_name,reserved_passes,url')
    for (const [key, link] of initial) check(general.get(key) === link, 'El enlace de un grupo cambió entre archivos.')
  }
  return { groups, passes, links: general.size }
}

function readCsv(path: string, limit: number) {
  const info = statSync(path)
  check(info.isFile() && info.size <= limit, 'Archivo no válido o demasiado grande.')
  return new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path))
}

if (import.meta.main) {
  try {
    const args = process.argv.slice(2)
    const [path, count, total, origin, general, issued] = args
    check([3, 5, 6].includes(args.length) && [count, total].every(n => /^[1-9]\d*$/.test(n)),
      'Uso: node scripts/validar-entrega.ts lista.csv grupos pases [origen general.csv [lote.csv]]')
    const result = reconcile(readCsv(path, 262144), Number(count), Number(total), args.length === 3 ? undefined : {
      origin, general: readCsv(general, 1048576), issued: issued === undefined ? undefined : readCsv(issued, 1048576),
    })
    console.log('Grupos', result.groups, '· Pases', result.passes, '· Enlaces revisados', result.links)
  } catch (error) {
    console.error(error instanceof ReviewError ? error.message : 'Revisar archivos, permisos y codificación UTF-8.')
    process.exitCode = 1
  }
}
