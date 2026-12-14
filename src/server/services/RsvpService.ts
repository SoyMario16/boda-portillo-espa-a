import type { RsvpInput, RsvpResult } from '../../schemas/rsvp'
import { invitationAccessKey } from '../security/invitation-access-key'
import { hashInvitationToken, isInvitationToken } from '../security/invitation-token'

type Submission = Omit<RsvpInput, 'token'> & { eventId: string; tokenHash: string }

export interface RsvpRepository {
  consumeAccess(key: string): Promise<boolean>
  submit(input: Submission): Promise<RsvpResult>
}

export class RsvpService {
  constructor(
    private readonly repository: RsvpRepository,
    private readonly eventId: string,
    private readonly accessSecret: string,
  ) {
    if (!isInvitationToken(accessSecret)) throw new Error('Configuración RSVP incompleta.')
  }

  async allow(address: string) {
    const key = invitationAccessKey(address, Buffer.from(this.accessSecret, 'base64url'))
    return this.repository.consumeAccess(key)
  }

  async submit({ token, ...decision }: RsvpInput): Promise<RsvpResult> {
    if (!isInvitationToken(token)) return 'invalid'
    return this.repository.submit({ ...decision, eventId: this.eventId, tokenHash: hashInvitationToken(token) })
  }
}
