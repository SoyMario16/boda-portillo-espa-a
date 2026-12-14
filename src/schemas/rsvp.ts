import { z } from 'zod'
import { validCount } from '../domain/rsvp'

const decision = {
  status: z.enum(['confirmed', 'declined']),
  attendeeCount: z.int32().nonnegative(),
}

export const rsvpSnapshot = z.strictObject({
  status: z.enum(['pending', 'confirmed', 'declined']),
  attendeeCount: z.int32().nullable(),
  version: z.int32().nonnegative(),
  mode: z.enum(['open', 'locked', 'closed']),
  deadline: z.iso.datetime({ offset: true }).nullable(),
}).refine(({ status, attendeeCount }) => validCount(status, attendeeCount, 2_147_483_647))

export type RsvpSnapshot = z.infer<typeof rsvpSnapshot>

export const rsvpForm = (passes: number) => z.strictObject({
  status: decision.status,
  attendeeCount: z.int32({ error: 'Elige una cantidad válida.' }),
}).refine(({ status, attendeeCount }) => validCount(status, attendeeCount, passes), {
  path: ['attendeeCount'],
  message: `Elige entre 1 y ${passes} asistentes.`,
})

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
