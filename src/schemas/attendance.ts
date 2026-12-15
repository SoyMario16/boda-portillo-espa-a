import { z } from 'zod'

const count = z.int().min(0).max(2147483647)
const channel = z.enum(['web','whatsapp','admin'])
const fields = { id: z.uuid(), version: count, count }
export const manualAnswer = z.discriminatedUnion('action', [
  z.strictObject({ ...fields, action: z.literal('record') }),
  z.strictObject({ ...fields, action: z.enum(['keep','verified_replace']), verified: z.literal(true) }),
])
export type ManualAnswer = z.infer<typeof manualAnswer>

export const snapshot = z.object({
  open: z.boolean(),
  groups: z.array(z.object({
    ...fields, name: z.string(), passes: z.int().positive(), active: z.boolean(),
    status: z.enum(['pending','confirmed','declined']), source: channel.nullable(),
    reviews: z.array(z.object({ count, version: count })),
    history: z.array(z.object({
      at: z.string(), source: channel, actor: z.string().nullable(), before: count.nullable(), after: count.nullable(),
    })).nullable(),
  })),
})
export type Snapshot = z.infer<typeof snapshot>
export type AttendanceGroup = Snapshot['groups'][number]
