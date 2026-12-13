# Sobre interactivo y portada

La subfase 4.1 incorpora el sobre y la portada en la ruta privada. El sobre usa los pliegues de la papelería aprobada, el sello M&D y los colores del sistema visual. La portada presenta los nombres y la fecha de la ficha editorial y toma el nombre del grupo y sus pases del resultado SSR. [Diseño aprobado](diseno-uiux.md) · [Ficha editorial](contenido.md)

## Apertura

El documento ya contiene la portada cuando llega al navegador. El enlace «Omitir apertura» apunta directamente a su encabezado y también funciona sin JavaScript. La isla React convierte el sobre en el botón «Abrir invitación» e importa GSAP al pulsarlo. El papel tiene textura y sombras dibujadas en SVG. En 1,31 segundos el sello se desprende, la solapa gira y la tarjeta con el monograma sale antes de revelar la portada. El límite total de 1,5 segundos permite llegar a la portada si la carga o la animación se atascan. Al omitir, ante un fallo de carga o con movimiento reducido, la portada se revela de inmediato. En los recorridos mejorados el foco termina en su encabezado. [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)

La isla recibe referencias a los controles y al encabezado, mientras que los datos de la familia permanecen en el HTML privado. La política de contenido permite el módulo externo del mismo origen y mantiene el bloqueo de scripts en línea. Abrir u omitir son acciones de presentación sin escrituras de RSVP.

## Verificación

Ejecuta la [prueba de la ruta privada con Supabase local](ruta-privada.md#verificación-local). La suite recorre dos familias ficticias en el artefacto de Netlify, incluidos el singular y el plural, un nombre largo y los anchos de 320, 390 y 430 px. Prueba apertura por teclado, omisión, movimiento reducido, navegación sin JavaScript y fallo de carga de la animación. La prueba de privacidad revisa encabezados, metadatos, salida de la función y recursos públicos.
