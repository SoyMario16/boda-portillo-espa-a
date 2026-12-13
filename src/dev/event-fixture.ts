import type { EventDetails } from '../config/event-details'

const venue = {
  name: 'Salón de demostración',
  address: 'Dirección ficticia para revisar la invitación',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ubicaci%C3%B3n+ficticia+de+demostraci%C3%B3n',
}

export const eventFixture: EventDetails = {
  activities: [
    { label: 'Ceremonia', startsAt: '2030-02-03T00:00:00Z', venue },
    { label: 'Recepción', startsAt: '2030-02-03T01:00:00Z', venue },
  ],
  calendar: {
    uid: 'boda-demo-2030-02-02@invitacion.invalid',
    title: 'Boda de demostración',
    startsAt: '2030-02-03T00:00:00Z',
    endsAt: '2030-02-03T04:00:00Z',
    location: venue.address,
  },
  giftMessage: 'Texto ficticio para revisar la sección de regalos.',
  farewell: 'Despedida ficticia para revisar el cierre de la invitación.',
}
