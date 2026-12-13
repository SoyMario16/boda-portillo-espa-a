# Trazabilidad de requisitos y pruebas

La columna de subfases conserva los responsables y apoyos del catálogo del plan. La fase 7 valida la regresión de todos los RF y la fase 8 comprueba entrega, operación y cierre. Cada fila tiene evidencia funcional **pendiente**. Las pruebas de arranque de 1.1 y la revisión documental de 1.2 verifican la base técnica y la cobertura del catálogo, respectivamente.

La base de 1.3 aporta evidencia transversal de arquitectura y calidad para RF-05, RF-07 y RF-18. La prueba HTTP de salud se limita a la disponibilidad de la aplicación y no cambia el estado funcional de esos requisitos. [Arquitectura y límites](arquitectura.md)

La [ficha de 2.1](contenido.md) registra el contenido confirmado, el borrador editorial y las condiciones de publicación. Las aprobaciones de los novios y las pruebas funcionales se registrarán cuando exista evidencia. Las subfases de la matriz se mantienen según el plan v1.0.

La [dirección visual de 2.2](diseno-uiux.md) aporta evidencia de diseño para RF-03–04, RF-05, RF-07 y RF-12–14 en Figma y en el boceto local. Los datos sintéticos y las etiquetas de demostración se conservan para revisión. La implementación productiva y sus pruebas siguen en las subfases ya asignadas.

La subfase 2.3 aporta a RF-03–04 los [tokens, recursos originales y catálogo local](recursos-visuales.md). Las verificaciones de la base técnica dejan pendiente la aceptación visual de las vistas de invitación en sus respectivas subfases.

| RF | Subfases dueñas o de apoyo | Verificación prevista | Evidencia esperada |
| --- | --- | --- | --- |
| RF-01 | 2.1, 4.1 | Revisar la ficha y comprobar que la portada muestra los dos nombres con la grafía aprobada. | La portada SSR usa los nombres de la ficha editorial. [Sobre y portada](sobre-portada.md). |
| RF-02 | 2.1, 4.1–4.2 | Comprobar la fecha de la boda en la copia aprobada, la invitación y el calendario disponible. | 4.2 comprueba las 18:00 del 16 de enero en Guatemala y el inicio equivalente en UTC del archivo ICS. [Detalles y calendario](evento-calendario.md). |
| RF-03 | 2.2–2.3, 4.1–4.3 | Revisar prototipo, paleta y recursos. Verificar contraste, foco, movimiento reducido y composición móvil. | 4.1 comprueba teclado y foco del sobre. 4.3 comprueba el movimiento editorial y la restauración del título y la filigrana. [Movimiento y audio](movimiento-audio.md). |
| RF-04 | 2.2–2.3, 4.1–4.3 | Revisar prototipo, inventario de recursos e invitación para confirmar ausencia de fotos y galería. | El sobre y la portada usan ilustraciones SVG y los ornamentos del inventario. [Sobre y portada](sobre-portada.md). |
| RF-05 | 3.1–3.3, 4.1, 5.1–5.2, 6.2 | Abrir dos enlaces ficticios y verificar aislamiento, cupos, vigencia, reemisión y privacidad de la respuesta. | 4.1 comprueba la personalización SSR y que abrir el sobre conserva el RSVP. El CDN y los logs alojados se verifican en el Deploy Preview autorizado. [Ruta privada](ruta-privada.md). |
| RF-06 | 2.1, 3.1–3.2, 6.2, 8.2 | Validar a quién corresponde la lista, importación con archivo sintético y conciliación de la lista real en el paso autorizado. | 3.2 emite un enlace por registro de grupo y preserva el grupo al reemitir. La importación y la conciliación se verifican en sus subfases. [Servicio de invitaciones](servicio-invitaciones.md). |
| RF-07 | 3.1, 5.1–5.3, 6.3 | Confirmar y declinar por web. Comprobar que abrir WhatsApp conserva el estado y que el registro manual converge con el RSVP vigente. | 3.1 comprueba la unicidad de la respuesta vigente, combinaciones de estado y conteo y permisos de historial. Las pruebas de ambos canales se completan en sus subfases. [Pruebas SQL](supabase-local.md#verificación). |
| RF-08 | 2.1, 3.1, 3.3, 5.1–5.2, 8.3 | Probar antes, exactamente en y después del límite aprobado, con reloj controlado y zona de Guatemala. | 3.3 verifica la visualización informativa de una invitación ficticia después del cierre de RSVP. La regla de escritura se verifica en 5.1–5.2 y la fecha y hora definitivas requieren aprobación. [Ruta privada](ruta-privada.md). |
| RF-09 | 2.1, 3.1, 5.1, 6.2 | Verificar la regla aprobada de cómputo de niños y el límite de pases en importación y RSVP. | 3.1 comprueba pases positivos y el máximo transaccional. El criterio de cómputo de niños sigue pendiente de decisión. [Pruebas SQL](supabase-local.md#verificación). |
| RF-10 | 2.1, 4.2 | Verificar la ubicación de la única celebración y su destino de Google Maps. | El enlace compartido redirige a la ficha de Balneario Atulapa. [Detalles y calendario](evento-calendario.md). |
| RF-11 | 2.1, 4.2 | Verificar la hora de la única celebración. | Inicio confirmado por Mario y verificado en la ruta SSR. [Detalles y calendario](evento-calendario.md). |
| RF-12 | 2.1, 4.2 | Corroborar que el texto de lluvia de sobres coincide con la versión aprobada. | Componente verificado con texto ficticio. El texto definitivo sigue sujeto a DP-10. [Detalles y calendario](evento-calendario.md). |
| RF-13 | 2.1, 4.3 | Verificar pista autorizada, inicio tras interacción, pausa y continuidad de la página si falla el audio. | Inicio, pausa y errores probados con tono ficticio. La pista definitiva y sus derechos de uso siguen pendientes en DP-05. [Movimiento y audio](movimiento-audio.md). |
| RF-14 | 4.2 | Comprobar cuenta regresiva y estado final con reloj controlado, ICS y Google Calendar coherentes con los datos aprobados. | Contador y descarga ICS habilitados con el inicio real. Google Calendar se comprobó con datos ficticios y se habilita al confirmar la hora final. [Detalles y calendario](evento-calendario.md). |
| RF-15 | 2.1, 4.2 | Revisar ausencia de historia y correspondencia de los textos presentes con las aprobaciones editoriales. | Ficha editorial y checklist de contenido. |
| RF-16 | 2.1, 4.2 | Verificar la ausencia de código de vestimenta y de instrucciones de colores reservados. | Checklist de contenido de la invitación. |
| RF-17 | 2.1, 4.2 | Revisar que el contenido omite los nombres de los padres según el alcance vigente. | Checklist de contenido de la invitación. |
| RF-18 | 3.1, 6.1–6.3 | Verificar autorización por evento, importación, emisión y reemisión, conciliación, conteos e informe sin credenciales. | 3.1 comprueba membresía por evento, aislamiento e historial de acceso restringido. El alcance y la operación del panel se validan en la fase 6. [Pruebas SQL](supabase-local.md#verificación). |

Al ejecutar una verificación, anota en el [registro por subfase](registro-subfases.md) el RF, versión probada, prueba, resultado y referencia a la evidencia. Conserva los casos fallidos y no ejecutados con su motivo. Usa el [registro de decisiones](decisiones-pendientes.md) para los datos y reglas sujetos a confirmación.
