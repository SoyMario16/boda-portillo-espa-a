# Auditoría de la invitación · Fase 4

13 de diciembre de 2026 · Base de integración `234b7dd` · Revisión visual reabierta por Mario Palma.

El problema principal aparece al abrir la carta. La primera vista ya muestra los dos nombres y la fecha. La animación lleva a la misma composición, desplaza el monograma por encima de la pantalla y deja a la familia dentro de un recuadro lateral. El diseño consume el momento de presentación antes de que el invitado toque el sello.

## Cómo se verificó

Se abrió una invitación sintética válida en el artefacto SSR local de 4.3 con Playwright y Chromium. En cada tamaño se comprobó la identidad del fixture antes de capturar. Se esperaron las fuentes, se activó el sobre con toque, teclado a 1440 o clic a 1920, se observó la transición, se usó «Ver detalles» y se llegó hasta la firma. Las capturas completas incluyen la portada desde su inicio, que difiere del encuadre visible tras el salto de foco.

Se usó la zona de Guatemala, escala de captura 1 y emulación táctil hasta 768 px. Las medidas se refieren a píxeles CSS. En la primera prueba se registró el tiempo hasta que Playwright detectó la ocultación. En la segunda, un observador en el navegador midió desde el clic al atributo `hidden`. Se usa la segunda serie para juzgar la duración. [Recorrido y mediciones](../../artifacts/visual-review/phase-4/before/mediciones.json) · [Comprobaciones dentro del navegador](../../artifacts/visual-review/phase-4/before/comprobaciones.json).

| Vista | Líneas de nombres al entrar → al abrir | Ancho del escenario | Solapamiento vertical de las cajas de sello y etiqueta | Apertura | Evidencia |
| --- | --- | --- | --- | --- | --- |
| 360 × 800 | 3 → 3 | 312 | 21 | 1328 ms | [Entrada](../../artifacts/visual-review/phase-4/before/mobile/360x800/01-inicio.png) · [Solapa](../../artifacts/visual-review/phase-4/before/mobile/360x800/03-apertura.png) |
| 390 × 844 | 2 → 2 | 342 | 20 | 1339 ms | [Portada](../../artifacts/visual-review/phase-4/before/mobile/390x844/04-portada.png) · [Vídeo](../../artifacts/visual-review/phase-4/before/mobile/390x844/recorrido.webm) |
| 430 × 932 | 2 → 2 | 382 | 19 | 1329 ms | [Completa](../../artifacts/visual-review/phase-4/before/mobile/430x932/10-completa.png) |
| 768 × 1024 | 4 → 3 | 420 | 17 | 1329 ms | [Entrada](../../artifacts/visual-review/phase-4/before/tablet/768x1024/01-inicio.png) |
| 1440 × 900 | 4 → 3 | 592 | 11 | 1329 ms | [Teclado](../../artifacts/visual-review/phase-4/before/desktop/1440x900/04-portada.png) · [Vídeo](../../artifacts/visual-review/phase-4/before/desktop/1440x900/recorrido.webm) |
| 1920 × 1080 | 4 → 3 | 592 | 11 | 1330 ms | [Entrada](../../artifacts/visual-review/phase-4/before/desktop/1920x1080/01-inicio.png) · [Completa](../../artifacts/visual-review/phase-4/before/desktop/1920x1080/10-completa.png) |

El solapamiento compara los rectángulos de los elementos, incluido el giro del sello. No es un recuento de píxeles opacos. El ancho del documento coincidió con el viewport en las seis vistas. Además, a 320 px se probó la omisión en 4 ms. El tamaño de la muestra no permite inferir rendimiento de campo.

## Hallazgos y correcciones propuestas

Crítico indica un problema que impide aprobar la dirección visual. Alto afecta un momento central, medio dificulta lectura o coherencia y bajo afecta el acabado. La gravedad es de diseño.

