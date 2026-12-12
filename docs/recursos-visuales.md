# Recursos visuales · Subfases 2.2 y 2.3

| Recurso | Origen | Uso y tratamiento |
| --- | --- | --- |
| Monograma M&D | Composición propia de la invitación con Bodoni Moda en cursiva. | Sello, encabezado y tarjetas de estado. Montado como texto y filete vectorial. |
| Sobre y sello | Geometría original a partir de pliegues, solapa y anillos. | Vectores editables en Figma y siluetas equivalentes en el boceto. |
| Filigrana, diamante y filetes | Trazos vectoriales originales. | Ornamentación sin significado funcional. Conserva los trazos individuales de la filigrana para poder animarlos. |
| Bodoni Moda | Fuente distribuida por Fontsource bajo OFL 1.1. | Titulares, nombres, monograma y firma. [Ficha y licencia](https://fontsource.org/fonts/bodoni-moda/use) |
| Jost | Fuente distribuida por Fontsource bajo OFL 1.1. | Textos, controles y mensajes. [Ficha y licencia](https://fontsource.org/fonts/jost/use) |

## Recursos de la base visual

| Archivo | Dimensiones | Uso |
| --- | --- | --- |
| [monograma.svg](../public/illustrations/monograma.svg) | 88 × 88 | Marca M&D con filete de oro y letras vectoriales de Bodoni Moda cursiva. |
| [sello.svg](../public/illustrations/sello.svg) | 88 × 88 | Sello de tinta con el mismo monograma en color lienzo. |
| [filigrana.svg](../public/illustrations/filigrana.svg) | 120 × 190 | Rama original del boceto aprobado. Los IDs `filigrana-rama` y `filigrana-detalles` identifican trazos independientes. |
| [diamante.svg](../public/illustrations/diamante.svg) | 20 × 20 | Ornamento en oro para filetes o separadores. |
| [mario-y-dorita.png](../public/og/mario-y-dorita.png) | 1200 × 630 | Gráfica genérica de enlace con el monograma, los nombres de los novios y la fecha. |

La geometría de la filigrana y el diamante procede del boceto aprobado. El monograma y el sello conservan la composición tipográfica y convierten los glifos a contornos a partir del WOFF2 local. Se trabajó con ese origen porque el límite de Figma Starter seguía activo. Las cuatro ilustraciones se optimizaron con SVGO 4.1.0, preservando `viewBox`, títulos accesibles e IDs de los trazos. Usa `alt=""` en las instancias puramente ornamentales. [Configuración de SVGO](https://svgo.dev/docs/preset-default/)

Las ilustraciones y la composición Open Graph son originales del proyecto. La gráfica se rasterizó a PNG y contiene únicamente los nombres de la pareja, la fecha y ornamentos. Está disponible como archivo estático para incorporar al metadato cuando se apruebe la URL canónica. [Protocolo Open Graph](https://ogp.me/)

Las fuentes variables WOFF2 proceden de las dependencias Fontsource ya instaladas. La aplicación carga Bodoni Moda regular y cursiva y Jost regular desde archivos locales con subconjunto latino y cobertura comprobada de caracteres españoles. Se incluyen los avisos completos de [Bodoni Moda](../public/licenses/bodoni-moda.txt) y [Jost](../public/licenses/jost.txt), ambos SIL OFL 1.1.

## Tokens y controles

La paleta, las escalas tipográficas, las medidas de espaciado, bordes, sombras y movimiento están centralizadas en [tokens.css](../src/styles/tokens.css). Los controles comparten [ui.css](../src/styles/ui.css). El error se comunica mediante texto asociado al campo y `aria-invalid`. Los botones y campos muestran un anillo de foco visible, y los elementos deshabilitados usan su estado nativo. La regla `prefers-reduced-motion` reduce a cero las duraciones.

El [catálogo local](http://127.0.0.1:4321/__ui) se registra exclusivamente con el comando `astro dev`. Incluye ejemplos sin datos reales y mantiene las vistas finales de la invitación en sus subfases previstas. [API de integraciones de Astro](https://docs.astro.build/en/reference/integrations-reference/) · [Diseño aprobado](diseno-uiux.md)
