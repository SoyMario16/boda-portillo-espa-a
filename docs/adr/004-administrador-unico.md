# ADR-004 · Perfil único de administración

| Campo | Registro |
| --- | --- |
| Estado | Aprobada |
| Subfase y RF afectados | 6.3, RF-07 y RF-18 |
| Responsable y fecha | Mario Palma, 14 de diciembre de 2026 |
| Aprobación de Mario Palma | Solicitud expresa de unificar las funciones en el administrador durante la revisión de 6.3 |
| Referencias | Sustituye la separación de permisos del [ADR-003](003-acceso-administrativo.md). |

## Contexto

Se requiere realizar todas las tareas del evento con la misma cuenta personal autorizada.

## Alternativas

Se consideraron mantener un perfil de operación parcial o habilitar únicamente el perfil de administración.

## Decisión

Solo la membresía admin del evento permite iniciar sesión y gestionar invitados, pases, enlaces, respuestas, historial y reportes. Cada persona autorizada conserva su identidad para auditoría. Se mantienen el alcance del evento, el cierre y la verificación previa a cualquier sustitución. No se concede acceso automático adicional.

## Consecuencias y verificación

La migración conserva registros históricos de operator sin habilitarlos ni promoverlos. Cualquier nueva asignación de administrador requiere autorización expresa. Se probaron la denegación de membresías antiguas y el recorrido completo con una sola sesión. Para suspender el acceso, retirar la membresía y revocar las sesiones. Un cambio de modelo requeriría una nueva decisión y migración.
