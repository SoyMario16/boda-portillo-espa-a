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
  name: 'Balneario Atulapa',
  address: 'Aldea Atulapa, Esquipulas, Chiquimula, Guatemala',
  mapsUrl: 'https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7',
}

export const eventDetails: EventDetails = {
  giftMessage: 'Compartir este día con ustedes es nuestro mejor regalo. Si desean tener un detalle con nosotros, habrá una lluvia de sobres.',
  farewell: 'Gracias por celebrar con nosotros. Nos alegrará verlos el 16 de enero.',
  activities: [{ label: 'Celebración', startsAt, venue }],
  calendar: {
    uid: 'boda-portillo-espana-2027-01-16@invitacion.invalid',
    title: 'Boda de Mario Portillo y Dorita España',
    startsAt,
    location: `${venue.name}, ${venue.address}`,
  },
}
