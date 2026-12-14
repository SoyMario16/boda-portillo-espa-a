# Detalles del evento y calendario

La invitación muestra una sola celebración el **16 de enero de 2027 a las 18:00**, en **Balneario Atulapa**, Aldea Atulapa, Esquipulas, Chiquimula, Guatemala. Mario compartió el enlace y confirmó el horario el 13 de diciembre de 2026. El enlace corto redirige a la ficha correcta y la dirección coincide con la publicada por el lugar. [Google Maps](https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7) · [Dirección del balneario](https://atulapa.com/#ubicacion)

El inicio se configura como `2027-01-17T00:00:00Z`. La página presenta la hora en `America/Guatemala` y el contador usa el instante UTC desde cualquier zona. Al llegar al inicio, muestra «Llegó el gran día» y cancela su intervalo.

El archivo `/api/calendar.ics` usa el mismo inicio y ubicación. Incluye UID estable, DTSTAMP, texto escapado y líneas CRLF plegadas según RFC 5545. El campo DTEND y el enlace de Google Calendar quedan pendientes de una hora final confirmada. Maps y Google Calendar, cuando está disponible, usan enlaces sin referente. [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545)

Mario Palma aprobó los textos de regalos y despedida el 13 de diciembre de 2026. La [ficha editorial](contenido.md) recoge el texto íntegro. La despedida presenta el agradecimiento, «Con cariño,» y la firma en líneas separadas. La bienvenida queda pendiente. El botón «Guardar la fecha» descarga el ICS. Al pausar el contador y reanudarlo se recalcula el tiempo desde el reloj actual.

## Verificación

- `npm test` comprueba UTC, medianoche en Guatemala, límites del contador, escape y plegado de iCalendar y destinos permitidos.
- `npm run test:e2e` revisa el contador con reloj controlado, el archivo ICS y la navegación externa sin referente. La ruta `/__evento` es exclusiva del comando de desarrollo y se identifica como datos ficticios.
- La [suite de la ruta privada](ruta-privada.md#verificación-local) comprueba el contenido de la celebración, el archivo ICS del evento, la privacidad y la ausencia del fixture en el artefacto de Netlify.
