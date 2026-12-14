# Sobre interactivo y portada

La subfase 4.1 incorpora el sobre y la portada en la ruta privada. El sobre usa los pliegues de la papelería aprobada, el sello M&D y los colores del sistema visual. La portada presenta los nombres y la fecha de la ficha editorial y toma el nombre del grupo y sus pases del resultado SSR. [Diseño aprobado](diseno-uiux.md) · [Ficha editorial](contenido.md)

## Apertura

La portada ya existe en el HTML privado. La isla React importa GSAP al pulsar el botón o el lacre. La secuencia de 3,07 s libera el sello y desplaza el lazo, gira la solapa, extrae la portada real de entre el forro y los pliegues y revela los nombres. El módulo tiene un límite de espera de 1,3 s y la animación de 3,8 s. «Omitir apertura» enlaza al encabezado incluso sin JavaScript. Con movimiento reducido, al omitir o si falla la importación, la portada queda disponible directamente. El foco pasa al encabezado. Ver [comparación y capturas](../artifacts/visual-review/phase-4/final-report.md).

La isla recibe referencias a los controles y al encabezado, mientras que los datos de la familia permanecen en el HTML privado. La política de contenido permite el módulo externo del mismo origen y mantiene el bloqueo de scripts en línea. Abrir u omitir son acciones de presentación sin escrituras de RSVP.

## Verificación

Ejecuta la [prueba de la ruta privada con Supabase local](ruta-privada.md#verificación-local). La suite recorre dos familias ficticias en el artefacto de Netlify, incluidos el singular y el plural, un nombre largo y los anchos de 320, 390 y 430 px. Prueba apertura por teclado, omisión, movimiento reducido, navegación sin JavaScript y fallo de carga de la animación. La prueba de privacidad revisa encabezados, metadatos, salida de la función y recursos públicos.
