import { z } from 'zod'

const name = z.string().trim().min(1).max(160).regex(/^[^\p{Cc}\p{Cf}]+$/u)
  .refine(value => /\p{L}/u.test(value) && !/https?:|\/i\/|[A-Za-z0-9_-]{43}/i.test(value))
  .transform(value => value.normalize('NFC').replace(/\s+/gu, ' '))
const passes = z.string().trim().regex(/^[0-9]+$/).transform(Number).pipe(z.int().positive().max(2147483647))
export const family = z.strictObject({ name, passes })
export type Family = z.output<typeof family>
const source = z.union([z.strictObject({ csv: z.string().max(262144) }), z.strictObject({
  name: z.string().max(512), passes: z.string().max(32),
})])
const revision = z.int().nonnegative()
export const creation = z.discriminatedUnion('action', [
  z.strictObject({ action: z.literal('preview'), source }),
  z.strictObject({ action: z.literal('issue'), source, ticket: z.string().length(64), separate: z.boolean() }),
])
export const change = z.discriminatedUnion('action', [
  family.extend({ action: z.literal('edit'), revision }),
  z.strictObject({ action: z.enum(['revoke','reissue']), revision, confirmed: z.literal(true) }),
])

// Exactly two fields per record. Embedded line breaks are invalid in presentation names.
const record = /^(?:"((?:[^"]|"")*)"|([^",]*)),(?:"((?:[^"]|"")*)"|([^",]*))$/
function fields(line: string) {
  const match = record.exec(line)
  if (!match) return
  return [match[1]?.replaceAll('""','"') ?? match[2], match[3]?.replaceAll('""','"') ?? match[4]]
}

export function readFamilies(input: z.output<typeof source>) {
  const rows: Family[] = []
  const errors: string[] = []
  const add = (raw: unknown, line: number) => {
    const parsed = family.safeParse(raw)
    if (parsed.success) rows.push(parsed.data)
    else for (const issue of parsed.error.issues) {
      errors.push('Fila ' + line + (issue.path[0] === 'name'
        ? ' · Revisa el nombre (1 a 160 caracteres, sin enlaces ni controles).'
        : ' · Los pases deben ser un entero positivo.'))
    }
  }
  if ('csv' in input) {
    const lines = input.csv.replace(/^\uFEFF/, '').split(/\r\n?|\n/)
    if (lines.at(-1) === '') lines.pop()
    const header = fields(lines.shift() ?? '')
    if (header?.[0] !== 'display_name' || header[1] !== 'reserved_passes') {
      errors.push('La primera fila debe ser display_name,reserved_passes.')
    }
    if (!lines.length || lines.length > 500) errors.push('Incluye entre 1 y 500 grupos por archivo.')
    if (!errors.length) lines.forEach((line, i) => {
      const pair = fields(line)
      if (!pair) errors.push('Fila ' + (i + 2) + ' · Se esperan dos columnas y comillas válidas.')
      else add({ name: pair[0], passes: pair[1] }, i + 2)
    })
  } else add(input, 1)
  return { rows: errors.length ? [] : rows, errors }
}

export function markDuplicates(rows: Family[], existing: { name: string }[]) {
  const key = (name: string) => name.normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/\s+/g, ' ').toLowerCase()
  const seen = new Set(existing.map(group => key(group.name)))
  const duplicates = new Set<string>()
  for (const row of rows) {
    const value = key(row.name)
    if (seen.has(value)) duplicates.add(value)
    seen.add(value)
  }
  return rows.map(row => ({ ...row, duplicate: duplicates.has(key(row.name)) }))
}
