# Catálogo de requerimientos

Los estados proceden del [stack v1.0, § 2](Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md#2-requisitos-derivados-de-la-entrevista) y del catálogo del [plan v1.0](Plan_Implementacion_Boda_Mario_Dorita_v1.0.md#catálogo-funcional-y-trazabilidad). Un requisito confirmado puede tener datos o reglas pendientes. Cada identificador DP remite al [registro de decisiones](decisiones-pendientes.md).

La [ficha de contenido de 2.1](contenido.md) reúne las preguntas para resolver los pendientes y las condiciones de publicación de cada función.

| ID | Requisito | Estado | Condición o límite |
| --- | --- | --- | --- |
| RF-01 | Mostrar los nombres Mario Portillo y Dorita España. | Confirmado | Usar la grafía original. |
| RF-02 | Mostrar la fecha de la boda, 16/01/2027. | Confirmado | Fecha del evento en la zona de Guatemala. |
| RF-03 | Aplicar Champagne Luxury y un estilo elegante, clásico y moderno. | Confirmado | El prototipo, monograma y ornamentos requieren revisión. DP-13. |
| RF-04 | Prescindir de fotografías y galería. | Exclusión confirmada | La aclaración posterior abarca fotografías de los novios y de parejas de stock. |
| RF-05 | Enlace único por invitado o grupo con nombre y pases asignados. | Confirmado | Vigencia y política posterior al evento pendientes. DP-12. |
| RF-06 | Usar la lista de invitados y pases. | Disponibilidad declarada, archivo pendiente | La entrevista declara que existe una lista. Falta recibirla, validar cupos y acordar custodia. DP-03. |
| RF-07 | Recibir RSVP por formulario y por WhatsApp. | Confirmado, operación pendiente | Una sola respuesta vigente. Abrir WhatsApp no registra un RSVP. Falta validar número, operador, cambios y conflictos. DP-04 y DP-08. |
| RF-08 | Cerrar el RSVP el 05/01/2027. | Fecha confirmada, hora pendiente | El corte se aplica en el servidor. La hora exacta y las excepciones requieren aprobación. DP-07 y DP-08. |
| RF-09 | Permitir la asistencia de niños. | Confirmado, cómputo pendiente | La forma en que los niños consumen pases sigue abierta. DP-06. |
| RF-10 | Publicar la ubicación aprobada de ceremonia y recepción. | Contradicción pendiente | Se indicó Salón Los Abuelos para ambas y se respondió que se celebran en lugares distintos. DP-01. |
| RF-11 | Mostrar los horarios aprobados. | Pendiente | Las 18:00 son un dato de entrevista cuya actividad se desconoce. DP-02. |
| RF-12 | Informar sobre la lluvia de sobres. | Confirmado, texto pendiente | El borrador de 2.1 requiere aprobación editorial. DP-10. |
| RF-13 | Ofrecer música de fondo con control del usuario. | Confirmado, pista y derechos pendientes | Falta pista autorizada, archivo y permiso de uso. DP-05. |
| RF-14 | Ofrecer cuenta regresiva y guardado de la fecha. | Confirmado, configuración pendiente | El calendario con hora usa el lugar y el inicio aprobados. El contador necesita un instante de inicio real. El calendario de día completo es una alternativa sujeta a aprobación. DP-01, DP-02 y DP-11. |
| RF-15 | Omitir la historia. La entrevista no aportó una frase especial. | Exclusión confirmada | Bienvenida y agradecimiento pueden incorporarse con texto aprobado. DP-10. |
| RF-16 | Omitir vestimenta y colores reservados a invitados. | Exclusión confirmada | Champagne Luxury es la paleta de la interfaz. |
| RF-17 | Omitir nombres de padres. | Exclusión vigente | La entrevista no aportó nombres. Cualquier inclusión requiere aprobación de cambio de alcance. |
| RF-18 | Gestionar invitados, pases y RSVP por un mecanismo privado. | Panel mínimo aprobado, sin panel completo | Acceso por evento según [DP-09](adr/003-acceso-administrativo.md). La operación de WhatsApp sigue DP-04 y DP-08. |
