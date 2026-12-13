import { randomUUID } from 'node:crypto'
import { describe, expect, it, vi } from 'vitest'
import { invitationAccessKey } from '../../src/server/security/invitation-access-key'
import { createInvitationToken, hashInvitationToken, isInvitationToken } from '../../src/server/security/invitation-token'
import { InvitationService, type InvitationRepository } from '../../src/server/services/InvitationService'

function setup() {
  const eventId = randomUUID()
  const id = randomUUID()
  const repository = {
    insert: vi.fn<InvitationRepository['insert']>().mockResolvedValue({ id }),
    currentHash: vi.fn<InvitationRepository['currentHash']>().mockResolvedValue(hashInvitationToken(createInvitationToken())),
    rotate: vi.fn<InvitationRepository['rotate']>().mockResolvedValue('rotated'),
    consumeAccess: vi.fn<InvitationRepository['consumeAccess']>().mockResolvedValue(true),
    findAvailable: vi.fn<InvitationRepository['findAvailable']>().mockResolvedValue(null),
  }
  const service = new InvitationService(repository, {
    eventId,
    siteUrl: 'https://invitacion.example',
    accessSecret: createInvitationToken(),
  })
  return { service, repository, eventId, id }
}

const address = '192.0.2.17'

describe('InvitationService', () => {
  it('issues only a link and invitation id, persists only the hash and retries a collision', async () => {
    const { service, repository, eventId, id } = setup()
    repository.insert.mockResolvedValueOnce('collision')
    const issued = await service.issue({ displayName: ' Familia ficticia ', reservedPasses: 3 })
    const token = new URL(issued.url).pathname.slice('/i/'.length)

    expect(issued).toEqual({ kind: 'issued', invitationId: id, url: `https://invitacion.example/i/${token}` })
    expect(isInvitationToken(token)).toBe(true)
    expect(Buffer.from(token, 'base64url')).toHaveLength(32)
    expect(repository.insert).toHaveBeenCalledTimes(2)
    expect(repository.insert).toHaveBeenLastCalledWith({
      eventId, displayName: 'Familia ficticia', reservedPasses: 3, tokenHash: hashInvitationToken(token),
    })
    expect(repository.insert.mock.calls[0]?.[0].tokenHash).not.toBe(hashInvitationToken(token))
  })

  it('rejects invalid groups before writing', async () => {
    const { service, repository } = setup()
    await expect(service.issue({ displayName: ' ', reservedPasses: 2 })).rejects.toThrow()
    await expect(service.issue({ displayName: 'Familia ficticia', reservedPasses: 0 })).rejects.toThrow()
    expect(repository.insert).not.toHaveBeenCalled()
  })

  it('bounds retries if uniqueness cannot be obtained', async () => {
    const { service, repository } = setup()
    repository.insert.mockResolvedValue('collision')
    await expect(service.issue({ displayName: 'Familia ficticia', reservedPasses: 1 }))
      .rejects.toThrow('No fue posible emitir el enlace de invitación.')
    expect(repository.insert).toHaveBeenCalledTimes(3)
  })

  it('reuses the expected hash when retrying reissue and returns no link on a stale write', async () => {
    const { service, repository, id, eventId } = setup()
    const expectedHash = hashInvitationToken(createInvitationToken())
    repository.currentHash.mockResolvedValue(expectedHash)
    repository.rotate.mockResolvedValueOnce('collision').mockResolvedValueOnce('unavailable')

    await expect(service.reissue(id)).resolves.toEqual({ kind: 'unavailable' })
    expect(repository.rotate).toHaveBeenCalledTimes(2)
    expect(repository.rotate).toHaveBeenNthCalledWith(1, {
      eventId, invitationId: id, expectedHash, newHash: expect.any(String),
    })
    expect(repository.rotate).toHaveBeenNthCalledWith(2, {
      eventId, invitationId: id, expectedHash, newHash: expect.any(String),
    })
    expect(repository.rotate.mock.calls[0]?.[0].newHash).not.toBe(repository.rotate.mock.calls[1]?.[0].newHash)
  })

  it('uses the same invalid result for malformed and unknown tokens', async () => {
    const { service, repository, eventId } = setup()
    const valid = createInvitationToken()
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
    const lastIndex = alphabet.indexOf(valid.slice(-1))
    const noncanonical = valid.slice(0, -1) + alphabet[lastIndex + 1]
    const unknown = await service.resolve(valid, address)

    for (const token of ['', valid + '=', noncanonical, valid + '\n', '../invalid']) {
      expect(await service.resolve(token, address)).toEqual(unknown)
    }
    expect(unknown.kind).toBe('invalid')
    expect(repository.findAvailable).toHaveBeenCalledExactlyOnceWith(eventId, hashInvitationToken(valid))
    expect(repository.consumeAccess).toHaveBeenCalledTimes(6)
  })

  it('skips the lookup when the persistent limiter denies access or fails', async () => {
    const { service, repository } = setup()
    const token = createInvitationToken()
    repository.consumeAccess.mockResolvedValueOnce(false).mockRejectedValueOnce(new Error('limit unavailable'))
    await expect(service.resolve(token, address)).resolves.toEqual({ kind: 'rate-limited' })
    await expect(service.resolve(token, address)).rejects.toThrow('limit unavailable')
    expect(repository.findAvailable).not.toHaveBeenCalled()
  })

  it('uses a stable keyed fingerprint for equivalent IPv6 addresses', () => {
    const secret = Buffer.from(createInvitationToken(), 'base64url')
    const short = invitationAccessKey('2001:db8::1', secret)
    expect(short).toMatch(/^[0-9a-f]{64}$/)
    expect(short).toBe(invitationAccessKey('2001:0db8:0:0:0:0:0:1', secret))
    expect(short).not.toBe(invitationAccessKey(address, secret))
  })
})
