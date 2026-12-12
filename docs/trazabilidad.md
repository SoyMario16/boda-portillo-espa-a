# Trazabilidad de requisitos y pruebas

La columna de subfases conserva los responsables y apoyos del catálogo del plan. La fase 7 valida la regresión de todos los RF y la fase 8 comprueba entrega, operación y cierre. Cada fila tiene evidencia funcional **pendiente**. Las pruebas de arranque de 1.1 y la revisión documental de 1.2 verifican la base técnica y la cobertura del catálogo, respectivamente.

La base de 1.3 aporta evidencia transversal de arquitectura y calidad para RF-05, RF-07 y RF-18. La prueba HTTP de salud se limita a la disponibilidad de la aplicación y no cambia el estado funcional de esos requisitos. [Arquitectura y límites](arquitectura.md)

La [ficha de 2.1](contenido.md) registra el contenido confirmado, el borrador editorial y las condiciones de publicación. Las aprobaciones de los novios y las pruebas funcionales se registrarán cuando exista evidencia. Las subfases de la matriz se mantienen según el plan v1.0.

La [dirección visual de 2.2](diseno-uiux.md) aporta evidencia de diseño para RF-03–04, RF-05, RF-07 y RF-12–14 en Figma y en el boceto local. Los datos sintéticos y las etiquetas de demostración se conservan para revisión. La implementación productiva y sus pruebas siguen en las subfases ya asignadas.

La subfase 2.3 aporta a RF-03–04 los [tokens, recursos originales y catálogo local](recursos-visuales.md). Las verificaciones de la base técnica dejan pendiente la aceptación visual de las vistas de invitación en sus respectivas subfases.

| RF | Subfases dueñas o de apoyo | Verificación prevista | Evidencia esperada |
| --- | --- | --- | --- |
| RF-01 | 2.1, 4.1 | Revisar la ficha y comprobar que la portada muestra los dos nombres con la grafía aprobada. | Ficha editorial y resultado E2E de portada. |
| RF-02 | 2.1, 4.2 | Comprobar la fecha de la boda en la copia aprobada, la invitación y el calendario disponible. | Ficha editorial y aserciones de fecha. |
| RF-03 | 2.2–2.3, 4.1–4.3 | Revisar prototipo, paleta y recursos. Verificar contraste, foco, movimiento reducido y composición móvil. | Prototipo aprobado, especificación, capturas y reporte de accesibilidad. |
| RF-04 | 2.2–2.3, 4.1–4.3 | Revisar prototipo, inventario de recursos e invitación para confirmar ausencia de fotos y galería. | Inventario de recursos y checklist visual. |
| RF-05 | 3.1–3.3, 5.1–5.2, 6.2 | Abrir dos enlaces ficticios y verificar aislamiento, cupos, vigencia, reemisión y privacidad de la respuesta. | Resultados de integración y E2E con fixtures sintéticos, incluidos encabezados y datos visibles. |
| RF-06 | 2.1, 6.2, 8.2 | Validar a quién corresponde la lista, importación con archivo sintético y conciliación de la lista real en el paso autorizado. | Resultado de importación sintética y acta de conciliación con totales agregados. |
| RF-07 | 5.1–5.3, 6.3 | Confirmar y declinar por web. Comprobar que abrir WhatsApp conserva el estado y que el registro manual converge con el RSVP vigente. | Resultados de integración y E2E de ambos canales, con cupos, concurrencia e historial. |
| RF-08 | 2.1, 5.1–5.2, 8.3 | Probar antes, exactamente en y después del límite aprobado, con reloj controlado y zona de Guatemala. | Decisión de corte, resultados de integración y constancia de cierre operativo. |
| RF-09 | 2.1, 5.1, 6.2 | Verificar la regla aprobada de cómputo de niños y el límite de pases en importación y RSVP. | Decisión, resultados de pruebas de reglas y fixtures sin datos de menores. |
| RF-10 | 2.1, 4.2 | Validar ambos lugares y abrir los destinos Maps aprobados en los detalles de evento. | Ficha aprobada y evidencia de comprobación de enlaces. |
| RF-11 | 2.1, 4.2 | Revisar el significado de las 18:00 y la coincidencia de cada hora mostrada con la ficha aprobada. | Ficha horaria y resultado de revisión de detalles. |
| RF-12 | 2.1, 4.2 | Corroborar que el texto de lluvia de sobres coincide con la versión aprobada. | Aprobación editorial y captura o aserción E2E. |
| RF-13 | 2.1, 4.3 | Verificar pista autorizada, inicio tras interacción, pausa y continuidad de la página si falla el audio. | Constancia de autorización y evidencia manual o E2E del reproductor. |
| RF-14 | 4.2 | Comprobar cuenta regresiva y estado final con reloj controlado, ICS y Google Calendar coherentes con los datos aprobados. | Resultados de fecha, zona horaria, formato ICS y navegación externa. |
| RF-15 | 2.1, 4.2 | Revisar ausencia de historia y correspondencia de los textos presentes con las aprobaciones editoriales. | Ficha editorial y checklist de contenido. |
| RF-16 | 2.1, 4.2 | Verificar la ausencia de código de vestimenta y de instrucciones de colores reservados. | Checklist de contenido de la invitación. |
| RF-17 | 2.1, 4.2 | Revisar que el contenido omite los nombres de los padres según el alcance vigente. | Checklist de contenido de la invitación. |
| RF-18 | 6.1–6.3 | Verificar autorización por evento, importación, emisión y reemisión, conciliación, conteos e informe sin credenciales. | Alcance comercial aprobado y resultados de autorización y operación con fixtures sintéticos. |

Al ejecutar una verificación, anota en el [registro por subfase](registro-subfases.md) el RF, versión probada, prueba, resultado y referencia a la evidencia. Conserva los casos fallidos y no ejecutados con su motivo. Usa el [registro de decisiones](decisiones-pendientes.md) para los datos y reglas sujetos a confirmación.
