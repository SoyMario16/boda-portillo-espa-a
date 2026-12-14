export type RsvpStatus = 'pending' | 'confirmed' | 'declined'

export function validCount(status: RsvpStatus, count: number | null, passes: number): boolean {
  if (status === 'pending') return count === null
  if (status === 'declined') return count === 0
  return status === 'confirmed' && count !== null && Number.isInteger(count) && count >= 1 && count <= passes
}
