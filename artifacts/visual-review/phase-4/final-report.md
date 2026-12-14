# Mario y Dorita · Timeless Romance

**Fase 4 · Entregada el 13 de diciembre de 2026 y aprobada por Mario Palma el 14 de diciembre de 2026**

La [invitación privada](../../../src/pages/i/%5Btoken%5D.astro) sirve la dirección B sobre el resultado SSR de la fase 3. La revisión utiliza un grupo sintético llamado Familia del Valle con cuatro pases. La URL completa está en el mensaje de entrega y caduca 24 horas después de generar el evento de prueba. Este informe omite la credencial de acceso. La vista local requiere que sigan activos el servidor de revisión y Supabase local.

Rama `refactor/fase-4-premium-ui-ux-redesign`, base `develop` en `234b7dd`. Mario aprobó las tres subfases y autorizó subir la rama e integrarla en `develop`. Sin migraciones ni cambios de dependencias.

## Revisión visual

La primera columna de cada comparación muestra el [estudio aprobado](concepts/index.html). Las siguientes muestran la aplicación. Se conservan también [el punto de partida](before/) y la [auditoría](../../../docs/design/auditoria-visual-fase-4.md).

[Comparar sobre](timeless-romance/comparisons/01-sobre.jpg) · [Comparar portada](timeless-romance/comparisons/03-portada.jpg) · [Comparar capítulos en móvil](timeless-romance/comparisons/movil.jpg)

![Sobre de referencia a la izquierda e implementación a la derecha](timeless-romance/comparisons/01-sobre.jpg)

| Subfase | Resultado y diferencias respecto al estudio |
| --- | --- |
| 4.1 | Se reconstruyeron por separado el lacre, el satén y el relieve de los pliegues. El monograma caligráfico conserva una sola geometría, con luz y sombra en el sello y tinta bronce sobre papel. El sobre es más alto en teléfono. Los apellidos pasan a versales y cada nombre ocupa una línea en escritorio. La tarjeta arqueada incorpora navegación y crece con el nombre. |
| 4.2 | La fecha sigue la composición clara. Un grabado floral enmarca las argollas y el sobre de regalo incorpora filigranas, cinta y sello. En escritorio hay dos páginas enfrentadas por fila. En móvil se leen en sucesión. Se agregaron botones para avanzar, pausar el contador y guardar el calendario. |
| 4.3 | El sello se libera y el lazo baja. La solapa gira en 3D, la portada HTML sale de entre el forro y el frente y crece hasta su posición de lectura. La secuencia GSAP dura 3,07 s. Los clics observados tardaron entre 3,30 y 3,40 s en entregar el foco, incluida la carga y la detección de Playwright. ScrollTrigger, SplitText y DrawSVG animan los pases, el título, los grabados y la firma. La navegación sigue siendo nativa. |

**Recorridos grabados** · [Teléfono](timeless-romance/animations/390x844.webm) · [Escritorio](timeless-romance/animations/1440x900.webm)

Cada carpeta contiene sobre, cinco momentos de la apertura, portada, dedicatoria, fecha, celebración, ubicación, regalos, despedida y página completa tras abrir. Las imágenes y grabaciones son evidencias privadas de desarrollo.

| Tamaño CSS | Carpeta | Página completa |
| --- | --- | --- |
| 320 × 568 | [Capturas](timeless-romance/mobile/320x568/) | [Ver](timeless-romance/mobile/320x568/09-completa.jpg) |
| 360 × 800 | [Capturas](timeless-romance/mobile/360x800/) | [Ver](timeless-romance/mobile/360x800/09-completa.jpg) |
| 390 × 844 | [Capturas](timeless-romance/mobile/390x844/) | [Ver](timeless-romance/mobile/390x844/09-completa.jpg) |
| 430 × 932 | [Capturas](timeless-romance/mobile/430x932/) | [Ver](timeless-romance/mobile/430x932/09-completa.jpg) |
| 768 × 1024 | [Capturas](timeless-romance/tablet/768x1024/) | [Ver](timeless-romance/tablet/768x1024/09-completa.jpg) |
| 1440 × 900 | [Capturas](timeless-romance/desktop/1440x900/) | [Ver](timeless-romance/desktop/1440x900/09-completa.jpg) |
| 1920 × 1080 | [Capturas](timeless-romance/desktop/1920x1080/) | [Ver](timeless-romance/desktop/1920x1080/09-completa.jpg) |

## Tres ciclos de revisión

