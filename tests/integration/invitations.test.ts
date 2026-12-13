import { randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { describe, expect, it } from 'vitest'
import { SupabaseInvitationRepository } from '../../src/server/repositories/SupabaseInvitationRepository'
import { invitationAccessKey } from '../../src/server/security/invitation-access-key'
import { createInvitationToken, hashInvitationToken } from '../../src/server/security/invitation-token'
import { InvitationService } from '../../src/server/services/InvitationService'
import type { Database } from '../../src/types/database'

const url = URL.parse(process.env.TEST_SUPABASE_URL ?? '')
const secret = process.env.TEST_SUPABASE_SECRET_KEY
const publishableKey = process.env.TEST_SUPABASE_PUBLISHABLE_KEY
if (!url || !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) || !secret || !publishableKey) {
  throw new Error('Las pruebas requieren el Supabase local con datos desechables.')
}

const options = { auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } }
const client = createClient<Database>(url.origin, secret, options)
const repository = new SupabaseInvitationRepository(client)
const address = '192.0.2.35'
const accessSecret = createInvitationToken()
const future = () => new Date(Date.now() + 3_600_000).toISOString()
const past = () => new Date(Date.now() - 3_600_000).toISOString()

async function createEvent(expiry: string | null = future()) {
  const id = randomUUID()
  const { error } = await client.from('events').insert({
    id,
    slug: `evento-ficticio-${id}`,
    couple_display_name: 'Pareja ficticia',
    rsvp_deadline_at: new Date(Date.now() - 7_200_000).toISOString(),
    invitation_expires_at: expiry,
  })
  if (error) throw new Error(`No se pudo crear el evento sintético (${error.code}).`)
  return { id, service: new InvitationService(repository, {
    eventId: id, siteUrl: 'https://invitacion.example', accessSecret,
  }) }
}

function tokenFrom(link: { url: string }) {
  return new URL(link.url).pathname.slice('/i/'.length)
}

async function snapshot(invitationId: string) {
  const [invitation, rsvp, history] = await Promise.all([
    client.from('invitations')
      .select('id,event_id,display_name,reserved_passes,token_hash,active,updated_at')
      .eq('id', invitationId).single(),
    client.from('rsvps').select('*').eq('invitation_id', invitationId).maybeSingle(),
    client.from('rsvp_history').select('*').eq('invitation_id', invitationId),
  ])
  if (invitation.error || rsvp.error || history.error) throw new Error('No se pudo leer el estado sintético.')
  return { invitation: invitation.data, rsvp: rsvp.data, history: history.data }
}

