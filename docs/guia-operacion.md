# 6.3 · Guía de asistencia y reporte

Rama `feature/fase-6-3-asistencia` desde `develop` en `7b67de4`. Aprobada por Mario Palma el 14 de diciembre de 2026 para RF-05, RF-07, RF-08 y RF-18.

## Responsables desde 8.2

Mario Palma entrega personalmente a los novios el [CSV de invitaciones](entrega.md). Dorita España comunica a Mario Palma por privado el grupo, la decisión y el total recibido por WhatsApp. Mario Palma registra cada respuesta con su cuenta y atiende discrepancias siguiendo los pasos de esta guía.

Para enviar el listado de confirmados, actualiza el panel y descarga el CSV del evento. Trabaja sobre una copia privada. Selecciona solo los confirmados, comprueba las revisiones pendientes y concilia grupos y asistentes con el panel. Conserva únicamente el nombre de presentación y los asistentes vigentes para los novios. Incluye la fecha de corte y avisa si hay casos en revisión. El filtro de pantalla no limita la descarga. Nunca adjuntes el lote de enlaces a este reporte.

## Acceso y revisión

Inicia sesión en `/admin/login` con tu cuenta personal de administrador. Usa «Invitaciones y pases» para gestionar grupos y enlaces. En «Asistencia y reporte» puedes registrar respuestas, resolver discrepancias, consultar el historial y descargar el CSV. Las dos secciones comparten la sesión. Solo se admite el perfil admin del evento. [Permisos aprobados](adr/004-administrador-unico.md).

En la prueba local hay cuatro grupos sintéticos con 14 pases. Dos grupos confirmaron tres personas en total, uno declinó y uno está pendiente. El filtro «En revisión» muestra una familia que confirmó dos personas por web y propuso tres por WhatsApp. Si se verifica y sustituye la respuesta, el total pasa de tres a cuatro personas y siguen siendo dos grupos confirmados. Si se conserva, quedan tres personas. Las acciones cambian la base local de prueba.

[Vista móvil](../artifacts/visual-review/phase-6/6.3/mobile.jpg) · [Vista del administrador](../artifacts/visual-review/phase-6/6.3/admin.jpg)

## Registro por WhatsApp

1. Pulsa «Actualizar datos». Busca por nombre o código y comprueba el contacto conocido, el grupo y sus pases. Si hay homónimos, aclara a qué invitación corresponde el mensaje. Evita pedir o copiar el enlace privado.
2. Abre el grupo. Selecciona «Asistirá» e indica el total de personas, incluyendo a quien responde y a cada niño. Selecciona «No asistirá» para registrar cero. Nunca sumes la cantidad del mensaje a la que ya aparece en pantalla.
3. Pulsa «Registrar respuesta». Un registro coincidente mantiene la versión y el canal original. Una discrepancia deja la propuesta en revisión y conserva la respuesta vigente. Si falla la conexión, actualiza antes de repetir.
4. Verifica con la familia la respuesta exacta. Si ratifica la actual, pulsa «Conservar respuesta actual». Si confirma expresamente la propuesta, pulsa «Sustituir tras verificar». Lee la cantidad del diálogo antes de aceptar. La confirmación del diálogo es la declaración del administrador. No se guardan mensajes ni se verifica automáticamente la conversación.
5. Si cambió la versión, comprueba de nuevo el estado y registra la propuesta actualizada si sigue vigente. Atiende cada propuesta por separado. Una propuesta que ahora exceda el cupo requiere aclaración con administración. No amplíes pases sin autorización.
6. Se acepta hasta el 5 de enero de 2027 inclusive en Guatemala. El 6 a las 00:00 el registro queda cerrado, incluidas revisiones pendientes. No hay autorización para excepciones. Ante una solicitud tardía, remítela al responsable sin modificar la base. La revocación del enlace bloquea el registro y conserva la asistencia vigente. Cierra sesión al terminar.

## Auditoría y conciliación