1. **Fidelidad.** Al comparar con B se identificaron el [subrayado al recibir foco](timeless-romance/comparisons/ciclo-1-foco.jpg) y una [extracción fuera del encuadre](timeless-romance/comparisons/ciclo-1-extraccion.jpg). Se corrigieron ambos, se redujo la perspectiva de la solapa, se restituyó el fondo desenfocado con satén en escritorio y se ajustó la composición para cupos amplios.
2. **Navegación y lectura.** Se detectó un píxel sobrante del contador anterior a 320 px. Las columnas de la nueva versión tienen ancho estable y permiten pausar y reanudar. Tras [revisar el recorrido](timeless-romance/comparisons/ciclo-2-navegacion.jpg) se suavizó la unión lateral del papel, se separó el horario de la fecha en las pruebas y se verificaron teclado, omisión y recuperación.
3. **Detalle y rendimiento.** La [alineación del arco en tableta](timeless-romance/comparisons/ciclo-3-arco.jpg) motivó cambiar el destino de las flechas a las secciones completas. Se verificaron de nuevo los siete tamaños. La precarga condicional, las variantes de satén y lacre y la compresión del relieve redujeron la transferencia. Se inspeccionaron los relieves después de la conversión.

## Arte y componentes

[Procedencia de los materiales](timeless-romance/procedencia.md) · [Dimensiones y bytes](timeless-romance/performance/recursos.json)

| Fuente | Original | Derivados de escritorio | Derivados móviles |
| --- | ---: | ---: | ---: |
| Papel del concepto B | 2.138.719 B | Relieve 59.028 B y fibra 270 B | Compartidos |
| Papel con pliegues reconstruido | 3.274.340 B | 326.426 B | 63.870 B |
| Hoja transparente con accesorios | 2.425.321 B | Satén 144.014 B y lacre 64.932 B | Satén 45.610 B y lacre 23.978 B |

La aplicación utiliza WebP, grabados SVG y las fuentes locales Bodoni Moda y Jost en WOFF2. El monograma usa `currentColor` y variables de tamaño y color. La luz dorada se aplica sobre el lacre oscuro. Los recursos secundarios de movimiento se importan al acercarse a la sección y el audio solo se solicita tras el gesto del invitado. Se mantienen las variables de paleta, el tratamiento del arco, los botones, las rúbricas y la tipografía para la futura confirmación.

### Inventario de cambios

| Área | Archivos |
| --- | --- |
| Nuevos | `src/styles/romance.css`, `src/components/ui/{Monogram,Engraving}.astro` y ocho WebP en `public/illustrations/romance/` |
| Entrada y datos | `src/pages/i/[token].astro`, `src/layouts/InvitationLayout.astro`, `src/config/event-details.ts`, `src/utils/event-time.ts` |
| Secciones en `src/components/sections/` | `Envelope/{Envelope.astro,EnvelopeControls.tsx}`, `Hero/{Hero,WeddingTitle}.astro`, `EventDetails/{EventDetails,Venue}.astro`, `Gifts/Gifts.astro`, `Finale/Finale.astro` |
| Interacción | `src/animations/{envelope,editorial}.ts` y `src/components/interactive/{AudioControl.ts,Countdown.ts,EditorialMotion.astro,Music.astro}` |
| Pruebas | `tests/unit/event-details.test.ts`, `tests/e2e/{editorial-motion,event-details}.spec.ts`, `tests/preview/invitation-ssr.spec.ts` |
| Registro | `docs/{contenido,decisiones-pendientes,evento-calendario,movimiento-audio,registro-subfases,sobre-portada,trazabilidad}.md`, este informe y `timeless-romance/`. Se preservan el estudio y la evaluación anteriores. |

## Verificación y aceptación

[Regresión](timeless-romance/performance/regresion.txt) · [Recorrido por resolución](timeless-romance/performance/recorrido-320.json) · [Teclado y árbol accesible](timeless-romance/performance/accesibilidad.json) · [Contraste](timeless-romance/performance/contraste.json)

