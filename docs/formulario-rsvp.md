# Subfase 5.2 · Formulario de asistencia

**Aprobada por Mario Palma el 14 de diciembre de 2026 para integrar en `develop`.** Rama `feature/fase-5-2-formulario-rsvp` desde `976d742`. Esta entrega cubre RF-05, RF-07, RF-08 y RF-09.

## Cómo revisarlo

Abre el enlace sintético del mensaje de entrega. El fragmento `#asistencia` lleva a «Tu asistencia», entre los detalles del evento y los regalos. El grupo de prueba tiene cuatro pases. Selecciona tres asistentes, guarda y recarga la página. Comprueba que siguen reservados cuatro pases y se muestran tres asistentes confirmados. Edita la respuesta y selecciona «No asistiré» para registrar cero. Para comprobar un conflicto, abre dos pestañas antes de guardar respuestas diferentes. La pestaña desactualizada ofrecerá recargar.

[Pendiente a 390 px](../artifacts/visual-review/phase-5/5.2/390-pendiente.jpg) · [Selección a 320 px](../artifacts/visual-review/phase-5/5.2/320-seleccion.jpg) · [Error de red](../artifacts/visual-review/phase-5/5.2/390-sin-red.jpg) · [Tableta](../artifacts/visual-review/phase-5/5.2/768-seleccion.jpg) · [Escritorio](../artifacts/visual-review/phase-5/5.2/1440-seleccion.jpg)

## Backlog y decisiones

- La ruta privada obtiene el estado vigente del mismo grupo y evento en una única consulta SQL. El nombre y los pases se presentan como texto. El enlace queda fuera de las propiedades de React, el historial, las capturas y el almacenamiento web. Solo se lee de la ruta para enviar el cuerpo a la [API existente](rsvp.md).
- El componente carga React Hook Form y Zod al aproximarse a la sección. Se permite elegir de 1 al cupo. Para más de 50 pases se usa un campo numérico con límites equivalentes para evitar generar miles de opciones. Al declinar se envía cero. Cada niño cuenta como una persona, sin datos adicionales.
- El plazo se presenta en hora de Guatemala a partir de la fecha del evento en la base. El servidor mantiene la autoridad sobre el corte. La respuesta vigente se conserva mientras se edita. Una respuesta manual efectiva queda protegida. La política de la boda es `editable` y la sección se omite en eventos deshabilitados.
- Durante el envío se bloquea el formulario, se anuncia el progreso y se espera una respuesta válida. Un fallo de transporte conserva la selección para reintentar con la misma versión. Si cambian los pases o la versión, se pide actualizar. El cierre y la revocación interrumpen la edición.
- La política de contenido permite conexiones al propio origen en páginas válidas. Se mantienen el bloqueo de envíos HTML tradicionales y las cabeceras privadas. La función SQL se ejecuta con permisos del invocador, restringida al servidor entre los roles de la API.

## Criterios de aceptación

| Criterio | Evidencia |
| --- | --- |
| Confirmación persistente y sin éxito falso | Playwright verificó el contenido de la fila tras confirmar tres asistentes, recargar y declinar. Al interrumpir la red antes del envío, la tabla quedó sin respuesta y el formulario permitió reintentar. |
| Cupos, revalidación y conflicto | Se inyectó una quinta opción con cuatro pases. Zod la rechazó y la prueba directa del POST confirmó el 422. Dos pestañas con versiones diferentes provocaron conflicto y recarga. Dos clics en el mismo turno produjeron una solicitud. |
| Estados legibles y accesibles | Etiquetas, controles nativos, foco, avisos de estado y error. Axe sin infracciones automáticas en la selección a 320 px. Se comprobó también el cierre antes de guardar y al recargar, y el estado persistido sin JavaScript. Chromium sin desbordamiento a 320, 390, 768 y 1440 px. |

## Cambios

| Área | Archivos |
| --- | --- |
| Interfaz nueva | `src/components/sections/RSVP.astro`, `src/components/interactive/RSVPForm.tsx`, `src/components/interactive/rsvpMessage.ts` |
| Integración | `src/pages/i/[token].astro`, `src/middleware.ts`, `src/schemas/rsvp.ts`, `src/server/repositories/SupabaseInvitationRepository.ts`, `src/server/services/InvitationService.ts` |
| Base local | `supabase/migrations/20261214010000_read_invitation_rsvp.sql`, tipos regenerados en `src/types/database.ts` |
| Pruebas | `supabase/tests/database/rsvp_preview.test.sql`, `tests/unit/rsvp-form.test.ts`, `tests/preview/invitation-ssr.spec.ts` |
| Evidencias y documentación | `artifacts/visual-review/phase-5/5.2/`, este informe, ruta privada, RSVP, trazabilidad y registro de subfases |

Se aplicó `supabase migration up --local` y se ejecutó `supabase gen types typescript --schema public`. No se editaron migraciones aplicadas ni se añadieron dependencias. El servidor de pruebas adapta el origen del puerto efímero al sitio sintético únicamente cuando coincide exactamente con el origen local. La vista de revisión usa su propio origen configurado.

## Límites

La alternativa sin JavaScript o con error de red muestra el estado disponible y orienta a contactar por WhatsApp a quien envió la invitación. DP-04 sigue pendiente y no se publica un número, un enlace ni una confirmación automática. La integración del canal manual pertenece a 5.3. Quedan pendientes las pruebas en teléfonos y lectores de pantalla físicos. La URL de revisión se entrega por separado para preservar la credencial. Las pruebas y sus resultados se detallan en el [registro de subfases](registro-subfases.md).
