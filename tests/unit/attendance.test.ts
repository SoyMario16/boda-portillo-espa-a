import { expect, it } from 'vitest'
import { attendanceCsv } from '../../src/server/services/AttendanceService'
import { totals } from '../../src/domain/attendance'
import type { AttendanceGroup } from '../../src/schemas/attendance'

const group: AttendanceGroup = {
  id: 'synthetic', name: 'Ejemplo', passes: 4, count: 2, active: false, status: 'confirmed',
  version: 1, source: 'web', history: null, reviews: [{ count: 3, version: 1 }, { count: 0, version: 1 }],
}

it('cuenta solo la respuesta vigente, incluso si se revoca el enlace', () => {
  expect(totals([group, { ...group, status: 'declined', count: 0, reviews: [] }]))
    .toEqual({ confirmed: 1, pending: 0, declined: 1, people: 2, reviews: 1, passes: 8 })
  expect(totals([]).people).toBe(0)
})

it('exporta solo columnas autorizadas y neutraliza fórmulas y saltos de línea', () => {
  for (const prefix of ['=', '@', '+', '-', '＋', '\t\u200b=']) {
    const csv = attendanceCsv([{ ...group, name: prefix + 'A,"B"\r\nC' }])
    expect(csv.split('\r\n')).toHaveLength(2)
    expect(csv.split('\r\n')[1]).toMatch(/^"'.*A,""B""  C",4,Confirmado,2,Web,Sí$/)
    expect(csv).not.toContain(group.id)
  }
})
