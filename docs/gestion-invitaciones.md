# 6.2 · Invitaciones, pases y emisión privada

Aprobada por Mario Palma el 14 de diciembre de 2026 para integrar en `develop`. Rama `feature/fase-6-2-invitaciones`, desde `develop` en `0a7bfab`. RF-05, RF-06, RF-09 y RF-18.

## Prueba guiada

1. Entra por `/admin/login` con el acceso sintético de administrador entregado por separado. El rol de operador de respuestas queda excluido de la gestión de grupos según [DP-09](adr/004-administrador-unico.md).
2. Prueba un alta individual o selecciona «Importar CSV» con el [ejemplo ficticio](../artifacts/visual-review/phase-6/6.2/grupos-sinteticos.csv). La vista previa debe mostrar tres grupos y nueve pases. Cada niño ocupa un pase.
3. Comprueba los nombres repetidos. Si son familias distintas, marca la casilla antes de emitir. Para diferenciarlas en la entrega conviene usar nombres de presentación inequívocos. No se fusionan filas ni se actualiza un grupo por coincidencia de nombre.
4. En «Entrega privada» descarga el archivo antes de cerrar. Contiene nombres, pases y enlaces en el orden de entrada. Cada enlace permite acceder a una invitación y debe custodiarse como credencial. Guarda el archivo fuera del repositorio y entrega solo el enlace correspondiente a cada grupo. En la prueba no envíes mensajes.
5. Abre un enlace sintético y confirma asistentes. Intenta bajar el cupo por debajo del total confirmado. Revoca el enlace y comprueba que deja de abrir. Reemite, descarga el nuevo enlace y verifica que conserva el RSVP.
6. Si se pierde la respuesta de red, actualiza la lista y comprueba los grupos. Una solicitud repetida con la misma vista previa queda bloqueada. Si ya se crearon los grupos, usa el [CSV general](guia-operacion.md#csv-general-para-los-clientes) para recuperar los enlaces disponibles.

[Vista móvil](../artifacts/visual-review/phase-6/6.2/390-preview.jpg) · [Entrega](../artifacts/visual-review/phase-6/6.2/390-entrega.jpg) · [Escritorio](../artifacts/visual-review/phase-6/6.2/1280-preview.jpg)

## Formato y decisiones técnicas

CSV UTF-8 con cabecera exacta `display_name,reserved_passes`. Se admite BOM, comas en campos entrecomillados y comillas dobles escapadas. Un registro por línea. Las líneas vacías intermedias, columnas extra, nombres vacíos, caracteres de control, enlaces y pases fuera de 1 a 2147483647 invalidan el lote. Se eligieron límites técnicos de 160 caracteres para nombres, 500 filas por carga y 256 KiB en el selector. El servidor limita el texto a 262144 unidades y el cuerpo JSON a 1 MiB. Para listas mayores, dividir por lotes. Las coincidencias ignoran espacios repetidos, mayúsculas y acentos.

- El servidor valida el método, origen de mutaciones, sesión, rol y evento. Mantiene límites persistentes, caché privada y una lista explícita de rutas. GET y POST en `/api/admin/invitations` permiten listar, previsualizar y emitir. PATCH en `/api/admin/invitations/[id]` permite editar, revocar o reemitir. La reemisión reactiva un grupo revocado con un token distinto. Los cambios de cupo conservan el control transaccional de 3.1.
- La previsualización firma el contenido, el administrador, el evento y su revisión. Se recalcula al confirmar. El identificador de lote usa HMAC sobre las filas normalizadas sin importar el orden. Si se rota la clave del limitador, las firmas anteriores pierden validez y el historial de lotes deja de coincidir por huella. Se conserva la comparación por nombres.
- La [migración](../supabase/migrations/20261214040000_manage_invitations.sql) crea un registro de operaciones sin nombres, URL ni credenciales de invitación. La RPC solo permite al rol de servicio ejecutar cambios. Usa privilegios del propietario con búsqueda de esquemas restringida para bloquear la membresía sin dar al servicio permisos de edición de roles. Serializa el evento y comprueba la revisión. Un cambio concurrente requiere actualizar y repetir la revisión.
- Se reutilizan el generador criptográfico, el hash y el origen de 3.2. Desde el [ADR-005](adr/005-entrega-general.md), el administrador también puede recuperarlos en la entrega general. El CSV privado escapa comillas y neutraliza fórmulas. El listado usa campos explícitos sin token ni hash. No se registra el cuerpo de emisión en la aplicación. La inspección de logs alojados y el reporte estándar quedan pendientes en sus respectivas etapas.

## Criterios y evidencia

| Criterio | Resultado local |
| --- | --- |
| Validación sin altas parciales y reintentos seguros | [Unitarias](../tests/unit/import.test.ts), [SQL](../supabase/tests/database/manage.test.sql) y [SSR](../tests/preview/admin-ssr.spec.ts) verifican errores, colisión, lote repetido y dos confirmaciones simultáneas. |
| Rotación conserva asistencia e invalida el enlace anterior | SSR comprueba la consulta anterior y posterior, el rechazo de reducción indebida y la conservación de versión y asistentes. |
| Emisión privada para personal autorizado | SSR comprueba rol, cabeceras y lista sin credenciales. Chromium comprueba la descarga sintética. La operación de WhatsApp y el reporte pertenecen a 6.3. |

Quedan abiertos DP-03 y DP-12. La vigencia del evento sintético es exclusivamente de prueba. No se importó ninguna lista real ni se modificó producción. [Registro de pruebas](registro-subfases.md).
