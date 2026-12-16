# Catálogo de requerimientos

Los estados proceden del [stack v1.0, § 2](Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md#2-requisitos-derivados-de-la-entrevista) y del catálogo del [plan v1.0](Plan_Implementacion_Boda_Mario_Dorita_v1.0.md#catálogo-funcional-y-trazabilidad). Un requisito confirmado puede tener datos o reglas pendientes. Cada identificador DP remite al [registro de decisiones](decisiones-pendientes.md).

La [ficha de contenido de 2.1](contenido.md) reúne las preguntas para resolver los pendientes y las condiciones de publicación de cada función.

| ID | Requisito | Estado | Condición o límite |
| --- | --- | --- | --- |
| RF-01 | Mostrar los nombres Mario Portillo y Dorita España. | Confirmado | Usar la grafía original. |
| RF-02 | Mostrar la fecha de la boda, 16/01/2027. | Confirmado | Fecha del evento en la zona de Guatemala. |
| RF-03 | Aplicar Champagne Luxury y un estilo elegante, clásico y moderno. | Diseño aprobado por Mario Palma | Timeless Romance, monograma y ornamentos según DP-13. |
| RF-04 | Prescindir de fotografías y galería. | Exclusión confirmada | La aclaración posterior abarca fotografías de los novios y de parejas de stock. |
| RF-05 | Enlace único por invitado o grupo con nombre y pases asignados. | Confirmado | Vigencia y política posterior al evento pendientes. DP-12. |
| RF-06 | Usar la lista de invitados y pases. | Datos recibidos por Mario Palma | CSV local verificado contra el Excel. Cupos y totales confirmados el 15/12/2026. Pendiente acordar la custodia del respaldo. [DP-03](entrega.md). |
| RF-07 | Recibir RSVP por formulario y por WhatsApp. | Operación verificada en local | Una sola respuesta vigente. Abrir WhatsApp no registra un RSVP. Validación real de destino y acceso pendiente. DP-04 y DP-08. |
| RF-08 | Cerrar el RSVP el 05/01/2027. | Corte confirmado | Se acepta el día completo en Guatemala. El 6 de enero a las 00:00 se cierra sin excepciones autorizadas. DP-07 y DP-08. |
| RF-09 | Permitir la asistencia de niños. | Confirmado | Cada niño ocupa un pase, igual que un adulto. DP-06. |
| RF-10 | Mostrar el lugar de la única celebración. | Confirmado | Balneario Atulapa, Aldea Atulapa, Esquipulas, Chiquimula. Sin ceremonia religiosa. DP-01. |
| RF-11 | Mostrar los horarios aprobados. | Inicio confirmado | 16 de enero de 2027 a las 18:30, hora de Guatemala. Sin hora final confirmada. DP-02. |
| RF-12 | Informar sobre la lluvia de sobres. | Texto aprobado | [Versión aprobada](contenido.md#lluvia-de-sobres) por Mario Palma. DP-10. |
| RF-13 | Ofrecer música de fondo con control del usuario. | Pista autorizada | Abrir el sobre inicia el audio. Botón flotante de pausa y reanudación. DP-05. |
| RF-14 | Ofrecer cuenta regresiva y guardado de la fecha. | Contador e ICS habilitados | Se usa el mismo inicio confirmado. Google Calendar pendiente de hora final. DP-01, DP-02 y DP-11. |
| RF-15 | Omitir la historia. La entrevista no aportó una frase especial. | Exclusión confirmada | Bienvenida y agradecimiento pueden incorporarse con texto aprobado. DP-10. |
| RF-16 | Omitir vestimenta y colores reservados a invitados. | Exclusión confirmada | Champagne Luxury es la paleta de la interfaz. |
| RF-17 | Omitir nombres de padres. | Exclusión vigente | La entrevista no aportó nombres. Cualquier inclusión requiere aprobación de cambio de alcance. |
| RF-18 | Gestionar invitados, pases y RSVP por un mecanismo privado. | Panel mínimo aprobado, sin panel completo | Acceso por evento según [DP-09](adr/004-administrador-unico.md). La operación de WhatsApp sigue DP-04 y DP-08. |
