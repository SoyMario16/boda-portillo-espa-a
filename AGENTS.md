# Reglas del repositorio para Codex

Mario Palma es el responsable del proyecto y aprueba el alcance, las decisiones relevantes de arquitectura y el cierre de cada subfase.

## Antes de editar

1. Inspecciona `git status --short --branch`, las ramas, los últimos commits, las instrucciones aplicables y los archivos del área afectada. Conserva el trabajo ajeno.
2. Lee el [stack v1.0](docs/Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md) y el [plan v1.0](docs/Plan_Implementacion_Boda_Mario_Dorita_v1.0.md) completos antes de la primera modificación de una sesión. En una sesión que ya los leyó, verifica si cambiaron y relee la definición completa de la subfase activa.
3. Revisa el alcance, los RF, las decisiones abiertas, el registro de avances y cualquier prueba o migración relacionada. Confirma la autorización de la subfase y la aprobación previa o excepción explícita de Mario Palma.
4. Identifica el backlog, las dependencias, los criterios y los archivos afectados. Ejecuta exclusivamente una subfase por entrega. Documenta las contradicciones y solicita una decisión antes de adoptar cambios de alcance, arquitectura o reglas de negocio.

## Arquitectura y código

- Usa Astro para páginas, SSR y endpoints, React para islas y el adaptador oficial de Netlify. Mantén una sola API. Los endpoints validan y autorizan, los servicios coordinan, el dominio aplica invariantes sin depender del framework y los repositorios aíslan la persistencia.
- Usa TypeScript estricto, evita `any` injustificado y conserva el lockfile. Reutiliza código que preserve el comportamiento existente. Evita duplicación, código muerto, componentes desproporcionados, refactorizaciones masivas e integraciones simuladas presentadas como reales.
- Justifica cada nueva dependencia por necesidad, compatibilidad, licencia, mantenimiento, seguridad, peso y alternativas nativas. Usa versiones estables. Conserva las validaciones y atiende errores de instalación, compilación y pruebas. Evita `--force` y `--legacy-peer-deps` para resolver conflictos.
- Mantén inmutables las migraciones aplicadas. Revalida reglas críticas en servidor, protege la integridad ante concurrencia y separa estado RSVP de vigencia del enlace.

## Seguridad y alcance

- Usa datos sintéticos en código, pruebas, previews, CI y evidencias. Mantén secretos y consultas privilegiadas en el servidor. Excluye del repositorio listas reales, archivos de entrega, credenciales, tokens, hashes de invitaciones y registros con datos personales. Conserva genéricos los metadatos públicos.
- Trata los enlaces como credenciales de posesión. Aplica, según la subfase, autorización por evento, RLS, validación de entrada y origen, límites de solicitudes, caché privada, errores seguros y auditoría sin datos sensibles innecesarios.
- Mantén la lista de exclusiones y las condiciones comerciales del [alcance](docs/alcance.md). Los pendientes permanecen abiertos hasta que Mario registre una decisión. Los fixtures deben identificarse como sintéticos.
- Requiere autorización explícita para producción, importaciones reales, acciones destructivas, envíos de mensajes, push, merge y publicación de releases. Preserva archivos existentes salvo que haya una razón dentro del alcance para modificarlos o retirarlos.

## Git y registro de decisiones

- Usa `main` como rama estable y `develop` como integración. Crea ramas `feature/fase-X-Y-slug` desde `develop` para una subfase y `fix/descripcion` para correcciones. Verifica la base y mantén separados los cambios de cada entrega.
- Si hay autorización de commit, usa Conventional Commits. Antes de una publicación revisa el diff, el destino y el estado del repositorio. Usa la [plantilla de PR](.github/pull_request_template.md) cuando corresponda y abre el PR como borrador por defecto.
- Registra las decisiones de arquitectura aprobadas con la [plantilla de ADR](docs/adr/plantilla.md). Mantén actualizados el [registro por subfase](docs/registro-subfases.md), la [trazabilidad](docs/trazabilidad.md) y las [decisiones pendientes](docs/decisiones-pendientes.md).

## Definition of Done

- Verifica el backlog y cada criterio de aceptación con evidencia revisable. Ejecuta compilación y pruebas proporcionales al cambio. Conserva los resultados de pruebas aprobadas, fallidas y no ejecutadas, con motivo y seguimiento si aplica.
- Confirma que el diff pertenece a la subfase, que las fuentes originales se preservan, que la arquitectura y el alcance se respetan y que el trabajo carece de secretos, PII y supuestos críticos sin resolver.
- Entrega el informe de la subfase con resumen, backlog, archivos creados y modificados, decisiones, comandos, dependencias, migraciones, pruebas, tabla de criterios, seguridad, riesgos, estado y próxima subfase. Solicita revisión y registra la aprobación de Mario antes de cerrar o avanzar.
