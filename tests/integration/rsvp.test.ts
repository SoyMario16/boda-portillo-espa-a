import { randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { expect, it } from 'vitest'
import type { Database } from '../../src/types/database'
import { createInvitationToken, hashInvitationToken } from '../../src/server/security/invitation-token'
import { SupabaseRsvpRepository } from '../../src/server/repositories/SupabaseRsvpRepository'

const url = URL.parse(process.env.TEST_SUPABASE_URL ?? '')
const secret = process.env.TEST_SUPABASE_SECRET_KEY
if (!url || url.hostname !== '127.0.0.1' || !secret) throw new Error('Se requiere Supabase local.')
const client = createClient<Database>(url.origin, secret, { auth: { persistSession: false, autoRefreshToken: false } })
const repo = new SupabaseRsvpRepository(client)

async function fixture() {
  const id = randomUUID()
  const invitationId = randomUUID()
  const tokenHash = hashInvitationToken(createInvitationToken())
  const { error } = await client.from('events').insert({
    id, slug: 'sintetico-' + id, couple_display_name: 'Pareja ficticia', web_rsvp_policy: 'editable',
    rsvp_deadline_at: new Date(Date.now() + 3600000).toISOString(), invitation_expires_at: new Date(Date.now() + 7200000).toISOString(),
  })
  if (error) throw new Error('Evento sintético no disponible')
  const response = await client.from('invitations').insert({
    id: invitationId, event_id: id, token_hash: tokenHash, display_name: 'Grupo ficticio', reserved_passes: 4,
  })
  expect(response.error).toBeNull()
  const write = (attendeeCount: number, expectedVersion = 0) => repo.submit({
    tokenHash, eventId: id, status: attendeeCount === 0 ? 'declined' : 'confirmed', attendeeCount, expectedVersion,
  })
  const history = async () => {
    const result = await client.from('rsvp_history').select('old_count,new_count,source').eq('invitation_id', invitationId)
    expect(result.error).toBeNull()
    return result.data
  }
  return { id, invitationId, write, history, tokenHash }
}

it('serializa duplicados y ediciones diferentes con la misma versión', async () => {
  const { write, history } = await fixture()
  const attempts = await Promise.all(Array.from({ length: 6 }, () => write(4)))
  expect(attempts[0]).toMatchObject({ version: 1, attendeeCount: 4 })
  expect(attempts.every(item => JSON.stringify(item) === JSON.stringify(attempts[0]))).toBe(true)
  expect(await history()).toEqual([{ old_count: null, new_count: 4, source: 'web' }])
  const edits = await Promise.all([write(2, 1), write(0, 1)])
  expect(edits).toContain('conflict')
  expect(edits).toContainEqual(expect.objectContaining({ version: 2 }))
  expect(await write(4)).toBe('conflict')
  expect(await history()).toHaveLength(2)
})

it('aísla reintentos simultáneos de dos eventos con cupos y tokens cruzados', async () => {
  const [a, b] = await Promise.all([fixture(), fixture()])
  const cross = (eventId: string, tokenHash: string) => repo.submit({
    eventId, tokenHash, status: 'confirmed', attendeeCount: 2, expectedVersion: 0,
  })
  const results = await Promise.all(Array.from({ length: 4 }, () => Promise.all([
    a.write(4), b.write(1), a.write(5), cross(a.id, b.tokenHash), cross(b.id, a.tokenHash),
  ])))
  for (const row of results) {
    expect(row).toMatchObject([
      { attendeeCount: 4, version: 1 }, { attendeeCount: 1, version: 1 },
      'capacity', 'invalid', 'invalid',
    ])
  }
  expect(await a.history()).toEqual([{ old_count: null, new_count: 4, source: 'web' }])
  expect(await b.history()).toEqual([{ old_count: null, new_count: 1, source: 'web' }])
})

it('serializa reducción de pases y confirmación', async () => {
  const { write, invitationId, history } = await fixture()
  const [answer, reduction] = await Promise.all([
    write(4), client.from('invitations').update({ reserved_passes: 2 }).eq('id', invitationId),
  ])
  if (reduction.error) {
    expect(reduction.error.code).toBe('23514')
    expect(answer).toMatchObject({ attendeeCount: 4 })
    expect(await history()).toHaveLength(1)
  } else {
    expect(answer).toBe('capacity')
    expect(await history()).toHaveLength(0)
  }
})

it('respeta el evento, el canal manual, el cierre y la revocación', async () => {
  const { write, id, invitationId, history, tokenHash } = await fixture()
  expect(await repo.submit({ eventId: randomUUID(), tokenHash, status: 'confirmed', attendeeCount: 1, expectedVersion: 0 })).toBe('invalid')
  expect((await client.from('rsvps').insert({
    invitation_id: invitationId, source: 'whatsapp', status: 'confirmed', attendee_count: 2,
  })).error).toBeNull()
  expect(await write(3, 1)).toBe('conflict')
  expect((await client.from('events').update({ rsvp_deadline_at: '2000-01-01T00:00:00Z' }).eq('id', id)).error).toBeNull()
  expect(await write(3, 1)).toBe('closed')
  expect((await client.from('invitations').update({ active: false }).eq('id', invitationId)).error).toBeNull()
  expect(await write(3, 1)).toBe('invalid')
  expect(await history()).toHaveLength(0)
})

it('no admite una respuesta después de expirar el enlace aunque se reintente', async () => {
  const { id, write, history } = await fixture()
  expect(await write(1)).toMatchObject({ version: 1 })
  expect((await client.from('events').update({
    rsvp_deadline_at: '2000-01-01T00:00:00Z', invitation_expires_at: '2000-01-02T00:00:00Z',
  }).eq('id', id)).error).toBeNull()
  expect(await write(1)).toBe('invalid')
  expect(await history()).toHaveLength(1)
})

it('distingue el cierre de la vigencia y falla en cerrado sin un corte configurado', async () => {
  const { id, write, history } = await fixture()
  for (const deadline of ['2000-01-01T00:00:00Z', null]) {
    expect((await client.from('events').update({ rsvp_deadline_at: deadline }).eq('id', id)).error).toBeNull()
    expect(await write(2)).toBe('closed')
  }
  expect(await history()).toHaveLength(0)
})
