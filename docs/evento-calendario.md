# Detalles del evento y calendario

La invitación muestra una sola celebración el **16 de enero de 2027 a las 18:30**, en **Salón Los Abuelos**, Aldea Atulapa, Esquipulas. El calendario utiliza el mismo nombre y dirección abreviada. Se conserva el [mapa compartido](https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7), que identifica el balneario donde se encuentra la ubicación indicada.

El inicio se configura como `2027-01-17T00:30:00Z`. La página presenta la hora en `America/Guatemala` y el contador usa el instante UTC desde cualquier zona. Al llegar al inicio, muestra «Llegó el gran día» y cancela su intervalo.

El archivo `/api/calendar.ics` usa el mismo inicio y ubicación. Incluye UID estable, DTSTAMP, texto escapado y líneas CRLF plegadas según RFC 5545. El campo DTEND y el enlace de Google Calendar quedan pendientes de una hora final confirmada. Maps y Google Calendar, cuando está disponible, usan enlaces sin referente. [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545)

Mario Palma aprobó los textos de regalos y despedida el 13 de diciembre de 2026. La [ficha editorial](contenido.md) recoge el texto íntegro. La despedida presenta el agradecimiento, «Con cariño,» y la firma en líneas separadas. La bienvenida queda pendiente. El botón «Guardar la fecha» descarga el ICS. Al pausar el contador y reanudarlo se recalcula el tiempo desde el reloj actual.

## Verificación

- `npm test` comprueba UTC, medianoche en Guatemala, límites del contador, escape y plegado de iCalendar y destinos permitidos.
- `npm run test:e2e` revisa el contador con reloj controlado, el archivo ICS y la navegación externa sin referente. La ruta `/__evento` es exclusiva del comando de desarrollo y se identifica como datos ficticios.
- La [suite de la ruta privada](ruta-privada.md#verificación-local) comprueba el contenido de la celebración, el archivo ICS del evento, la privacidad y la ausencia del fixture en el artefacto de Netlify.
