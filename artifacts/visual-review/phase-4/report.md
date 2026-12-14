# Fase 4 · Revisión de dirección artística

**Primera iteración, pendiente de decisión de Mario Palma.** 13 de diciembre de 2026. Rama local `refactor/fase-4-premium-ui-ux-redesign` desde `develop` en `234b7dd`. Se conserva el historial de las integraciones 4.1–4.3. La aceptación visual queda reabierta.

[Comparador local](concepts/index.html) · [Auditoría y rúbrica](../../../docs/design/auditoria-visual-fase-4.md) · [Referencias y análisis](../../../docs/design/benchmark-visual-fase-4.md)

## La decisión

Recomiendo **A · Fine Art Champagne**. Deja que el invitado descubra primero el sello, luego a la pareja y después su propio nombre. El mismo dibujo de la orquídea se puede reconocer a tres escalas, desde el grabado del sobre hasta la rama que aparece junto al horario. En la portada se leen los nombres completos, con peso equivalente, y el ampersand tiene su propia línea. Es la opción que mejor aprovecha las referencias de papel grabado y marcos florales sin depender de fotografías.

![Portadas de las tres direcciones](concepts/portadas.jpg)

### Cómo comparar

Abre el archivo local del comparador en un navegador con las dependencias del proyecto instaladas, o consulta las láminas directamente. Selecciona un capítulo y pulsa la composición para ampliarla. En pantalla ancha se muestra la adaptación horizontal. Escape vuelve a la comparación. Los controles impresos son bocetos. Las cantidades, familia y reloj son muestras sintéticas. Los mensajes se someten a revisión en DP-10.

[Materiales](concepts/materiales.png) · [Esquemas de los ocho capítulos](concepts/esquemas.jpg) · [Sobres](concepts/sobres.jpg) · [Portadas](concepts/portadas.jpg) · [Pases](concepts/pases.jpg) · [Fecha, contador y ubicación](concepts/celebracion.jpg) · [Regalos y despedida](concepts/cierre.jpg)

| Dimensión | A · Fine Art Champagne | B · Timeless Romance | C · Modern Luxury Editorial |
| --- | --- | --- | --- |
| Escritorio | [Sobre](concepts/large00.jpg) · [Portada](concepts/large10.jpg) | [Sobre](concepts/large01.jpg) · [Portada](concepts/large11.jpg) | [Sobre](concepts/large02.jpg) · [Portada](concepts/large12.jpg) |
| Composición | Grabado en dos extremos, centro marfil libre y cifra sobre tinta. | Eje simétrico, encaje en relieve y remate en arco. | Entrada oscura, horizonte de oro y portada asimétrica. |
| Afinidad | Reúne el papel, las flores y el clasicismo de las muestras 2, 3 y 8. | Recupera el relieve y la cinta de 1 y 7 con una lectura más ceremonial. | Interpreta los grabados de 4 y 6 con un carácter nocturno. Se aleja más del marfil dominante. |
| Identidad | M y D comparten trazos. Una rama acompaña los cambios de escala. | Iniciales trazadas a mano y firma en Bodoni cursiva. La riqueza reside en la textura. | Iniciales geométricas de eje común. El paisaje es una metáfora visual, no una vista documental del recinto. |
| Móvil | Nombre y apellido unidos. El centro se puede ampliar recortando solo flores. | Apellidos en líneas pequeñas deliberadas. Las filigranas exigen conservar márgenes amplios. | Primeros nombres a la izquierda, ampersand a la derecha. Comprobar legibilidad de apellidos y zoom. |
| Apertura prevista | Al soltar el lacre emerge el borde de la carta. Las diagonales de la orquídea conducen a la dedicatoria. | Se afloja la cinta, abre la solapa y se despliega la orla en torno a la firma. | La solapa abre el arco, un reflejo revela las iniciales y el horizonte acompaña la transición. |
| Viabilidad y peso estimado | Intermedio. Separar contornos principales en SVG, con trama estática y textura pequeña reutilizable. | Mayor complejidad. El relieve y la cinta requieren capas con luz coherente. Evitar filtros a pantalla completa. | Geometría sencilla. Vigilar el número de líneas del paisaje, usar un contorno animado y el resto estático. |
| Accesibilidad | Texto de tinta sobre marfil, con oro decorativo. Mantener el marco de foco en la zona libre. | Revisar la cursiva en cuerpos pequeños y reservar una superficie uniforme para los datos. | Texto marfil sobre tinta, controlar contraste en transiciones e indicadores de foco claros. |

Estas estimaciones de implementación no son métricas del producto. Las tres propuestas utilizan las familias tipográficas existentes. Los fondos de exploración generados con la herramienta integrada son estudios de luz y material. La geometría de las iniciales en los lacres es orientativa y deberá coincidir con el SVG de la dirección elegida antes de implementarse. [Origen de los recursos y prompts](concepts/procedencia.md).

