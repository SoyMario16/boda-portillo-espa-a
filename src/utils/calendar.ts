import { eventTimeZone, utcInstant } from './event-time'

export interface CalendarEvent {
  uid: string
  title: string
  startsAt: Date
  endsAt: Date | null
  location: string
}

export function createCalendarEvent(input: {
  uid: string; title: string; startsAt?: string; endsAt?: string; location?: string
}): CalendarEvent | null {
  const startsAt = input.startsAt && utcInstant(input.startsAt)
  const endsAt = input.endsAt ? utcInstant(input.endsAt) : null
  const location = input.location?.trim()
  if (!startsAt || !location || (input.endsAt && (!endsAt || endsAt <= startsAt))) return null
  return { uid: input.uid, title: input.title, startsAt, endsAt, location }
}

function timestamp(value: Date): string {
  return value.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function escapeText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/[,;]/g, '\\$&')
}

function foldLine(line: string): string {
  const encoder = new TextEncoder()
  let bytes = 0
  let folded = ''
  for (const character of line) {
    const size = encoder.encode(character).length
    if (bytes + size > 75) {
      folded += '\r\n '
      bytes = 1
    }
    folded += character
    bytes += size
  }
  return folded
}

export function invitationCalendar(event: CalendarEvent, generatedAt = new Date()): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitacion Portillo Espana//Boda//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${escapeText(event.uid)}`,
    `DTSTAMP:${timestamp(generatedAt)}`,
    `DTSTART:${timestamp(event.startsAt)}`,
    ...(event.endsAt ? [`DTEND:${timestamp(event.endsAt)}`] : []),
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

export function googleCalendarLink(event: CalendarEvent): string | null {
  if (!event.endsAt) return null
  const url = new URL('https://calendar.google.com/calendar/render')
  url.search = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${timestamp(event.startsAt)}/${timestamp(event.endsAt)}`,
    location: event.location,
    ctz: eventTimeZone,
  }).toString()
  return url.href
}

export function googleMapsLink(value?: string): string | null {
  const url = value && URL.parse(value)
  if (!url || url.username || url.password) return null
  const canonical = url.origin === 'https://www.google.com'
    && (url.pathname.startsWith('/maps/') || url.pathname === '/maps')
  const short = url.origin === 'https://maps.app.goo.gl'
    && /^\/[A-Za-z0-9_-]+$/.test(url.pathname) && !url.search && !url.hash
  return canonical || short ? url.href : null
}
