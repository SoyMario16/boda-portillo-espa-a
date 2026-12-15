# ADR-003 · Acceso administrativo mínimo

| Campo | Registro |
| --- | --- |
| Estado | Separación de permisos sustituida por [ADR-004](004-administrador-unico.md) en 6.3 |
| Subfase y RF afectados | 6.1 y RF-18 |
| Responsable y fecha | Mario Palma, 14 de diciembre de 2026 |
| Aprobación de Mario Palma | Respuesta expresa sobre DP-09 en la conversación de 6.1 |
| Referencias | [Alcance](../alcance.md), [decisiones](../decisiones-pendientes.md) |

## Contexto

La operación requiere identificar al responsable y delimitar el evento antes de gestionar pases o respuestas.

## Alternativas

La consola exige herramientas técnicas. El panel completo amplía el alcance comercial. El panel mínimo permite acceso desde el navegador con las herramientas ya contratadas.

## Decisión

Panel mínimo con inicio y cierre de sesión para personal autorizado. El administrador gestiona y exporta. El operador registra respuestas. Los novios no reciben acceso adicional. El rol depende de la membresía del evento, incluso para el operador designado.

## Consecuencias y verificación

La 6.1 solo habilita la sesión y comprueba permisos. Las operaciones se implementarán en 6.2 y 6.3. Verificar aislamiento entre eventos y denegación al retirar la membresía o vencer la sesión. Para suspender el acceso, retirar las membresías y revocar las sesiones en Auth.