## Recorrido a validar tras la elección

1. **Sobre.** Abrir o saltar con toque o teclado. Mantener una duración de 1–1,5 s y una salida inmediata al reducir movimiento.
2. **Novios.** Conservar visible el monograma al llegar. Introducir el mensaje una vez aprobado.
3. **Invitado.** Tarjeta extraída del mismo pliego. Usar únicamente el nombre y los pases del DTO privado, con singular y plural.
4. **Día.** Una sola línea de cifras y separadores. «Guardar la fecha» conserva el ICS.
5. **Celebración.** Balneario Atulapa, sábado 16 de enero de 2027, 6:00 p. m. en Guatemala, con acceso al mapa. La aclaración de Mario en 4.2 sustituyó Salón Los Abuelos. No hay ceremonia religiosa.
6. **Regalo.** Un sobre lineal, abierto esta vez, y el texto autorizado.
7. **Confirmación.** Solo una reserva en los esquemas. La fase 5 permanece fuera del encargo.
8. **Despedida.** Cerrar con la firma y la marca que recibió al invitado. Música opcional en desarrollo con tono identificado. DP-05 sigue abierto para la pista definitiva.

## Evidencia anterior al rediseño

Cada carpeta contiene 11 capturas. «Todo» es la página completa abierta. «Portada» registra exactamente dónde aterriza el invitado. «Regalo» proviene solo de la ruta de desarrollo porque el texto de la sección está pendiente. El resto corresponde al enlace privado sintético de 4.3.

| Tamaño | Capturas |
| --- | --- |
| 360 × 800 | [Inicio](before/mobile/360x800/01-inicio.png) · [Sobre](before/mobile/360x800/02-sobre.png) · [Giro](before/mobile/360x800/03-apertura.png) · [Portada](before/mobile/360x800/04-portada.png) · [Familia](before/mobile/360x800/05-invitado.png) · [Evento](before/mobile/360x800/06-evento.png) · [Mapa](before/mobile/360x800/07-ubicacion.png) · [Reloj](before/mobile/360x800/08-cuenta.png) · [Firma](before/mobile/360x800/09-despedida.png) · [Todo](before/mobile/360x800/10-completa.png) · [Regalo](before/mobile/360x800/11-regalos-solo-demo.png) |
| 390 × 844 | [Inicio](before/mobile/390x844/01-inicio.png) · [Sobre](before/mobile/390x844/02-sobre.png) · [Giro](before/mobile/390x844/03-apertura.png) · [Portada](before/mobile/390x844/04-portada.png) · [Familia](before/mobile/390x844/05-invitado.png) · [Evento](before/mobile/390x844/06-evento.png) · [Mapa](before/mobile/390x844/07-ubicacion.png) · [Reloj](before/mobile/390x844/08-cuenta.png) · [Firma](before/mobile/390x844/09-despedida.png) · [Todo](before/mobile/390x844/10-completa.png) · [Regalo](before/mobile/390x844/11-regalos-solo-demo.png) |
| 430 × 932 | [Inicio](before/mobile/430x932/01-inicio.png) · [Sobre](before/mobile/430x932/02-sobre.png) · [Giro](before/mobile/430x932/03-apertura.png) · [Portada](before/mobile/430x932/04-portada.png) · [Familia](before/mobile/430x932/05-invitado.png) · [Evento](before/mobile/430x932/06-evento.png) · [Mapa](before/mobile/430x932/07-ubicacion.png) · [Reloj](before/mobile/430x932/08-cuenta.png) · [Firma](before/mobile/430x932/09-despedida.png) · [Todo](before/mobile/430x932/10-completa.png) · [Regalo](before/mobile/430x932/11-regalos-solo-demo.png) |
| 768 × 1024 | [Inicio](before/tablet/768x1024/01-inicio.png) · [Sobre](before/tablet/768x1024/02-sobre.png) · [Giro](before/tablet/768x1024/03-apertura.png) · [Portada](before/tablet/768x1024/04-portada.png) · [Familia](before/tablet/768x1024/05-invitado.png) · [Evento](before/tablet/768x1024/06-evento.png) · [Mapa](before/tablet/768x1024/07-ubicacion.png) · [Reloj](before/tablet/768x1024/08-cuenta.png) · [Firma](before/tablet/768x1024/09-despedida.png) · [Todo](before/tablet/768x1024/10-completa.png) · [Regalo](before/tablet/768x1024/11-regalos-solo-demo.png) |
| 1440 × 900 | [Inicio](before/desktop/1440x900/01-inicio.png) · [Sobre](before/desktop/1440x900/02-sobre.png) · [Giro](before/desktop/1440x900/03-apertura.png) · [Portada](before/desktop/1440x900/04-portada.png) · [Familia](before/desktop/1440x900/05-invitado.png) · [Evento](before/desktop/1440x900/06-evento.png) · [Mapa](before/desktop/1440x900/07-ubicacion.png) · [Reloj](before/desktop/1440x900/08-cuenta.png) · [Firma](before/desktop/1440x900/09-despedida.png) · [Todo](before/desktop/1440x900/10-completa.png) · [Regalo](before/desktop/1440x900/11-regalos-solo-demo.png) |
| 1920 × 1080 | [Inicio](before/desktop/1920x1080/01-inicio.png) · [Sobre](before/desktop/1920x1080/02-sobre.png) · [Giro](before/desktop/1920x1080/03-apertura.png) · [Portada](before/desktop/1920x1080/04-portada.png) · [Familia](before/desktop/1920x1080/05-invitado.png) · [Evento](before/desktop/1920x1080/06-evento.png) · [Mapa](before/desktop/1920x1080/07-ubicacion.png) · [Reloj](before/desktop/1920x1080/08-cuenta.png) · [Firma](before/desktop/1920x1080/09-despedida.png) · [Todo](before/desktop/1920x1080/10-completa.png) · [Regalo](before/desktop/1920x1080/11-regalos-solo-demo.png) |

