# Registro por subfase

| Subfase | Estado | Rama y referencia | Evidencia y revisión |
| --- | --- | --- | --- |
| 1.1 · Diagnóstico, CLI e instalación del stack | Aprobada e integrada | `feature/fase-1-1-diagnostico-stack`, merge `ab920d2` en `develop` | Mario Palma aprobó subir la rama e integrarla en `develop` en la conversación del proyecto. [Diagnóstico y verificaciones](diagnostico-stack.md). |
| 1.2 · Fuentes de verdad, alcance y reglas de Codex | Aprobada | `feature/fase-1-2-gobierno-proyecto`, base `develop` en `ab920d2` | Mario Palma aprobó la subfase y autorizó publicar sus cambios en la conversación del proyecto el 12 de diciembre de 2026. [Alcance](alcance.md), [RF](requerimientos.md), [trazabilidad](trazabilidad.md) y [pendientes](decisiones-pendientes.md). |

### Evidencia de la subfase 1.2

- Se verificaron los 18 RF, su correspondencia con las subfases del plan, 15 decisiones con responsable y condición de cierre, y 35 enlaces locales y anclas. Se compararon los hashes SHA-256 de las dos fuentes v1.0 con los de partida.
- `git diff --check` pasó. `npm run check` terminó con cero errores, advertencias o sugerencias, `npm test` pasó 3/3 pruebas y `npm run build` generó la función SSR local.
- Playwright y las pruebas de datos quedaron sin ejecutar en esta entrega documental.

## Cómo registrar una entrega

Añade una entrada por subfase con su estado, rama, base, referencia revisada y entregables. Registra los criterios, comandos y resultados, las decisiones que cambian el alcance, los riesgos y la evidencia correspondiente. Para un RF verificado, indica versión, prueba, resultado y enlace a la evidencia. Registra la aprobación de Mario Palma con fecha y referencia antes de marcar el cierre.
