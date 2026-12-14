import { expect, it } from 'vitest'
import { rsvpForm, rsvpSnapshot } from '../../src/schemas/rsvp'

it('valida una selección según los pases del grupo', () => {
  for (const passes of [1, 4, 51, 2147483647]) {
    const schema = rsvpForm(passes)
    for (const attendeeCount of [1, passes]) {
      expect(schema.safeParse({ status: 'confirmed', attendeeCount }).success).toBe(true)
    }
    for (const attendeeCount of [0, 1.5, passes + 1]) {
      expect(schema.safeParse({ status: 'confirmed', attendeeCount }).success).toBe(false)
    }
    expect(schema.safeParse({ status: 'declined', attendeeCount: 0 }).success).toBe(true)
    expect(schema.safeParse({ status: 'declined', attendeeCount: 1 }).success).toBe(false)
  }
})

it('la vista privada distingue pendiente de rechazo sin datos de auditoría', () => {
  const reply = { mode: 'closed', version: 0, deadline: null, status: 'pending', attendeeCount: null }
  expect(rsvpSnapshot.safeParse(reply).success).toBe(true)
  expect(rsvpSnapshot.safeParse({ ...reply, attendeeCount: 0 }).success).toBe(false)
  expect(rsvpSnapshot.safeParse({ ...reply, source: 'web' }).success).toBe(false)
})
