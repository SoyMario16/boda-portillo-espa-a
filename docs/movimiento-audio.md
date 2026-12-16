# Movimiento editorial y audio

La invitación mantiene el título «El gran día» y la filigrana del cierre visibles en el HTML. Al acercarse a los pases o a los detalles se carga un módulo local con ScrollTrigger, SplitText y DrawSVG. Anima la entrada de los pases, el título, los grabados, el monograma de cierre y la firma una vez por recorrido. El desplazamiento es nativo. Cambiar a movimiento reducido o salir de la página revierte las animaciones y restaura el marcado. [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) · [DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/)

El reproductor usa HTMLAudioElement. «Abrir invitación» inicia la reproducción en bucle dentro del gesto de apertura, incluso con movimiento reducido. «Omitir apertura» deja la música en silencio. El botón inferior derecho permite pausar y reanudar desde el mismo punto. Si el navegador bloquea la pista o falla la descarga, el invitado puede reintentar o seguir leyendo. [HTMLMediaElement.play()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play)

## Pista autorizada

Mario Palma confirmó el permiso de uso web el 16/12/2026 (DP-05). El recurso estático `public/audio/cancion.mp3` pesa 531 688 bytes y se sirve desde el propio sitio. Su URL es pública y no contiene datos de invitados. El navegador recibe la fuente tras el primer gesto de reproducción. La vista de desarrollo `/__movimiento` conserva el tono sintético para ensayar fallos.

## Verificación

- `npm run test:e2e` comprueba la restauración del texto al activar movimiento reducido, la descarga tras pulsar, la pausa y los fallos de permiso y de red.
- La [suite SSR](ruta-privada.md#verificación-local) comprueba los flujos privados y que el tono y su página de prueba quedan fuera del artefacto.

### Medición preliminar

**Medición histórica previa a Timeless Romance.** En Chromium a 390 × 844 px, con el build de Netlify servido en loopback, la invitación descargó 225.178 bytes de JavaScript en la primera vista, equivalentes a 71.862 bytes con gzip. Abrir el sobre y bajar a los detalles añadió 125.565 bytes, equivalentes a 49.983 bytes con gzip. El módulo editorial representa 55.016 bytes en crudo y 22.617 comprimidos. El núcleo GSAP se comparte entre el sobre y el movimiento editorial. Las tres fuentes WOFF2 locales suman 82.788 bytes. La invitación del build no solicitó audio.

La nueva medición y el recorrido de siete tamaños están en el [informe de revisión](../artifacts/visual-review/phase-4/final-report.md).

Se capturaron los detalles y el cierre a 390 px con una familia ficticia. Estas cifras son tamaños de recursos, medidos antes de un despliegue. La verificación en Safari iOS y en el navegador interno de WhatsApp queda para la regresión en dispositivos.
