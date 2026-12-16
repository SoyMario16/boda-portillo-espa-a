# Subfase 5.3 · WhatsApp y conciliación

Aprobada por Mario Palma el 14 de diciembre de 2026 para integrar en `develop`. Rama `feature/fase-5-3-whatsapp-rsvp` desde `develop` en `d6411a7`. RF-07, RF-08 y RF-18.

## Revisión con datos sintéticos

Selecciona asistencia y cantidad en la invitación de prueba. Comprueba el destino de «Abrir WhatsApp» sin enviar el mensaje. Cambia a «No asistiré» y comprueba que la cantidad pasa a cero. Solo «Guardar respuesta» escribe desde la web. Si el envío web falla, revisa el estado al recargar antes de reintentar.

El enlace wa.me contiene el número y un único parámetro de texto con el grupo, la decisión y el total. Abrirlo comparte estos datos con el servicio externo. Se omite el referente y se excluyen la URL privada y sus credenciales. Sin JavaScript o para consultas sobre una respuesta manual se ofrece un borrador neutral. Sin destino válido se remite al contacto que entregó la invitación. La vista cerrada omite el enlace. Una pestaña abierta previamente podría conservarlo. El servidor siempre comprueba el plazo al registrar.

[320 px](../artifacts/visual-review/phase-5/5.3/320-whatsapp.jpg) · [390 px](../artifacts/visual-review/phase-5/5.3/390-whatsapp.jpg) · [Error de red](../artifacts/visual-review/phase-5/5.3/390-error.jpg) · [768 px](../artifacts/visual-review/phase-5/5.3/768-whatsapp.jpg) · [1440 px](../artifacts/visual-review/phase-5/5.3/1440-whatsapp.jpg)

## Procedimiento aprobado

Dorita España recibe los mensajes y Mario Palma registra las respuestas. Cada niño ocupa un pase. Se acepta todo el 5 de enero de 2027 en Guatemala. El 6 a las 00:00 ya está cerrado, incluso para discrepancias pendientes.

1. Identifica el evento y grupo por el contacto conocido. El borrador es editable. Si hay homónimos o dudas, aclara la identidad y el total con el grupo antes de registrar. Nunca solicites el enlace privado.
2. Consulta cupo y versión vigentes. Registra con `record`. Una coincidencia conserva el canal y la versión originales. Una diferencia con la respuesta vigente devuelve `review_required`. Solo la fila de `rsvps` cuenta para asistencia.
3. Verifica la discrepancia con el grupo. Si ratifica la respuesta vigente, usa `keep` con la propuesta en revisión. Si confirma expresamente la sustitución, usa `verified_replace` para esa propuesta y versión. Sin respuesta, deja pendiente la revisión. El operador es responsable de obtener esa confirmación externa.
4. Ante `conflict`, vuelve a leer el estado y verifica de nuevo. Una propuesta de versión anterior requiere un nuevo registro para la versión actual. Una respuesta coincidente retira la propuesta correspondiente. Revisa por separado otras cantidades pendientes. Nunca sumes canales ni fuerces cambios fuera de plazo.

## Contrato de servidor para fase 6

La [migración](../supabase/migrations/20261214020000_reconcile_whatsapp.sql) comparte `apply_rsvp` entre `submit_web_rsvp` y `record_whatsapp_rsvp(evento, invitación, operador, estado, cantidad, versión esperada, acción)`. Solo el servidor con rol de servicio invoca estas funciones. El servicio de 6.3 obtiene el operador de la sesión autenticada. Desde el [ADR-004](adr/004-administrador-unico.md) SQL exige membresía admin del evento. La cola `rsvp_reviews` tiene RLS y carece de acceso directo para clientes.

Usa versión inicial cero, estado `confirmed` con 1 hasta el cupo o `declined` con cero. La transacción bloquea la invitación, comprueba vigencia y plazo, y devuelve estado, asistentes, versión y fecha al guardar. Cada cambio manual efectivo registra fuente whatsapp y actor en el historial. `kept` descarta la propuesta sin cambiar la asistencia. `invalid`, `closed` y `capacity` impiden el registro. No se almacenan conversaciones.

| Criterio | Resultado y evidencia |
| --- | --- |
| Clic sin escritura ni confirmación ficticia | Verificado con [Chromium y destino interceptado](../tests/preview/invitation-ssr.spec.ts), sin referente ni token. [Pruebas unitarias](../tests/unit/whatsapp.test.ts) de codificación, límites y contingencia. |
| RSVP único y conflictos visibles para revisión | Verificado en [pgTAP](../supabase/tests/database/whatsapp.test.sql) con duplicados, cambios concurrentes simulados por versiones, historial y cierre. La interfaz operativa corresponde a fase 6. |
| Destino y operador | Designación y autorización recibidas. Falta validar la línea real y el acceso por evento antes de publicar. |

Configurar `WHATSAPP_NUMBER` en el entorno de servidor autorizado. El destino será visible para quienes reciban el enlace de contacto. La revisión utiliza exclusivamente datos ficticios. No se ha enviado ningún mensaje ni se ha configurado producción. La [guía de 6.3](guia-operacion.md) describe el registro operativo. [Resultados y alcance de las pruebas](registro-subfases.md).
