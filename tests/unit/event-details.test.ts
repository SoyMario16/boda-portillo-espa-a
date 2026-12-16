import { describe, expect, it } from 'vitest'
import { createCalendarEvent, googleCalendarLink, googleMapsLink, invitationCalendar } from '../../src/utils/calendar'
import { eventTimeZone, guatemalaTime, invitationTime, remainingTime, utcInstant } from '../../src/utils/event-time'
import { eventDetails } from '../../src/config/event-details'

const fixture = {
  uid: 'ficticio@invitacion.invalid',
  title: 'Boda; ficticia, prueba',
  location: 'Dirección; ficticia, local\\ salón\r\n' + 'á😀'.repeat(40),
  startsAt: '2030-02-03T00:00:00Z',
}

describe('Fechas de evento', () => {
  it('formatea en Guatemala y rechaza instantes ambiguos o imposibles', () => {
    expect(eventTimeZone).toBe('America/Guatemala')
    expect(guatemalaTime(fixture.startsAt)).toBe('18:00')
    expect(guatemalaTime('2030-02-03T06:00:00Z')).toBe('00:00')
    expect(utcInstant('2030-02-30T00:00:00Z')).toBeNull()
    expect(utcInstant('2030-02-03T00:00:00')).toBeNull()
  })

  it('presenta la hora local y pasa de un día a 23:59:59', () => {
    expect(invitationTime('2030-02-03T06:00:00Z')).toBe('12:00 a. m.')
    expect(invitationTime('2030-02-03T18:00:00Z')).toBe('12:00 p. m.')
    expect(invitationTime(eventDetails.calendar.startsAt)).toBe('6:30 p. m.')
    expect(invitationTime(undefined)).toBeNull()
    expect(remainingTime(86400000, 0).days).toBe(1)
    expect(remainingTime(86400000, 1000)).toEqual({ total: 86399, days: 0, hours: 23, minutes: 59, seconds: 59 })
  })

  it('desglosa los segundos y llega a cero exactamente en el inicio', () => {
    expect(remainingTime(90_061_000, 0)).toEqual({ total: 90_061, days: 1, hours: 1, minutes: 1, seconds: 1 })
    expect(remainingTime(1000, 999).total).toBe(1)
    expect(remainingTime(1000, 1000).total).toBe(0)
    expect(remainingTime(1000, 5000).seconds).toBe(0)
  })
})

describe('Calendario y mapas', () => {
  it('exige ubicación e inicio y rechaza un fin inválido', () => {
    expect(createCalendarEvent({ ...eventDetails.calendar, startsAt: undefined })).toBeNull()
    expect(createCalendarEvent({ ...fixture, location: ' ' })).toBeNull()
    expect(createCalendarEvent({ ...fixture, endsAt: fixture.startsAt })).toBeNull()
    expect(createCalendarEvent({ ...fixture, endsAt: 'sin confirmar' })).toBeNull()
  })

  it('exporta un ICS CRLF y UTF-8 con UID estable y sin un fin no declarado', () => {
    const event = createCalendarEvent(fixture)!
    const ical = invitationCalendar(event, new Date('2029-01-01T09:08:07Z'))
    expect(ical).toContain('UID:ficticio@invitacion.invalid\r\n')
    expect(ical).toContain('DTSTAMP:20290101T090807Z\r\nDTSTART:20300203T000000Z\r\n')
    expect(ical).not.toContain('DTEND:')
    expect(ical).not.toMatch(/(?<!\r)\n/)
    expect(ical.replaceAll('\r\n ', '')).toContain('LOCATION:Dirección\\; ficticia\\, local\\\\ salón\\n')
    expect(Math.max(...ical.split('\r\n').map((line) => Buffer.byteLength(line)))).toBeLessThanOrEqual(75)
    expect(googleCalendarLink(event)).toBeNull()
  })

  it('usa los mismos instantes, título y ubicación en ambos formatos', () => {
    const event = createCalendarEvent({ ...fixture, endsAt: '2030-02-03T04:00:00Z' })!
    expect(invitationCalendar(event)).toContain('DTEND:20300203T040000Z\r\n')
    const url = new URL(googleCalendarLink(event)!)
    expect(url.origin).toBe('https://calendar.google.com')
    expect(url.searchParams.get('dates')).toBe('20300203T000000Z/20300203T040000Z')
    expect(url.searchParams.get('text')).toBe(fixture.title)
    expect(url.searchParams.get('location')).toBe(fixture.location)
    expect(url.searchParams.get('ctz')).toBe('America/Guatemala')
  })

  it('permite rutas oficiales de Maps y bloquea redirecciones u orígenes ajenos', () => {
    expect(googleMapsLink('https://www.google.com/maps/search/?api=1&query=demo')).toContain('/maps/')
    expect(googleMapsLink(eventDetails.activities[0]?.venue?.mapsUrl)).toBe('https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7')
    expect(googleMapsLink('https://www.google.com/url?q=https://example.org')).toBeNull()
    expect(googleMapsLink('https://www.google.com.example.org/maps/')).toBeNull()
    expect(googleMapsLink('https://cuenta@www.google.com/maps/')).toBeNull()
  })
})