| Prioridad | Pieza y evidencia | Corrección y comprobación propuesta |
| --- | --- | --- |
| Crítica | `Envelope` y `Hero` duplican `WeddingTitle`. El papel desaparece y se repite exactamente la información de entrada. | Sobre con sello como primer protagonista. Reservar los nombres para la tarjeta extraída y comprobar continuidad del último fotograma con la portada. |
| Crítica | `WeddingTitle` divide «Dorita España» a 360 y separa ambos nombres en cuatro líneas al activar la rejilla de 48 rem. El tamaño llega a 80 px. | A mantiene cada nombre completo en su línea y dedica una tercera al ampersand. En B y C los apellidos llevan una línea diseñada. Probar 320, tablet, zoom y carga tardía de las fuentes. |
| Alta | En `InvitationLayout`, el máximo de 70 rem deja 400 px por lado a 1920 antes del relleno. La rejilla aparece ya a 768. En la apertura, derecha e izquierda compiten. | Enmarcar una sola pieza central, extender pliegues y luz a los laterales. Elegir el cambio de formato por espacio disponible para la pieza. |
| Alta | En los seis anchos la etiqueta del botón cubre parte del lacre. El borde de «Omitir apertura» compite con la acción principal. | Mover la indicación fuera de la cera, asociarla al botón del sobre y dejar omitir como enlace de 44 px o más de alto. Mantener el acceso sin JS. |
| Alta | `animateEnvelope` eleva la solapa por encima de la fecha en móvil. El rótulo de apertura permanece sobre el papel durante el movimiento. | Despejar la zona de giro, retirar la indicación al activar y conservar la omisión. Revisar fotogramas intermedios con fuentes cargadas y en frío. |
| Alta | `EnvelopeControls.reveal()` oculta el sobre, llama a `heading.focus()` y alinea el título al inicio. El borde inferior del monograma queda en **−53 px**. A 768 y 1440 también se corta arriba la tarjeta familiar. | Llevar el foco al encabezado una vez, con `preventScroll`, y desplazar a la sección completa. Probar foco, ancla directa, omisión y ruta sin JS. |
| Media | El rectángulo a 1440 se reproduce con Tab y Enter. Es `.couple:focus-visible` en `WeddingTitle.astro`, contorno de tinta de 2 px con separación de 4 px. El foco también llega por toque, sin contorno visible. | Mantener el foco semántico y diseñar un marco ajustado con esquinas y filetes de tinta visibles por teclado. Conservar contorno de sistema en colores forzados y comprobar que no se recorta. |
| Alta | `sello.svg` y `monograma.svg` repiten letras contiguas dentro de círculos. En el papel de la animación se sustituye el símbolo por texto. | Unificar iniciales enlazadas en portada, lacre y cierre, con versión simplificada para tamaños pequeños. Comparar en tinta, oro y negativo. |
| Alta | `.passes` presenta la familia y la cantidad como un texto corrido en el mismo bloque que la navegación. | Revelar una tarjeta nominal con un número destacado y singular o plural. Preservar el DTO mínimo y probar 1, 2, 4, nombres largos y varias líneas. |
| Alta | `.activity` ocupa una franja uniforme, alineada a la izquierda. La hora viene después del mapa y se repite en el contador. | Presentar fecha, hora local y lugar en orden de decisión, con acceso a ubicación inmediatamente tras la dirección. Revalidar el destino y la política de referente. |
| Alta | `.countdown-units` crea cuatro cajas. «Segundos» sobrepasa su celda 3 px a 360 y 13 px a 320, aunque el documento no se ensancha. | Usar una composición continua, reserva de ancho por cifra y separadores ornamentales. Verificar las etiquetas completas y el paso a cero sin oscilaciones. |
| Media | `ui-button` da el mismo peso visual a navegar, omitir, abrir Maps y descargar. El nombre del archivo domina la etiqueta del calendario. | Una acción tipográfica por intención. «Guardar la fecha» conserva el archivo ICS y explica la descarga en texto auxiliar. Preservar objetivos táctiles y foco. |
| Media | `Gifts` solo se ve con mensaje, en un bloque de papel con diamante. [Muestra de desarrollo](../../artifacts/visual-review/phase-4/before/mobile/390x844/11-regalos-solo-demo.png). | Transformar el motivo de apertura en un pequeño sobre abierto, con el mensaje sujeto a DP-10. No habilitar contenido provisional en la ruta privada. |
| Alta | `Finale` apila una rama de 48 px, el círculo y la firma. El cambio desde el contador es abrupto. | Recuperar una parte del dibujo inicial y la firma sobre un fondo contrastado. Reservar el espacio de despedida aprobada. |
| Media | El efecto editorial se concentra en tres palabras y dos trazos. El título se mueve solo 8 px y la firma 5 px. Al saltar a detalles puede percibirse poco. | Una revelación por función narrativa. Priorizar el trazo que conecta carta y fecha, evitar bloquear el scroll y restaurar el contenido con movimiento reducido. |
| Media | [Audio de desarrollo](../../artifacts/visual-review/phase-4/before/audio-solo-demo.png) en bloque central. En la invitación está ausente por DP-05. | Reservar un control musical discreto con texto accesible, pausa y fallo recuperable. Verificar que no tape enlaces en zonas seguras. |
| Baja | El diamante aparece como recurso genérico en pases, detalles y regalo. | Usarlo como pausa entre cifras o remate de un filete. Dejar que las ilustraciones identifiquen las secciones. |

