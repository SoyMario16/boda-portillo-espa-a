import { describe, expect, it } from 'vitest'
import { validCount } from '../../src/domain/rsvp'
import { rsvpRequest } from '../../src/schemas/rsvp'

describe('Pases RSVP', () => {
  const input = { token: 'sintético', status: 'confirmed', attendeeCount: 1, expectedVersion: 0 }
  it('cuenta personas sin distinguir edades y reserva pending para el servidor', () => {
    expect(validCount('pending', null, 4)).toBe(true)
    expect(validCount('pending', 0, 4)).toBe(false)
    expect(validCount('declined', 0, 4)).toBe(true)
    expect(validCount('declined', 1, 4)).toBe(false)
    for (const n of [1, 2, 3, 4]) expect(validCount('confirmed', n, 4)).toBe(true)
    for (const n of [null, -1, 0, 1.2, 5]) expect(validCount('confirmed', n, 4)).toBe(false)
  })
  it('rechaza metadatos, estados y números no permitidos', () => {
    expect(rsvpRequest.safeParse(input).success).toBe(true)
    for (const extra of [
      { eventId: 'a' }, { source: 'admin' }, { reservedPasses: 5 }, { children: 1 }, { now: 1 },
      { status: 'pending' }, { status: 'declined' }, { expectedVersion: -1 }, { expectedVersion: 2.5 },
      ...[0, -1, 1.2, '1', 2147483648, null].map(attendeeCount => ({ attendeeCount })),
    ]) expect(rsvpRequest.safeParse({ ...input, ...extra }).success).toBe(false)
  })
})
