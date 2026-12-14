# Materiales de Timeless Romance

El estudio de [procedencia original](../concepts/procedencia.md) conserva las tres propuestas. Se utilizó la zona central del papel ornamental de `papeles.png` para el relieve y una muestra interior para la fibra. La composición completa de referencia [B](../concepts/large01.jpg) se usó como guía de generación. El estudio y las comparaciones permanecen fuera de la aplicación.

Dos originales nuevos se generaron localmente con la herramienta de imágenes de OpenAI usando la referencia del proyecto. Se conservan los PNG originales fuera del repositorio en el directorio de imágenes generadas de la sesión. Ninguno representa personas. No se incorporaron obras de bancos de imágenes, tipografías nuevas ni pistas musicales. Las fuentes locales siguen siendo Bodoni Moda y Jost. El monograma y los tres motivos de grabado son trazados SVG originales en Astro.

## Relieve de los pliegues

Original `exec-5de8619b-e5b4-42db-8e84-d594dd03fb3c.png`. Instrucción de generación en inglés.

> Create a reusable background paper texture illustration asset from the reference. Reconstruct just the blush champagne envelope seen in the center. REMOVE THE WAX SEAL COMPLETELY and REMOVE THE BOW AND ALL RIBBON. Reconstruct the ornate embossed ivory French acanthus leaves, tiny daisies, pearl beading on the champagne paper filling in the missing detail underneath. Back of the sealed unadorned-by-ribbon envelope. Seam of flap is a straight V from each very upper left and upper right corner down to center at 62% height, the ornament is a large diamond of creamy relief like in the example spanning almost the whole envelope. Full bleed 2:1 horizontal landscape wide graphic asset, four sides of envelope EXACTLY correspond to canvas, paper extends past all edges, no lighting or details OUTSIDE the envelope. No background table, no border, no margins, no seal, no ribbon, no people, absolutely no writing, typography or monogram. Beautiful realistic texture as shown, perfectly straight on. This is a flat graphic asset, not UI.

## Lazo y lacre

Original `exec-bf894271-37e0-49f7-a707-29272b09cddc.png`. Instrucción de generación en inglés.

> Extract and redraw ONLY two separate isolated elements from the reference as a transparent sprite sheet, with realistic depth and immaculate texture. Portrait format 1024 by 1536. In TOP 40% centered: ONE perfectly BLANK rich antique honey gold wax seal with hand poured irregular edges, impressive metallic stamped high rim and matte slightly grainy blank recessed middle, NO letters or symbols (I will add my own SVG). In LOWER 55% centered: ONE beautiful symmetrical wide luminous champagne satin wedding bow, knot at top center between two satin loops, two very wide dramatic rippling flowing tails falling Diagonally down left and down right fully visible cut ends, same shape as reference with luxurious folds and cream highlights. Two completely independent objects separated by a clear horizontal gap. No shadows on background. Isolated real alpha transparent backdrop. No paper, no decorations, no printing, nothing touching the edges, no overlap. Do not include the invitation, no text at all.

Sharp separó los dos recortes con transparencia y generó los WebP de distribución. El sello está en blanco y recibe el mismo SVG caligráfico que la portada. La [tabla de bytes](performance/recursos.json) indica el peso de la hoja original junto a cada derivado. Hay tres hojas fuente, por lo que sus tamaños repetidos no se suman.
