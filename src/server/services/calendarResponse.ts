import { createCalendarEvent, invitationCalendar } from '../../utils/calendar'

export function calendarResponse(input: Parameters<typeof createCalendarEvent>[0]) {
  const event = createCalendarEvent(input)
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
  })
  if (!event) return new Response(null, { status: 404, headers })
  headers.set('Content-Type', 'text/calendar; charset=utf-8')
  headers.set('Content-Disposition', 'attachment; filename="boda.ics"')
  return new Response(invitationCalendar(event), { headers })
}
