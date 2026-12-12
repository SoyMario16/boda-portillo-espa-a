# ADR-002 · Instalación reproducible y pipeline de calidad

| Campo | Registro |
| --- | --- |
| Estado | Aprobada por Mario Palma el 12 de diciembre de 2026 con el cierre de la subfase 1.3 |
| Subfase y RF afectados | 1.3, transversal a RF-01–RF-18 |
| Referencias | Stack v1.0, §§ 3.1, 11 y 12.3, y plan 1.3 |

## Contexto y alternativas

La subfase 1.1 fijó Node y las dependencias npm. Resolver paquetes desde cero en cada runner permitiría que CI probara versiones diferentes de las verificadas localmente. Un segundo gestor o un linter nuevo introduciría herramientas adicionales para esta base.

## Decisión

Conservar las versiones directas exactas, `.nvmrc` y el lockfile. Ejecutar `npm ci` y las verificaciones existentes en GitHub Actions. Usar acciones oficiales fijadas a commits y un permiso de lectura para el checkout. Revisar dependencias nuevas por necesidad, compatibilidad, licencia, mantenimiento, seguridad y peso. Usar la auditoría como informe en esta subfase y conservar la evaluación de severidad para el hito de publicación previsto.

## Consecuencias y verificación

CI falla ante errores de tipos, pruebas, compilación o ejecución del comando de auditoría. Los avisos de vulnerabilidad se mantienen visibles sin alterar el código de salida por severidad en la etapa de desarrollo. Cualquier actualización posterior de dependencias se revisa con su lockfile, las pruebas y una nueva auditoría. [Evidencia de la auditoría inicial](../diagnostico-stack.md#auditoría-de-dependencias) · [Opciones de npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/)
