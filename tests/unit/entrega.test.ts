import { expect, it } from 'vitest'
import { reconcile } from '../../scripts/validar-entrega'
import { deliveryCsv } from '../../src/components/admin/delivery'
import { createInvitationToken } from '../../src/server/security/invitation-token'

const origin = 'https://evento.example'
const list = '\uFEFFdisplay_name,reserved_passes\r\n"Grupo ""A"", ficticio",4\r\n+Prueba,1\r\n'
const rows = ['Grupo "A", ficticio', '+Prueba'].map((name, i) => ({
  name, passes: i ? 1 : 4, url: origin + '/i/' + createInvitationToken(),
}))
const issued = deliveryCsv(rows)
const general = deliveryCsv([...rows].reverse(), true)

it('concilia el lote y la descarga general sin depender del orden ni revelar datos', () => {
  expect(reconcile(list, 2, 5)).toEqual({ groups: 2, passes: 5, links: 0 })
  expect(reconcile(list, 2, 5, { origin, general, issued })).toEqual({ groups: 2, passes: 5, links: 2 })
})

it('detiene el lote ante totales incorrectos, errores o duplicados normalizados', () => {
  expect(() => reconcile(list, 2, 4)).toThrow(/Totales/)
  expect(() => reconcile(list, 3, 5)).toThrow(/Totales/)
  expect(() => reconcile(list + 'Prueba,0', 3, 5)).toThrow(/Fila 4/)
  expect(() => reconcile(list + '+PrúEBA,1', 3, 6)).toThrow(/filas 3, 4/)
})

it('rechaza diferencias, enlaces repetidos o de otro origen, y archivos intercambiados', () => {
  for (const csv of [issued, general.replace(origin, origin + '.invalid'), general.replace(rows[0].url, rows[1].url),
    general.replace(rows[0].url, rows[0].url + '?extra'), general.replace(',4,', ',3,'), general.replace('Prueba', 'Otro'),
    general.split('\r\n').slice(0, 2).join('\r\n')]) {
    expect(() => reconcile(list, 2, 5, { origin, general: csv })).toThrow()
  }
  const swapped = deliveryCsv(rows.map((r, i) => ({ ...r, url: rows[1-i].url })), true)
  expect(() => reconcile(list, 2, 5, { origin, general: swapped, issued })).toThrow(/cambió/)
  expect(() => reconcile(list, 2, 5, { origin: 'http://evento.example', general })).toThrow(/HTTPS/)
})
