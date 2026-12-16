# Ficha de decisiones y contenido editorial · Subfase 2.1

**Responsable de revisión y registro:** Mario Palma. Entrega documental aprobada el 12 de diciembre de 2026. El [piloto de 7.3](qa/piloto.md) reúne las verificaciones de la versión actual y las decisiones humanas que faltan.

La ficha toma como base la entrevista y las aclaraciones recogidas en el stack v1.0. Ese documento confirma los datos de partida y conserva las contradicciones de la entrevista. El plan v1.0 define qué debe decidirse en esta subfase. [Stack v1.0, §§ 1.1, 2, 5 y 9](Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md) · [Plan v1.0, subfase 2.1](Plan_Implementacion_Boda_Mario_Dorita_v1.0.md#subfase-21--validación-de-requisitos-y-contenido-editorial)

## Datos confirmados

| Dato | Confirmación |
| --- | --- |
| Nombres | Mario Portillo y Dorita España. |
| Boda | 16 de enero de 2027, en la zona horaria `America/Guatemala`. |
| Fecha límite de confirmación | Todo el 5 de enero de 2027. Cierre exclusivo a las 00:00 del 6 en Guatemala. |
| Asistencia | Cada persona ocupa un pase, incluidos los niños. Solo se comunica la cantidad total. |
| Canales | Formulario web y WhatsApp. La familia conserva una sola respuesta vigente. |
| Regalos y música | Lluvia de sobres y despedida aprobadas. La música se rige por DP-05. |
| Exclusiones editoriales | Fotografías, galería, historia de la pareja, vestimenta, colores reservados y nombres de padres. |

## Ficha para responder con los novios

Mario coordina la validación y registra el acuerdo, la fecha y la referencia de aprobación en el [registro de decisiones](decisiones-pendientes.md). Los datos operativos sensibles y la lista real se reciben por canal privado.

### Lugares y horarios

**Actualización del 16 de diciembre de 2026.** Mario Palma confirmó una única celebración el 16 de enero de 2027 a las 18:30 en Salón Los Abuelos, Aldea Atulapa, Esquipulas. Esta confirmación sustituye las ubicaciones y actividades planteadas en la entrevista. La hora final queda pendiente. [Mapa confirmado](https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7).

- [x] **DP-01 · Lugar.** Salón Los Abuelos.
- [x] **Tu asistencia.** Mostrar el cupo del grupo con «Hemos reservado 4 espacios para ti.» o «Hemos reservado 1 espacio para ti.» según corresponda.
- [x] **DP-02 · Inicio.** 18:30 en `America/Guatemala`.

### Confirmaciones y operación

| Decisión | Respuesta que debe quedar acordada | Valida |
| --- | --- | --- |
| DP-03 · Lista y pases | Identificar al custodio, el canal privado y la versión aprobada de la lista. Confirmar que incluye el nombre de presentación y la cantidad de pases por grupo, y conciliar los totales al recibirla. | Mario con los novios y el custodio designado. |
| DP-04 · WhatsApp | Número autorizado por canal privado. Pendiente comprobar destino y acceso antes de publicación. | Dorita España recibirá las confirmaciones. Mario Palma registrará las respuestas y enviará el listado de confirmados a los novios. |
| DP-06 · Niños y pases | Cada niño ocupa un pase. | Aprobado por Mario el 14/12/2026. |
| DP-07 · Hora de corte | 06/01/2027 a las 00:00 de Guatemala, instante excluido. | Aprobado por Mario el 14/12/2026. |
| DP-08 · Cambios y conflictos | Edición web hasta el cierre. El operador verifica discrepancias con el grupo y requiere confirmación explícita antes del cierre para sustituir una respuesta. | Aprobado por Mario Palma el 14/12/2026. |
| DP-09 · Operación protegida | Un perfil de administración para invitados, respuestas, historial y exportación. | Mario Palma aprobó el [ADR-004](adr/004-administrador-unico.md) el 14/12/2026. |
| DP-12 · Vigencia | Aprobar cuándo expiran los enlaces, qué queda visible tras el cierre y hasta cuándo se ofrece acceso después de la boda. Confirmar también responsables de retención y retiro de datos. | Mario con los novios y el custodio designado. |

### Contenido y calendario

| Decisión | Respuesta que debe quedar acordada | Valida |
| --- | --- | --- |
| DP-05 · Música | Iniciar la canción al abrir el sobre. Control flotante inferior derecho para pausar y reanudar. | Mario Palma, 16/12/2026. |
| DP-10 · Textos | Mantener la portada actual sin frase adicional. Regalos y despedida tienen versión aprobada. | Mario Palma confirmó la aprobación de ambos novios el 15/12/2026. |
| DP-11 · Calendario y contador | Inicio y lugar confirmados. ICS y contador habilitados. Google Calendar espera hora final. | Mario Palma. |

## Textos editoriales

El 13 de diciembre de 2026 Mario Palma aprobó los textos de lluvia de sobres y despedida que siguen.

### Bienvenida

La portada muestra «Nuestra boda» y los nombres. La dedicatoria muestra solo el nombre del destinatario. La fecha se conserva en «El gran día» y los pases en «Tu asistencia».

> Agradecemos confirmar tu asistencia antes del 05 de enero 2027

### Lluvia de sobres

> Nos sentimos bendecidos de tener familiares y amigos como tú. Agradeceremos tu detalle en un sobre.

### Despedida

> Gracias por celebrar con nosotros. Nos alegrará verlos el 16 de enero.
>
> Con cariño, Mario y Dorita.

## Condiciones de publicación

| Función | Cuándo queda bloqueada y cómo se habilita |
| --- | --- |
| Detalles del evento y Maps | La celebración, las 18:30 y el enlace de Maps para la celebración están confirmados en DP-01 y DP-02. |
| Calendario con hora | Mientras falte el inicio real o la ubicación aplicable. El archivo ICS y el enlace de Google Calendar deben coincidir con los datos aprobados. La hora final se incluye únicamente si fue confirmada. Un evento de día completo requiere aprobación específica y usa únicamente datos validados. DP-01, DP-02 y DP-11. |
| Cuenta regresiva | Mientras falte el instante real de inicio en Guatemala. Una entrada de calendario de día completo no resuelve el inicio del contador. DP-02 y DP-11. |
| RSVP web para invitados | Faltan la lista y los pases validados, la vigencia de los enlaces y la autorización de publicación. DP-03 y DP-12. |
| RSVP por WhatsApp | Requiere las reglas RSVP aplicables, el número autorizado, el operador designado y el mecanismo protegido para registrar y conciliar respuestas. Abrir el chat no registra la asistencia. DP-04, DP-08 y DP-09. |
| Música y textos | Pista autorizada según DP-05. Revisar el borrador actualizado con los novios. |

## Marcadores exclusivos de desarrollo

Para las subfases posteriores autorizadas se pueden usar rótulos visibles como «Lugar de demostración» y «Grupo de prueba», pases ficticios y horarios sintéticos identificados en los fixtures. Los enlaces reales de Maps o WhatsApp permanecen sin configurar hasta validar sus destinos. Los borradores y marcadores se retiran de la versión pública al sustituirlos por contenido aprobado.
