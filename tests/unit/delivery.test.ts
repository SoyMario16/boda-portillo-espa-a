import { randomBytes, randomUUID } from 'node:crypto'
import { expect, it } from 'vitest'
import { createInvitationToken, hashInvitationToken } from '../../src/server/security/invitation-token'
import { seal, unseal } from '../../src/server/security/delivery'

it('autentica evento, huella y contenido con una clave independiente', () => {
  const event = randomUUID()
  const key = randomBytes(32).toString('base64url')
  const token = createInvitationToken()
  const digest = hashInvitationToken(token)
  const sealed = seal(key, event, token)
  expect(sealed.length).toBe(95)
  expect(sealed === seal(key, event, token)).toBe(false)
  expect(unseal(key, event, digest, sealed) === token).toBe(true)
  expect(() => unseal(key, randomUUID(), digest, sealed)).toThrow()
  expect(() => unseal(key, event, 'other', sealed)).toThrow()
  expect(() => unseal(createInvitationToken(), event, digest, sealed)).toThrow()
  expect(() => unseal(key, event, digest, (sealed[0] === 'A' ? 'B' : 'A') + sealed.slice(1))).toThrow()
  expect(() => seal(undefined, event, token)).toThrow()
})
