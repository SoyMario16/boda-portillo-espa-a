# Registro por subfase

| Subfase | Estado | Rama y referencia | Evidencia y revisión |
| --- | --- | --- | --- |
| 1.1 · Diagnóstico, CLI e instalación del stack | Aprobada e integrada | `feature/fase-1-1-diagnostico-stack`, merge `ab920d2` en `develop` | Mario Palma aprobó subir la rama e integrarla en `develop` en la conversación del proyecto. [Diagnóstico y verificaciones](diagnostico-stack.md). |
| 1.2 · Fuentes de verdad, alcance y reglas de Codex | Aprobada e integrada | `feature/fase-1-2-gobierno-proyecto`, merge `005b747` en `develop` | Mario Palma aprobó la subfase y autorizó la publicación y la integración en la conversación del proyecto el 12 de diciembre de 2026. [Alcance](alcance.md), [RF](requerimientos.md), [trazabilidad](trazabilidad.md) y [pendientes](decisiones-pendientes.md). |
| 1.3 · Arquitectura, configuración y pipeline de calidad | Aprobada e integrada | `feature/fase-1-3-arquitectura`, merge `ebf629d` en `develop` | Mario Palma aprobó la subfase y autorizó su integración el 12 de diciembre de 2026. [Arquitectura y entornos](arquitectura.md), [ADR-001](adr/001-astro-netlify.md) y [ADR-002](adr/002-dependencias-ci.md). |
| 2.1 · Validación de requisitos y contenido editorial | Aprobada | `feature/fase-2-1-requisitos-contenido`, base `develop` en `ebf629d` | Mario Palma aprobó la entrega documental y autorizó integrarla en `develop` en la conversación del proyecto el 12 de diciembre de 2026. [Ficha de decisiones y borradores](contenido.md). |

### Evidencia de la subfase 1.2

- Se verificaron los 18 RF, su correspondencia con las subfases del plan, 15 decisiones con responsable y condición de cierre, y 35 enlaces locales y anclas. Se compararon los hashes SHA-256 de las dos fuentes v1.0 con los de partida.
- `git diff --check` pasó. `npm run check` terminó con cero errores, advertencias o sugerencias, `npm test` pasó 3/3 pruebas y `npm run build` generó la función SSR local.
- Playwright y las pruebas de datos quedaron sin ejecutar en esta entrega documental.

### Evidencia de la subfase 1.3

- `npm ci --no-audit --prefer-offline` reinstaló 1.014 paquetes con Node 24.19.0 y npm 11.17.0. El hash del lockfile coincidió antes y después.
- `npm run check` verificó 10 archivos sin errores ni advertencias. Vitest y Playwright pasaron 3/3 pruebas cada uno. El build generó la función SSR de Netlify y una invocación local de la función empaquetada a `/api/health` respondió HTTP 200, JSON y `Cache-Control: no-store`.
- Se validaron el YAML del workflow, el TOML de Netlify, las declaraciones públicas y de servidor de Astro y los recursos del build. La clave de prueba sintética no apareció en los activos públicos. Los originales v1.0 conservaron sus hashes.
- `npm audit --audit-level=none` terminó con código 0 e informó 13 hallazgos moderados y uno alto en `tar`, ya identificado en 1.1. La auditoría se mantiene visible en CI.
- GitHub Actions completó los pasos del pipeline para el merge en `develop`. La verificación de un Deploy Preview de Netlify queda pendiente de configurar la infraestructura correspondiente. [Ejecución de CI](https://github.com/SoyMario16/boda-portillo-espa-a/actions/runs/49017802273)

### Evidencia de la subfase 2.1

- La revisión documental comprobó 18 estados de requisitos, sus asignaciones de subfase, 15 decisiones con responsable y condición de cierre y 24 enlaces o anclas locales. Los documentos v1.0 conservaron sus hashes SHA-256.
- `git diff --check`, `npm run check`, `npm test` (3/3) y `npm run build` pasaron. Playwright y las verificaciones con datos reales quedaron fuera de esta comprobación documental.
- La ficha registra los bloqueos de publicación. Los acuerdos de los novios y la aprobación de los textos siguen pendientes.

## Cómo registrar una entrega

Añade una entrada por subfase con su estado, rama, base, referencia revisada y entregables. Registra los criterios, comandos y resultados, las decisiones que cambian el alcance, los riesgos y la evidencia correspondiente. Para un RF verificado, indica versión, prueba, resultado y enlace a la evidencia. Registra la aprobación de Mario Palma con fecha y referencia antes de marcar el cierre.
