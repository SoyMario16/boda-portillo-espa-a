export const eventTimeZone = 'America/Guatemala'

export function utcInstant(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value)) return null
  const date = new Date(value)
  const canonical = value.includes('.') ? value : value.replace('Z', '.000Z')
  return Number.isFinite(date.getTime()) && date.toISOString() === canonical ? date : null
}

const localTime = new Intl.DateTimeFormat('es-GT', {
  timeZone: eventTimeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})

export function guatemalaTime(value: string | undefined): string | null {
  const date = value && utcInstant(value)
  return date ? localTime.format(date) : null
}

export function remainingTime(start: number, now: number) {
  const total = Math.max(0, Math.ceil((start - now) / 1000))
  return {
    total,
    days: Math.floor(total / 86_400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  }
}