## Datos y comportamiento que deben conservarse

- RF-10 y RF-11 aún reflejan en el catálogo histórico la entrevista con «Salón Los Abuelos». La [aclaración del 13 de diciembre](../contenido.md) y [DP-01 y DP-02](../decisiones-pendientes.md) prevalecen. La configuración y el archivo descargado coinciden con **Balneario Atulapa**, Aldea Atulapa, Esquipulas, Chiquimula, Guatemala. Una única celebración el sábado 16 de enero de 2027 a las 6:00 p. m. Sin ceremonia religiosa, agenda adicional ni hora de fin.
- Se comprobó el destino de [Maps](https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7) con interceptación de la navegación y sin referente. El ICS descargado contiene `20270117T000000Z`, la ubicación y ningún DTEND. Google Calendar continúa sujeto a DP-11. Las horas y espacios adicionales del fixture de desarrollo no describen la boda.
- Contador activo, tres palabras y dos rutas con trazado en los seis casos. Al activar movimiento reducido a 390 y 1440 se restauró el título. Axe no detectó infracciones en la selección WCAG 2 A/AA, 2.1 A/AA y 2.2 AA de esos dos recorridos. Quedan abiertas la evaluación manual con lector y la compatibilidad en dispositivos físicos.
- La ruta privada devolvió `private, no-store` y `no-referrer`. Se usó solo un grupo de demostración. El tono de desarrollo no había avanzado en una primera muestra a 510 ms. Al repetir con teclado se observó HTTP 200, avance a 0,335 s, repetición y pausa. El control no se incorpora al producto mientras falte la pista autorizada.

## Rúbrica inicial

Se conserva la valoración del responsable en las siete categorías ya revisadas. Las tres restantes son estimaciones de esta auditoría. El 3,2 de la captura inicial usa otra lista de categorías. La rúbrica ponderada de la orden da 2,87 sobre 10 con cobertura del 75 % (215 puntos divididos entre 75).

| Categoría | Peso | Base /10 | Evidencia |
| --- | ---: | ---: | --- |
| Dirección artística | 15 % | 3 | La paleta se reconoce, el tratamiento del papel se pierde al abrir. |
| Composición | 15 % | 3 | Cuatro líneas en escritorio y portada fuera de encuadre. |
| Tipografía | 10 % | 4 | Fuentes locales legibles, saltos de nombre y jerarquía inestable. |
| Identidad gráfica | 10 % | 2 | El sello pierde la marca durante la extracción. |
| Experiencia emocional | 10 % | 2 | La portada repite lo visto, la reserva queda en una frase. |
| Componentes | 10 % | 3 | Cajas del contador y acciones de igual peso. |
| Animación · auditoría | 10 % | 5 | Secuencia breve y operativa, solapa sobre la fecha y corte de portada. |
| Móvil · auditoría | 10 % | 4 | Sin scroll lateral, solapamiento en el sello y etiquetas que rebasan la celda. |
| Accesibilidad · auditoría | 5 % | 6 | Teclado, movimiento reducido y axe favorables. Foco mal encuadrado y pruebas manuales incompletas. |
| Consistencia | 5 % | 3 | Paleta consistente, sin continuidad del papel y del monograma entre estados. |

**Base ampliada provisional de auditoría: 3,35/10** (335/100). Falta la calificación del responsable en las tres dimensiones nuevas. La nota final y la meta superior a 9 se evaluarán tras implementar y volver a inspeccionar. [Informe y propuestas](../../artifacts/visual-review/phase-4/report.md).
