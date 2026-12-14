import { z } from 'zod'
import type { RsvpSnapshot } from '../../schemas/rsvp'
import { invitationAccessKey } from '../security/invitation-access-key'
import { createInvitationToken, hashInvitationToken, isInvitationToken } from '../security/invitation-token'

type Family = { displayName: string; reservedPasses: number }
type InvitationPreview = Family & { reply?: RsvpSnapshot }
type NewInvitation = Family & { eventId: string; tokenHash: string }

export interface InvitationRepository {
  insert(input: NewInvitation): Promise<{ id: string } | 'collision'>
  currentHash(eventId: string, invitationId: string): Promise<string | null>
  rotate(input: {
    eventId: string
    invitationId: string
    expectedHash: string
    newHash: string
  }): Promise<'rotated' | 'collision' | 'unavailable'>
  consumeAccess(clientKey: string): Promise<boolean>
  findAvailable(eventId: string, tokenHash: string): Promise<InvitationPreview | null>
}

type IssuedInvitation = { kind: 'issued'; invitationId: string; url: string }
type InvitationAccess =
  | { kind: 'available'; invitation: InvitationPreview }
  | { kind: 'invalid'; message: string }
  | { kind: 'rate-limited' }

const invalidInvitationMessage = 'Este enlace de invitación no está disponible.'
const maxAttempts = 3
const uuid = z.uuid()
const family = z.object({
  displayName: z.string().trim().min(1),
  reservedPasses: z.int().positive().max(2_147_483_647),
})

export class InvitationService {
  private readonly eventId: string
  private readonly origin: string
  private readonly accessSecret: Uint8Array

  constructor(
    private readonly repository: InvitationRepository,
    options: { eventId: string; siteUrl: string; accessSecret: string },
  ) {
    this.eventId = uuid.parse(options.eventId)
    this.origin = invitationOrigin(options.siteUrl)
    if (!isInvitationToken(options.accessSecret)) {
      throw new Error('El limitador de invitaciones requiere una clave base64url de 32 bytes.')
    }
    this.accessSecret = Buffer.from(options.accessSecret, 'base64url')
  }

  // The caller authorizes the operator for this event before invoking a write.
  async issue(input: Family): Promise<IssuedInvitation> {
    const invitation = family.parse(input)
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const token = createInvitationToken()
      const result = await this.repository.insert({
        ...invitation,
        eventId: this.eventId,
        tokenHash: hashInvitationToken(token),
      })
      if (result !== 'collision') return this.issued(result.id, token)
    }
    throw new Error('No fue posible emitir el enlace de invitación.')
  }

  async reissue(invitationId: string): Promise<IssuedInvitation | { kind: 'unavailable' }> {
    const id = uuid.parse(invitationId)
    const expectedHash = await this.repository.currentHash(this.eventId, id)
    if (!expectedHash) return { kind: 'unavailable' }

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const token = createInvitationToken()
      const newHash = hashInvitationToken(token)
      if (newHash === expectedHash) continue

      const result = await this.repository.rotate({ eventId: this.eventId, invitationId: id, expectedHash, newHash })
      if (result === 'rotated') return this.issued(id, token)
      if (result === 'unavailable') return { kind: 'unavailable' }
    }
    throw new Error('No fue posible reemitir el enlace de invitación.')
  }

  async resolve(token: string, trustedClientAddress: string): Promise<InvitationAccess> {
    const allowed = await this.repository.consumeAccess(invitationAccessKey(trustedClientAddress, this.accessSecret))
    if (!allowed) return { kind: 'rate-limited' }
    const invalidInvitation = { kind: 'invalid', message: invalidInvitationMessage } as const
    if (!isInvitationToken(token)) return invalidInvitation

    const invitation = await this.repository.findAvailable(this.eventId, hashInvitationToken(token))
    return invitation ? { kind: 'available', invitation } : invalidInvitation
  }

  private issued(invitationId: string, token: string): IssuedInvitation {
    return { kind: 'issued', invitationId, url: new URL(`/i/${token}`, this.origin).href }
  }
}

export function invitationOrigin(siteUrl: string): string {
  const url = URL.parse(siteUrl)
  const localHttp = url?.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (!url || (!localHttp && url.protocol !== 'https:') || url.username || url.password) {
    throw new Error('Configura un origen HTTPS para los enlaces de invitación.')
  }
  return url.origin
}
