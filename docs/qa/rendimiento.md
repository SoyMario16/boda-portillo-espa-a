# Rendimiento móvil · 7.2

14 de diciembre de 2026 · [Resultados numéricos de las tres cargas](../../artifacts/visual-review/phase-7/7.2/lighthouse.json)

Se midió la navegación inicial al sobre de la invitación privada con RSVP abierto, familia ficticia y cuatro pases. Función de Netlify compilada y caliente, recursos servidos desde disco por HTTP local, Supabase local. Lighthouse 13.8.0, Chromium 160 en Windows, emulación móvil 412 × 823 con densidad 1,75. Perfil simulado de 150 ms RTT, 1638,4 kbps y CPU ralentizada 4 veces. Sin interacción durante la medición.

| Carga | Rendimiento | Accesibilidad | LCP | CLS | Bloqueo total |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 98 | 100 | 2254 ms | 0 | 0 ms |
| 2 | 98 | 100 | 2329 ms | 0 | 0 ms |
| 3 | 98 | 100 | 2254 ms | 0 | 6 ms |

Las tres cargas superaron 90 en ambas categorías y cumplieron LCP ≤ 2500 ms y CLS ≤ 0,1. Se transfirieron 568 104 bytes por carga según Lighthouse. El objetivo INP ≤ 200 ms sigue pendiente de medición de campo. El tiempo de bloqueo del laboratorio no acredita INP. Tampoco se midió el arranque en frío del alojamiento, el CDN ni una red móvil física.

## Decisiones

Se conservan Bodoni Moda y Jost locales WOFF2 latinas con intercambio de fuente, precarga del sobre WebP según anchura, tarjeta SSR, SVG decorativos sin foco, apertura GSAP bajo demanda y formulario diferido por proximidad. Se restringió la anchura de los grabados y se suspendió el intervalo del contador al ocultar la pestaña. Al volver se calcula el tiempo real y se respeta la pausa manual. No hizo falta suprimir ilustraciones ni cambiar la dirección artística. Audio pendiente de DP-05. La demostración local verifica la descarga bajo demanda.

## Repetición

Con Node 24, dependencias del lockfile, Chromium de Playwright y [Supabase local](../supabase-local.md) iniciado con las migraciones, ejecutar `npm run test:private -- --visual`. El comando compila, crea un evento sintético independiente, ejecuta el recorrido y escribe las capturas y resúmenes en la carpeta de evidencias. La fecha límite de la captura es de prueba y cambia en cada ejecución. No ejecutar simultáneamente otros comandos de Astro que regeneren la función.

El [módulo de QA](../../tests/preview/review-mobile.ts) usa Lighthouse y chrome-launcher ya instalados por la cadena de LHCI. Al actualizarla se debe verificar su resolución. Solo se persisten métricas permitidas, sin URL, trazas ni informes crudos. El modo normal de CI ejecuta la matriz funcional sin sobrescribir capturas ni lanzar Lighthouse. Las puntuaciones requieren revisión del informe.
