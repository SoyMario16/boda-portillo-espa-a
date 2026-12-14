# Movimiento editorial y audio

La invitación mantiene el título «El gran día» y la filigrana del cierre visibles en el HTML. Al acercarse a los pases o a los detalles se carga un módulo local con ScrollTrigger, SplitText y DrawSVG. Anima la entrada de los pases, el título, los grabados, el monograma de cierre y la firma una vez por recorrido. El desplazamiento es nativo. Cambiar a movimiento reducido o salir de la página revierte las animaciones y restaura el marcado. [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) · [DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/)

El reproductor usa HTMLAudioElement. La fuente se asigna al pulsar «Reproducir audio» y el control alterna reproducción y pausa. Si el navegador rechaza la reproducción o el archivo falla, muestra un mensaje y permite continuar la lectura. La ruta privada solo admite audio local de su propio origen. [HTMLMediaElement.play()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play)

## Pista pendiente

DP-05 sigue abierto. Para habilitar el reproductor en la invitación, registra la autorización, coloca el archivo local autorizado en `public/audio/` y configura su título y ruta en `src/config/music.ts`. La vista `/__movimiento` ofrece un tono sintético para comprobar los controles durante el desarrollo.

## Verificación

- `npm run test:e2e` comprueba la restauración del texto al activar movimiento reducido, la descarga tras pulsar, la pausa y los fallos de permiso y de red.
- La [suite SSR](ruta-privada.md#verificación-local) comprueba los flujos privados y que el tono y su página de prueba quedan fuera del artefacto.

### Medición preliminar

**Medición histórica previa a Timeless Romance.** En Chromium a 390 × 844 px, con el build de Netlify servido en loopback, la invitación descargó 225.178 bytes de JavaScript en la primera vista, equivalentes a 71.862 bytes con gzip. Abrir el sobre y bajar a los detalles añadió 125.565 bytes, equivalentes a 49.983 bytes con gzip. El módulo editorial representa 55.016 bytes en crudo y 22.617 comprimidos. El núcleo GSAP se comparte entre el sobre y el movimiento editorial. Las tres fuentes WOFF2 locales suman 82.788 bytes. La invitación del build no solicitó audio.

La nueva medición y el recorrido de siete tamaños están en el [informe de revisión](../artifacts/visual-review/phase-4/final-report.md).

Se capturaron los detalles y el cierre a 390 px con una familia ficticia. Estas cifras son tamaños de recursos, medidos antes de un despliegue. La verificación en Safari iOS y en el navegador interno de WhatsApp queda para la regresión en dispositivos.