describe('InvitationService con Supabase local', () => {
  it('aísla dos familias y eventos, persiste solo el hash y consulta sin cambiar la invitación ni el RSVP', async () => {
    const first = await createEvent()
    const other = await createEvent()
    const a = await first.service.issue({ displayName: 'Familia ficticia A', reservedPasses: 2 })
    const b = await first.service.issue({ displayName: 'Familia ficticia B', reservedPasses: 4 })
    const before = await snapshot(a.invitationId)
    const token = tokenFrom(a)
    expect(before.invitation.token_hash === hashInvitationToken(token)).toBe(true)
    expect(JSON.stringify(before).includes(token)).toBe(false)

    expect(await first.service.resolve(token, address)).toEqual({
      kind: 'available', invitation: { displayName: 'Familia ficticia A', reservedPasses: 2 },
    })
    expect(await first.service.resolve(tokenFrom(b), address)).toEqual({
      kind: 'available', invitation: { displayName: 'Familia ficticia B', reservedPasses: 4 },
    })
    const unknown = await first.service.resolve(createInvitationToken(), address)
    expect(unknown.kind).toBe('invalid')
    expect(await other.service.resolve(token, address)).toEqual(unknown)
    expect(await other.service.reissue(a.invitationId)).toEqual({ kind: 'unavailable' })
    expect(await snapshot(a.invitationId)).toEqual(before)
  })

  it('devuelve el mismo resultado para una invitación expirada, revocada o sin vigencia definida', async () => {
    const expired = await createEvent(past())
    const unconfigured = await createEvent(null)
    const active = await createEvent()
    const family = { displayName: 'Familia ficticia', reservedPasses: 2 }
    const revoked = await active.service.issue(family)
    const { error } = await client.from('invitations').update({ active: false }).eq('id', revoked.invitationId)
    expect(error?.code ?? null).toBeNull()

    const invalid = await active.service.resolve('invalid', address)
    expect(invalid.kind).toBe('invalid')
    expect(await expired.service.resolve(tokenFrom(await expired.service.issue(family)), address)).toEqual(invalid)
    expect(await unconfigured.service.resolve(tokenFrom(await unconfigured.service.issue(family)), address)).toEqual(invalid)
    expect(await active.service.resolve(tokenFrom(revoked), address)).toEqual(invalid)
    expect(await active.service.reissue(revoked.invitationId)).toEqual({ kind: 'unavailable' })
  })

  it('rota solo el hash, invalida el enlace anterior y conserva RSVP e historial', async () => {
    const { service } = await createEvent()
    const issued = await service.issue({ displayName: 'Familia ficticia', reservedPasses: 2 })
    const invitation = { invitation_id: issued.invitationId }
    const rsvp = await client.from('rsvps').insert({
      ...invitation, status: 'confirmed', attendee_count: 2, source: 'web',
    })
    const history = await client.from('rsvp_history').insert({
      ...invitation, new_status: 'confirmed', new_count: 2, source: 'web',
    })
    expect(rsvp.error?.code ?? null).toBeNull()
    expect(history.error?.code ?? null).toBeNull()
    const before = await snapshot(issued.invitationId)

    const rotated = await service.reissue(issued.invitationId)
    if (rotated.kind !== 'issued') throw new Error('La reemisión sintética no emitió un enlace.')
    expect(rotated.invitationId).toBe(issued.invitationId)
    expect((await service.resolve(tokenFrom(issued), address)).kind).toBe('invalid')
    expect((await service.resolve(tokenFrom(rotated), address)).kind).toBe('available')
    const after = await snapshot(issued.invitationId)
    expect(after.invitation.token_hash === hashInvitationToken(tokenFrom(rotated))).toBe(true)
    expect(after.rsvp).toEqual(before.rsvp)
    expect(after.history).toEqual(before.history)
  })

  it('maneja colisiones reales y permite una sola rotación para el mismo hash previo', async () => {
    const { service, id: eventId } = await createEvent()
    const first = await service.issue({ displayName: 'Familia ficticia A', reservedPasses: 2 })
    const second = await service.issue({ displayName: 'Familia ficticia B', reservedPasses: 4 })
    const expectedHash = hashInvitationToken(tokenFrom(first))
    const collidingHash = hashInvitationToken(tokenFrom(second))
    const input = { eventId, invitationId: first.invitationId, expectedHash }
    expect(await repository.insert({
      eventId, displayName: 'Familia ficticia C', reservedPasses: 1, tokenHash: collidingHash,
    })).toBe('collision')
    expect(await repository.rotate({ ...input, newHash: collidingHash })).toBe('collision')
    expect(await repository.currentHash(eventId, first.invitationId) === expectedHash).toBe(true)

    const candidates = [createInvitationToken(), createInvitationToken()]
    const results = await Promise.all(candidates.map((token) => repository.rotate({
      ...input, newHash: hashInvitationToken(token),
    })))
    expect([...results].sort()).toEqual(['rotated', 'unavailable'])
    const lookups = await Promise.all(candidates.map((token) => service.resolve(token, address)))
    expect(lookups.map((result) => result.kind)).toEqual(results.map((result) =>
      result === 'rotated' ? 'available' : 'invalid'))
  })

  it('comparte el límite entre conexiones y bloquea las RPC para clientes anónimos', async () => {
    const secondRepository = new SupabaseInvitationRepository(createClient<Database>(url.origin, secret, options))
    const key = invitationAccessKey(address, Buffer.from(createInvitationToken(), 'base64url'))
    const attempts = await Promise.all(Array.from({ length: 61 }, (_, index) =>
      (index % 2 === 0 ? repository : secondRepository).consumeAccess(key)))
    expect(attempts).toContain(true)
    expect(attempts).toContain(false)

    const anon = createClient<Database>(url.origin, publishableKey, options)
    const response = await anon.rpc('consume_invitation_access', { p_client_key: key })
    expect(response.error?.code).toBe('42501')
  }, 20_000)
})
