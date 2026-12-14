import { expect, it } from 'vitest'
import { whatsappLink, whatsappNumber } from '../../src/utils/whatsapp'

const synthetic = '+1 202 555 0100'

it('normaliza el destino y codifica el grupo, la respuesta y la cantidad sin parámetros extra', () => {
  const group = 'Familia Peña & Díaz + #1 ?&dato=prueba'
  const url = new URL(whatsappLink(synthetic, group, 4, { status: 'confirmed', attendeeCount: 4 })!)
  expect(url.origin + url.pathname).toBe('https://wa.me/12025550100')
  expect([...url.searchParams.keys()]).toEqual(['text'])
  expect(url.searchParams.get('text')).toContain(group)
  expect(url.searchParams.get('text')).toContain('Sí asistiremos. Total de asistentes: 4.')
  expect(url.hash).toBe('')
})

it('rechaza destinos inválidos, credenciales y datos fuera del cupo', () => {
  for (const value of [undefined, '', '0000000000', '1234', '1?text=test', '+1234567890123456', 'https://example.org']) {
    expect(whatsappNumber(value)).toBeUndefined()
    expect(whatsappLink(value, 'Grupo', 1)).toBeUndefined()
  }
  for (const name of ['  ', 'https://example.org', '/i/ejemplo', 'x'.repeat(43)]) {
    expect(whatsappLink(synthetic, name, 1)).toBeUndefined()
  }
  for (const attendeeCount of [-1, 0, 1.2, 5]) {
    expect(whatsappLink(synthetic, 'Grupo', 4, { status: 'confirmed', attendeeCount })).toBeUndefined()
  }
  expect(whatsappLink(synthetic, 'Grupo', 4, { status: 'declined', attendeeCount: 2 })).toBeUndefined()
})

it('distingue una consulta sin JavaScript, una asistencia y el rechazo', () => {
  const draft = (count?: number) => new URL(whatsappLink(synthetic, 'Prueba', 1, count === undefined
    ? undefined : { status: count === 1 ? 'confirmed' : 'declined', attendeeCount: count })!).searchParams.get('text')
  expect(draft()).toContain('coordinar')
  expect(draft(1)).toContain('Sí asistiré')
  expect(draft(0)).toContain('No podré asistir. Total de asistentes: 0')
})
