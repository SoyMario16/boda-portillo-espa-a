export interface EventVenue { name: string; address: string; mapsUrl?: string }

export interface EventActivity {
  label: string
  startsAt?: string
  venue?: EventVenue
}

export interface EventDetails {
  activities: EventActivity[]
  calendar: { uid: string; title: string; startsAt?: string; endsAt?: string; location?: string }
  giftMessage?: string
  farewell?: string
}

const startsAt = '2027-01-17T00:00:00Z'
const venue: EventVenue = {
  name: 'Salón Los Abuelos',
  address: 'Aldea Atulapa, Esquipulas',
  mapsUrl: 'https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7',
}

export const eventDetails: EventDetails = {
  giftMessage: 'Nos sentimos bendecidos de tener familiares y amigos como tú. Agradeceremos tu detalle en un sobre.',
  farewell: 'Gracias por celebrar con nosotros. Nos alegrará verlos el 16 de enero.',
  activities: [{ label: 'Celebración', startsAt, venue }],
  calendar: {
    uid: 'boda-portillo-espana-2027-01-16@invitacion.invalid',
    title: 'Boda de Mario Portillo y Dorita España',
    startsAt,
    location: `${venue.name}, ${venue.address}`,
  },
}
