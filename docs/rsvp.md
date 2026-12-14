# Subfase 5.1 · Respuestas web

Entrega aprobada por Mario Palma el 14 de diciembre de 2026 para integrar en `develop`. Rama `feature/fase-5-1-rsvp` desde `6e43501`. RF-05 y RF-07–09. La entrega cubre el dominio, la transacción y el endpoint. El formulario corresponde a 5.2 y la operación de WhatsApp a 5.3.

## Reglas aprobadas

Mario Palma aprobó el 14 de diciembre que cada niño ocupa un pase igual que un adulto. El cliente envía la suma de personas y no hay campos para nombres, edades ni desglose de menores. Se permite editar respuestas web durante todo el 5 de enero de 2027 en Guatemala. La hora local 00:00 del 6 de enero ya está fuera de plazo. Los conflictos con WhatsApp requieren revisión manual.

El evento determina las reglas. Para esta boda corresponden `web_rsvp_policy = editable`, `rsvp_deadline_at = 2027-01-06T06:00:00Z` y `timezone = America/Guatemala`. La vigencia del enlace debe configurarse por separado (DP-12). La migración deja la política en `disabled` para evitar activar eventos existentes. Solo se habilitaron fixtures sintéticos. La opción técnica `once` restringe las ediciones y no es la política elegida para esta boda.

## Contrato de integración

`POST /api/rsvp` exige `Origin` igual al origen de `SITE_URL`, JSON de hasta 2048 bytes y exactamente los campos siguientes. El token se transmite en el cuerpo y nunca debe guardarse en registros, capturas ni parámetros de consulta.

| Campo | Valor |
| --- | --- |
| `token` | Credencial opaca del enlace privado |
| `status` | `confirmed` o `declined` |
| `attendeeCount` | Entero de 1 al cupo si confirma, 0 si declina |
| `expectedVersion` | 0 si no existe fila, o la versión leída del servidor, incluso en una fila pendiente |

La respuesta 200 contiene únicamente `status`, `attendeeCount`, `updatedAt` y `version`. La vista de 5.2 deberá obtener la versión vigente antes de editar y recargarla ante conflicto. No debe reintentar a ciegas con una versión más alta.

| HTTP | Significado |
| --- | --- |
| 403 / 405 | Origen inválido o método distinto de POST |
| 404 | Enlace desconocido, de otro evento, revocado o expirado |
| 409 | Versión obsoleta o respuesta manual protegida |
| 410 | Evento sin habilitar, sin plazo o cerrado |
| 422 | Cuerpo inválido o asistentes fuera del cupo |
| 429 | Límite compartido con la consulta de invitaciones, 30 intentos por minuto por dirección seudonimizada. Esperar 60 segundos. |
| 500 | Configuración, dirección de cliente o servicio no disponibles |

## Integridad y privacidad

La RPC `submit_web_rsvp` usa los permisos del invocador y un esquema de búsqueda vacío. Solo el rol de servidor tiene ejecución entre los roles API. Bloquea el evento en lectura compartida y la invitación y respuesta para actualización. Comprueba el reloj de PostgreSQL después de adquirir los bloqueos. El cliente no decide evento, canal, pases ni hora. Se reutilizan las restricciones y disparadores de 3.1 para proteger reducciones de pases concurrentes.

El primer envío crea la versión 1. Un reintento equivalente con la versión de la escritura inmediatamente anterior devuelve el resultado vigente, sin otro registro de historial. Enviar lo mismo con la versión actual tampoco genera cambios. Una versión más antigua, una edición obsoleta distinta o el intento de reemplazar una respuesta manual efectiva producen conflicto. Los controles de vigencia y cierre preceden a la repetición. El historial contiene el estado y conteo anteriores y nuevos en la misma transacción. Se conserva el único RSVP por invitación.

El endpoint reutiliza el hash del token y la clave HMAC de la dirección entregada por Astro. La respuesta se marca privada y sin almacenamiento en CDN. No se alteraron la vista pública, los permisos sobre las tablas, las migraciones anteriores ni los datos de eventos reales.

## Archivos y verificación

- Nuevos en la aplicación, `src/domain/rsvp.ts`, `src/schemas/rsvp.ts`, `src/server/services/RsvpService.ts`, `src/server/repositories/SupabaseRsvpRepository.ts` y `src/pages/api/rsvp.ts`. Se exportó el validador de origen existente desde `InvitationService.ts`.
- `supabase/migrations/20261214000000_submit_web_rsvp.sql` aplicada con `supabase migration up --local`. Tipos regenerados en `src/types/database.ts` mediante `supabase gen types typescript --schema public`. Sin dependencias nuevas ni reinicio de datos.
- Pruebas nuevas en `tests/unit/rsvp.test.ts`, `tests/integration/rsvp.test.ts` y `supabase/tests/database/rsvp.test.sql`. Se amplió `tests/preview/invitation-ssr.spec.ts` con solicitudes a la función compilada. Las pruebas de integración crean grupos y eventos sintéticos en Supabase local.
- Documentación en este informe, [alcance](alcance.md), [contenido](contenido.md), [decisiones](decisiones-pendientes.md), [trazabilidad](trazabilidad.md) y [registro](registro-subfases.md).

| Criterio | Evidencia |
| --- | --- |
| Cuatro pases | POST admite 1, 2, 3 y 4, luego rechazo con 0. Rechaza 5, negativos, decimales, estados incoherentes y campos ajenos. |
| Plazo del servidor | pgTAP comprueba el predicado SQL un microsegundo antes del corte, exactamente al cierre y un microsegundo después. La integración comprueba plazos ausentes, vencidos y enlaces revocados o expirados. |
| Concurrencia e historial | Seis envíos simultáneos equivalentes generan una sola respuesta e historial. De dos ediciones diferentes gana una y la otra recibe conflicto. Se prueba también una reducción concurrente del cupo. Un fallo forzado al insertar historial revierte la escritura completa. |
| Seguridad | pgTAP verifica permisos de la RPC. La función compilada comprueba origen, método, límite, cabeceras privadas, campos de salida y errores seguros. |

Para repetir las pruebas usar las variables del [entorno local](supabase-local.md) y de [la función privada](ruta-privada.md#verificación-local), con un evento sintético nuevo y credenciales locales. Los resultados y límites de la ejecución están en el registro de la subfase.
