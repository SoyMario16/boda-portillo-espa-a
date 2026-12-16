# 8.2 · Entrega privada de invitaciones

**Preparación en revisión, 15 de diciembre de 2026.** Mario Palma facilitó la lista en Excel. Se verificó el CSV local contra la hoja de detalle. Mario Palma confirmó los cupos de la hoja de detalle y los totales de 47 grupos y 127 pases. Este procedimiento no autoriza ninguna acción en producción. Revisar el [control de salida](checklist-release.md) antes de la carga.

## 1. Comprobar la lista sin subirla

1. Trabajar en una carpeta local privada fuera del repositorio y de las carpetas sincronizadas. Mantener fotos y CSV fuera de pruebas, Git, incidencias y registros. Evitar capturas con invitados o enlaces.
2. Transcribir una fila por invitación, con el nombre tal como aparecerá y el cupo total, incluidos los niños. Comparar cada fila con el original y comprobar solapamientos entre fotos. Marcar en privado cualquier duda por página y fila. Pedir aclaración antes de completar nombres o cantidades ilegibles.
3. Guardar en UTF-8 con cabecera `display_name,reserved_passes`, separador coma y comillas dobles para nombres con comas. Duplicar comillas interiores. Usar de 1 a 500 filas y hasta 256 KiB por archivo. El nombre debe tener de 1 a 160 caracteres y los pases deben ser enteros positivos. Excluir teléfonos y notas.
4. Contar por separado las familias y la suma de pases del original. Acordar ambos totales con los novios, sin sustituirlos por la estimación anterior. Resolver duplicados y distinguir homónimos con nombres de presentación aprobados.

Desde la raíz del proyecto, con Node 24, se puede ensayar con el [ejemplo sintético](../tests/fixtures/grupos-sinteticos-8-2.csv).

```powershell
node scripts/validar-entrega.ts tests/fixtures/grupos-sinteticos-8-2.csv 2 4
```

Para la lista privada, sustituir el archivo y los dos números por la ruta privada, los grupos y los pases aprobados, en ese orden. El [validador](../scripts/validar-entrega.ts) solo lee archivos locales. Informa totales o errores sin imprimir nombres ni enlaces. En esta etapa se esperan cero enlaces revisados. Ante cualquier error, detenerse y volver al original.

## 2. Importar y conciliar tras la autorización

Requiere autorización explícita de producción y de importación, acceso de Mario Palma al evento correcto, origen HTTPS definitivo, custodia y recuperación probadas, política de conservación y vigencia acordada. El entorno de pruebas y su respaldo de Windows solo cubren datos sintéticos.

1. Para la primera carga en un lote, comprobar que el evento está vacío. Si hay grupos previos o se interrumpe la emisión, actualizar la lista y conciliar el estado antes de reintentar. No repetir la carga a ciegas.
2. En `/admin/login`, ir a «Invitaciones y pases», «Importar CSV» y «Previsualizar». Contrastar filas, grupos y pases. Resolver coincidencias antes de continuar. Con la versión autorizada, pulsar «Confirmar y emitir enlaces» una sola vez.
3. En «Entrega privada», descargar el lote original y cerrar la entrega. Descargar el CSV general, que incluye todos los grupos activos incluso con filtros. Si se pide reemitir enlaces, detenerse para revisar el impacto con Mario Palma. Verificar los totales también en el panel.
4. Comparar los archivos originales sin reexportarlos desde una hoja de cálculo. El siguiente ejemplo utiliza un dominio ficticio y cifras de demostración. Sustituir rutas, totales y origen por los aprobados. El origen debe ir sin barra final.

```powershell
node scripts/validar-entrega.ts "C:\privado\lista-aprobada.csv" 2 4 https://evento.example "C:\privado\invitaciones-y-pases.csv" "C:\privado\entrega-privada.csv"
```

La comparación exige la lista completa en ambos archivos. Comprueba nombre, cupo, formato, origen y unicidad de cada enlace, y que el enlace de cada grupo coincida en ambas descargas aunque cambie el orden. Sin el último archivo solo verifica la estructura y la correspondencia de nombres y pases. No determina si un enlace sigue activo. Si hay diferencias, detener la entrega y aclararlas.

## 3. Piloto y entrega a los novios

1. Obtener autorización específica para un grupo real. Compartir únicamente su enlace por un canal privado verificado. Comprobar la vista previa genérica de WhatsApp, el destinatario al abrir, los pases y el formulario. Evitar validadores externos que reciban el enlace. Registrar solo una decisión auténtica de la familia y contrastarla con el panel. Si falta respuesta, dejar pendiente la validación. Ante discrepancias, aplicar la [guía de operación](guia-operacion.md).
2. El CSV descargado queda en texto claro. Proteger el archivo y su respaldo con el almacenamiento cifrado acordado, limitar el acceso y probar la apertura y la conciliación de la copia. Acordar custodia y eliminación de temporales según DP-12. Mantener separada la clave de recuperación.
3. Con el piloto aceptado y la distribución autorizada, Mario Palma entregará personalmente el CSV general protegido a los novios. Verificar destinatarios y confirmar recepción, apertura y totales. Comunicar la clave por separado. Los novios enviarán a cada familia únicamente el enlace de su fila, tras comprobar el contacto. Evitar chats grupales y envíos masivos.
4. Dorita España recibe los mensajes. Mario Palma los registra y envía a los novios el listado de confirmados sin enlaces. La [guía](guia-operacion.md) explica cómo evitar duplicados y preparar ese reporte.

## Incidentes y constancia

Los novios pueden comunicar incidencias a Mario Palma por el canal privado de entrega, indicando el problema sin reenviar el CSV. Acordar el contacto de soporte definitivo antes de repartir. Ante exposición o envío equivocado, parar el reparto, identificar los grupos afectados y solicitar autorización para revocar los enlaces comprometidos. Si se expuso el CSV, revisar el lote completo.

Para sustituir un enlace con autorización, comprobar grupo, cupo y respuesta, elegir «Reemitir enlace» y confirmar la invalidación del anterior. Comprobar que el anterior ya no abre, el nuevo corresponde al grupo y la respuesta sigue intacta. Renovar el CSV general y el respaldo, verificar las filas cambiadas contra la reemisión autorizada y retirar las copias obsoletas según el acuerdo. Avisar por privado solo a los afectados.

Registrar fecha y versión, autorización, totales aprobados, importados y activos, número de incidencias resueltas y pendientes, resultado del piloto, verificación del respaldo y acuse de recepción. Omitir fotos, nombres de invitados, rutas privadas, teléfonos, identificadores, enlaces, tokens y huellas. No marcar un paso como realizado sin evidencia.
