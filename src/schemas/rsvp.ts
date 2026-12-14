import { z } from 'zod'
import { validCount } from '../domain/rsvp'

const decision = {
  status: z.enum(['confirmed', 'declined']),
  attendeeCount: z.int32().nonnegative(),
}

export const rsvpRequest = z.strictObject({
  token: z.string(),
  ...decision,
  expectedVersion: z.int32().nonnegative(),
}).refine(({ status, attendeeCount }) => validCount(status, attendeeCount, 2_147_483_647))

export const rsvpResult = z.union([
  z.enum(['invalid', 'closed', 'conflict', 'capacity']),
  z.strictObject({
    ...decision,
    version: z.int32().positive(),
    updatedAt: z.iso.datetime({ offset: true }),
  }),
])

export type RsvpInput = z.infer<typeof rsvpRequest>
export type RsvpResult = z.infer<typeof rsvpResult>