El panel cuenta una fila por invitación del evento, incluidas las revocadas. Pendientes, confirmados y declinados suman el total de grupos. «En revisión» es un indicador superpuesto. Los pases suman los cupos y las personas confirmadas suman únicamente las cantidades vigentes confirmadas.

Administración puede abrir el grupo para ver fecha local, canal y respuesta anterior y nueva. El historial conserva el identificador de cuenta en cambios manuales y la interfaz muestra los primeros ocho caracteres. Las coincidencias y la conservación de la respuesta no generan cambios de asistencia ni entradas nuevas de historial. La cola conserva las propuestas pendientes. [Contrato de conciliación](operacion-rsvp.md).

## CSV general para los clientes

En «Invitaciones y pases», pulsa «Descargar CSV general». Incluye todos los grupos activos del evento, independientemente del filtro. Cada fila contiene el nombre, los pases y el enlace privado.

Si aparecen grupos sin copia cifrada, comprueba sus nombres. «Cancelar» conserva todos los enlaces. «Confirmar reemisión y descargar» invalida solo los enlaces de esos grupos y conserva sus respuestas. Si ya se habían enviado, entrega los nuevos a los destinatarios afectados. Tras una interrupción, vuelve a descargar y verifica el estado antes de repetir una reemisión. Las siguientes descargas conservan los enlaces hasta que los revoques o reemitas.

Comparte `invitaciones-y-pases.csv` únicamente por un canal privado con los clientes autorizados. El archivo descargado se puede leer sin contraseña. Indícales que envíen a cada familia exclusivamente el enlace de su fila. Verifica el dominio público antes de entregar. Los enlaces de localhost solo funcionan en el equipo de prueba. [Decisión de cifrado](adr/005-entrega-general.md) · [Vista previa ficticia](../artifacts/visual-review/phase-6/6.3/csv-general.jpg).

## Exportación y respaldo

1. Actualiza los datos y revisa las discrepancias. En administración pulsa «Descargar CSV del evento». La descarga consulta el evento completo en ese instante, independientemente de los filtros. Si hubo cambios durante la revisión, actualiza y vuelve a contrastar.
2. Importa el archivo en UTF-8 con separador coma. Comprueba una fila por grupo, los estados, la suma de pases y el total de asistentes. Un campo vacío de asistentes significa pendiente y cero significa declinado. El informe incluye grupo, pases, estado, asistentes, canal e indicador de revisión. No contiene enlaces, credenciales, hashes, identificadores ni historial.
3. Guarda una copia fechada en el almacenamiento privado cifrado que autorice el custodio. Comprueba que se pueda abrir y conciliar. Restringe el acceso a personal autorizado y elimina las descargas temporales conforme a la política aprobada. No adjuntes el CSV a incidencias, chats públicos o Git. El CSV permite verificar asistencia. Para restaurar la base y el historial se requiere un respaldo separado del proyecto, con autorización y prueba de recuperación. La custodia y retención reales siguen pendientes en DP-03 y DP-12.

## Criterios y evidencia

| Criterio | Resultado local |
| --- | --- |
| Un solo RSVP por grupo e historial explicable | [Pruebas SSR](../tests/preview/admin-ssr.spec.ts) de coincidencia, propuesta, sustitución, versión obsoleta y actor. La transacción de 5.3 sigue validando cupo, evento, canal y cierre. |
| Totales conciliados y CSV protegido | [Pruebas SQL](../supabase/tests/database/attendance.test.sql) comparan las sumas del informe con las tablas. [Unitarias](../tests/unit/attendance.test.ts) cubren fórmulas, comillas, saltos de línea, revocación y múltiples propuestas. |
| Registro operativo con autorización | Se verificaron el acceso exclusivo de administración, el origen de escritura, el historial, el reporte y el corte. Pendientes la autorización de cuentas reales y la validación del destino de WhatsApp. |

La [migración de lectura](../supabase/migrations/20261214050000_attendance_snapshot.sql) obtiene una instantánea por evento solo para el servidor. El endpoint de registro toma el actor de la sesión. El CSV se genera al solicitarlo y se entrega como adjunto privado sin caché. [Registro de comprobaciones](registro-subfases.md).
