# ADR-005 · Descarga general de invitaciones

| Campo | Registro |
| --- | --- |
| Estado | Decisión e implementación aprobadas |
| Subfase y RF afectados | Ampliación de 6.3 para RF-05 y RF-18 |
| Responsable y fecha | Mario Palma, 14 de diciembre de 2026 |
| Aprobación de Mario Palma | Conservar los enlaces mediante cifrado en el servidor y confirmar la primera reemisión de los anteriores |
| Referencias | [Gestión de invitaciones](../gestion-invitaciones.md) y [guía](../guia-operacion.md) |

## Contexto

El cliente necesita repartir un enlace por grupo desde un archivo único. El SHA-256 usado para validar las invitaciones no permite reconstruir el token. Esta decisión modifica la limitación original de entrega exclusiva en el momento de emisión de 3.2 y 6.2. El informe ordinario de asistencia permanece sin credenciales.

## Alternativas

Reemitir al descargar invalidaría los enlaces ya compartidos. Combinar archivos anteriores exigiría conservar todas las entregas y descartar manualmente las revocaciones. Se eligió custodia cifrada para facilitar descargas posteriores.

## Decisión

El panel administrativo guarda una copia del token cifrada con AES-256-GCM, IV aleatorio y autenticación del evento y la huella. El servidor reconstruye el enlace usando SITE_URL. La tabla privada queda fuera del esquema expuesto y el control de acceso comprueba evento y administrador. La reemisión y la revocación invalidan el cifrado anterior. El registro de operaciones conserva los cambios de emisión.

Cuando faltan copias cifradas, el panel presenta los grupos afectados. La confirmación está vinculada al administrador, al evento y a la versión de la lista. La transacción solo sustituye los enlaces faltantes de grupos activos. Los ya cifrados se conservan. El servidor rechaza una copia que no autentique, sin reemplazarla automáticamente.

## Consecuencias y verificación

- Configurar INVITATION_DELIVERY_KEY como secreto exclusivo del servidor, independiente del limitador, de 32 bytes aleatorios en base64url sin relleno. Mantener una clave estable por entorno, fuera de Git y separada de la base. Los procesos locales de revisión usan una clave protegida por Windows en el perfil del usuario. No reutilizarla en producción.
- Antes de habilitar el cambio, proteger y respaldar la clave por separado, verificar recuperación con datos ficticios y coordinar la migración con la actualización de los procesos emisores. El código anterior no puede emitir contra esta migración. Para revertir, detener la emisión y preparar una migración compensatoria conservando las huellas y las copias cifradas.
- Cambiar la clave sin recifrar las copias impide volver a descargarlas. Restaurar la clave correcta antes de reintentar. La validación de los enlaces entregados continúa por huella. Quien obtenga la base y la clave puede recuperar los enlaces. Limitar la custodia de ambos y aplicar la política de retiro DP-12 al archivo, sus copias y el material cifrado.
- Verificar en pruebas sintéticas la cancelación, reemisión inicial, reutilización de enlaces, revocación, integridad del RSVP y rechazo de claves incorrectas. Ver [pruebas de cifrado](../../tests/unit/delivery.test.ts) y [recorrido SSR](../../tests/preview/admin-ssr.spec.ts).