| Criterios | Evidencia y estado |
| --- | --- |
| 1–8 · Ruta privada, fidelidad, relieve, sello, lazo, extracción, portada y nombres | Verificados en el SSR compilado y comparados con B. Aprobados por Mario. |
| 9–10 · Invitados y pases | El servicio de emisión local entregó nombres cortos, extensos, caracteres escapados y grupos de 1, 2, 4, 12 y 2.147.483.647 pases. Singular, plural y ancho comprobados a 320 px. |
| 11–14 · Contador, celebración, ubicación y calendario | Comprobados cambio de día, pausa, reanudación, cero y estado posterior. Única celebración en Balneario Atulapa el sábado 16 de enero de 2027 a las 6:00 p. m. de Guatemala. El ICS descargado contiene el inicio UTC del 17 a las 00:00 y omite el fin. Se comprobó el destino configurado de Maps y se interceptó la salida en el navegador sin referente. |
| 15–20 · Regalos, cierre, continuidad, botones, contenido real y ausencia de fotos | Textos aprobados por Mario en DP-10. HTML, enlaces, botones y SVG con texturas separadas. Sin fotografías ni imágenes de páginas completas en la interfaz. Comparaciones adjuntas. |
| 21–24 · Móvil, escritorio, ancho y movimiento | Siete tamaños en Chromium, sin desbordamiento, errores de página ni solicitudes externas durante la lectura. Se revisaron los fotogramas, el foco, la reducción de movimiento y las alternativas de carga. Pendiente la prueba física. |
| 25–28 · Regresión, seguridad, backend y optimización | Pruebas de aislamiento, cabeceras privadas, metadatos, enlaces inválidos y revocados, límite, errores y ausencia de escrituras RSVP. Se preservan servicios, base de datos, autorización, rutas, lockfile y configuración de Netlify. Recursos medidos arriba. |
| 29–33 · Evidencias, ciclos, regresión, alcance y registro | Capturas, vídeos y métricas locales. Fase 5 sin iniciar, sin controles falsos de confirmación. [Registro](../../../docs/registro-subfases.md) y [decisiones](../../../docs/decisiones-pendientes.md) actualizados. |

### Comandos y resultados

- `npm run check` sin errores, advertencias ni sugerencias. `npm test` pasó 17 pruebas. `npm run build` produjo la función SSR de Netlify.
- `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 8 pruebas en una copia aislada con Supabase local y evento sintético. `npm exec -- playwright test` con configuración temporal de puerto libre pasó 11 pruebas de desarrollo. `git diff --check` limpio.
- En la primera regresión conjunta falló el selector que confundía fecha y hora. El reinicio del worker intentó reutilizar el evento y se omitieron las pruebas restantes. Se precisó el selector y se repitió la suite con evento nuevo. La prueba del trazo apuntaba al primer grabado en vez del cierre. Se corrigió el destino. Vite denegó el cliente React en la copia con dependencias enlazadas. Las pruebas de desarrollo se repitieron en el proyecto original sin relajar las restricciones de Vite.

### Rendimiento y accesibilidad

| Lighthouse móvil local | Rendimiento | Accesibilidad | LCP | CLS | TBT | Transferencia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Primera medición](timeless-romance/performance/referencia-42.json) | 91 | 100 | 3,5 s | 0 | 0 ms | 722 KiB |
| [Variantes y precarga](timeless-romance/performance/lighthouse-43.json) | 88 | 100 | 2,7 s | 0 | 340 ms | 587 KiB |
| [Resultado final](timeless-romance/performance/movil-final.json) | 98 | 100 | 2,3 s | 0 | 0 ms | 544 KiB |

Lighthouse 13.8.0 con simulación móvil y CPU ×4 en loopback. La última ejecución cumple los objetivos de laboratorio. Son mediciones individuales que varían con el entorno. El INP objetivo de 200 ms requiere datos de campo. Quedan oportunidades de reducir JavaScript y CSS bloqueante y de comprobar la caché de recursos públicos en alojamiento.

Axe revisó etiquetas WCAG A y AA disponibles hasta 2.2 en 320 y 1440 px. Cero infracciones automáticas. Las comprobaciones incompletas de etiquetas y contraste se complementaron con revisión de nombres en el árbol accesible y muestreo de píxeles del fondo bajo los textos en los siete tamaños, con un mínimo observado de 4,74 a 1. Los controles miden al menos 44 px de alto, con foco de 2 px. La navegación se probó con teclado, movimiento reducido, JavaScript desactivado, fallo de GSAP y conexión de 95.000 B/s con 180 ms de latencia y el lazo bloqueado. La portada y los regalos siguieron accesibles.

### Límites y siguiente decisión

- No se certifica cumplimiento integral de WCAG. Quedan pruebas en Safari de iOS, Android físico, navegador de WhatsApp, lectores de pantalla reales e INP de campo. No se probó un CDN productivo.
- El [control musical](../../../src/components/interactive/Music.astro) se probó en desarrollo con tono sintético, sin descarga antes del gesto, con pausa y recuperación ante errores. Sin pista y derechos aprobados en DP-05, la ruta privada omite el reproductor. La bienvenida continúa pendiente. No se activó Google Calendar sin una hora final confirmada.
- La aprobación cubre la fase 4 y su integración en `develop`. La siguiente subfase del plan es 5.1, fuera de la autorización actual.