[Vídeo móvil](before/mobile/390x844/recorrido.webm) · [Vídeo de escritorio](before/desktop/1440x900/recorrido.webm) · [Tono de desarrollo](before/audio-solo-demo.png) · [Mediciones](before/mediciones.json) · [Seguimiento](before/comprobaciones.json)

## Resultado de la primera iteración

| Criterio | Resultado |
| --- | --- |
| Revisar fuentes, decisiones de diseño, ADR, implementación y pruebas | Cumplido. Las dos fuentes v1.0 conservan sus hashes. Se documentó la discrepancia histórica de ubicación y su resolución. |
| Inspeccionar invitación propia y referencia, reunir fuentes profesionales | Cumplido. Ocho enlaces aportados y referencia principal examinados en navegador. Límites de acceso a otras fuentes en el benchmark. |
| Obtener evidencia previa y clasificar problemas con corrección | Cumplido. 66 capturas de las seis vistas, dos vídeos y una captura adicional del control de audio. Evaluación de Mario de 2,87/10 al 75 %. Estimación ampliada provisional de 3,35/10. |
| Comparar propuestas sin cambiar el producto | Cumplido. Tres direcciones, seis láminas comparativas y ampliaciones. Se corrigió el corte del lacre en escritorio mediante composición horizontal. Se verificó el contenido a 320, 360, 390, 430, 768, 1440 y 1920 px. |
| Selección de dirección artística | Pendiente de Mario. La recomendación es A. |
| Sistema final, recursos optimizados, comportamiento y criterios de producto | Pendientes de aprobación de dirección. La carpeta `after` queda reservada para las seis vistas posteriores y los ciclos de corrección. |

### Comprobaciones y alcance de los cambios

- Git y fuentes mediante `git status --short --branch`, `git branch -avv`, `git log`, `Get-FileHash` y `git diff --check`. Trabajo local sin commit, push, merge ni despliegue.
- Playwright en Chromium sobre SSR y las rutas de demostración. Foco por teclado, omisión, movimiento reducido, controles, cambio de segundos, ICS, enlace interceptado de Maps y axe en dos vistas. El primer muestreo del tono aún no mostraba avance. La repetición por teclado confirmó reproducción y pausa. Se comprobó el comparador con 18 aperturas y cierres en cada ancho de 390 y 1440 px, fuentes locales y restricción de archivos.
- En una copia aislada de la aplicación para preservar las vistas activas, `npm run check` revisó 57 archivos sin diagnósticos, `npm test` pasó 16/16 y `npm run build` generó la función SSR. Las pruebas anteriores de integración y regresión completas no se repitieron en esta entrega de investigación.
- No se midieron Lighthouse, LCP, CLS ni INP de campo. Las metas para la implementación son rendimiento móvil ≥90, LCP ≤2,5 s, CLS ≤0,1 e INP de campo ≤200 ms. Pendientes lector de pantalla, Safari, Android y WhatsApp en dispositivos reales, validación WCAG 2.2 AA, pruebas completas de regresión, dos ciclos visuales del producto implementado y evaluación final de Mario.
- Archivos creados en `docs/design/` y `artifacts/visual-review/phase-4/`. Se añadieron referencias a registro, trazabilidad y decisiones pendientes. Sin cambios en aplicación, dependencias, migraciones, resolución de credenciales, reglas de negocio o arquitectura. Los estudios no se sirven con Astro. No se conservaron capturas de terceras invitaciones en el repositorio.

**Siguiente paso sujeto a elección.** Iteración 2, sistema visual de la dirección aprobada. Esta elección no aprueba los textos, los derechos musicales ni la publicación.
