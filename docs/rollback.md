# Recuperación y reversión · 8.1

## Separación de respaldos en 8.2

El ejecutor conserva pruebas como destino por defecto. Para producción, usar explícitamente `--production` después del modo del ejecutor y `-Production` en el instalador. La tarea, carpeta del perfil local, rol de lectura, origen de base y material de cifrado se separan por entorno. El ejecutor requiere el UUID del evento en `evento.txt` dentro de `Boda82-Produccion` bajo LocalAppData, y comprueba que sea el único evento y tenga el slug `mario-dorita-2027`.

Tras autorizar la custodia, preparar una sola vez con `node scripts/backup-preview.mjs prepare --production`. Mantener la salida de `provision --production` en un canal privado porque contiene el verificador del rol. Validar el certificado raíz y los privilegios antes de ejecutar `backup --production` y `verify --production`. Comprobar la restauración aislada antes de instalar la tarea y repetir después de importar. Conservar aparte la clave de entrega del servidor. El respaldo de tablas no recupera contraseñas ni sesiones de Auth.

## Evidencia del 15/12/2026

Con Docker y Supabase local en marcha, ejecutar `node scripts/rehearse-recovery.mjs`. El [ensayo](../scripts/rehearse-recovery.mjs) lee únicamente la definición del esquema Auth local. Inicia un clúster nuevo de PostgreSQL 17 en un contenedor sin red, con trabajo en memoria y sin montar los datos de la instalación. Usa roles de prueba y dos bases independientes.

1. Aplicó las once migraciones en orden a la base de origen, desde `20261212235500` hasta `20261214070000`. Cargó el seed sintético de dos familias con seis pases y registró un RSVP de dos personas.
2. Generó una copia lógica en formato personalizado con pg_dump y la restauró con pg_restore en una transacción separada. Comprobó totales, versión, historial, RLS y restricciones sobre invitaciones y huellas.
3. La base restaurada rechazó tres personas para dos pases y permitió una edición válida. Después aceptó 150 respuestas de grupos adicionales y sus 150 reintentos conservando 150 filas vigentes y 150 entradas de historial.

Resultado correcto. La copia temporal desaparece al finalizar. No existe respaldo de producción en el repositorio. No se ensayaron usuarios reales, sesiones, material criptográfico del titular, restauración administrada ni tiempos de recuperación del proveedor.

## Recuperación en boda-pruebas · 15/12/2026

Con autorización de Mario Palma se ensayó una restauración lógica en el propio proyecto de pruebas, dentro de una transacción con aislamiento de lectura repetible. El panel de Backups confirmó que Free no incluye copias administradas. No se cambió de plan.

Para repetir con el estado del piloto, generar el SQL mediante `node scripts/preview-recovery.mjs` y revisar el [generador](../scripts/preview-recovery.mjs). Ejecutar el lote completo solo en el editor de boda-pruebas. Requiere el evento sintético de revisión, dos grupos, la confirmación inicial de dos asistentes de la familia A, plazo abierto, once migraciones y ninguna membresía activa. El lote termina en ROLLBACK. No ejecutar fragmentos ni cambiar la terminación.

- Se copiaron las nueve tablas en una tabla temporal JSONB. Se recrearon los dos esquemas de aplicación con nombres independientes a partir de las migraciones locales y se restauraron filas respetando las dependencias.
- Coincidieron los nueve conjuntos de filas antes de editar. Se comprobaron RLS, permisos de lectura de invitaciones, protección de huellas y acceso a la función de asistencia. La copia rechazó tres asistentes para dos pases y admitió una edición de dos a uno. El historial pasó de una a dos entradas solo en la copia.
- Una consulta posterior confirmó cero esquemas de ensayo, dos grupos, seis pases, dos asistentes, una entrada de historial, cero sesiones y cero membresías. Los enlaces de prueba conservaron sus estados. Se repitió también el ensayo aislado de Docker con resultado correcto.

**Límite de la evidencia.** La copia temporal desapareció al revertir. El ejercicio comparte servidor y referencias a Auth con el origen. No prueba una pérdida completa del proyecto, la recuperación de identidades ni la restitución de claves de entrega. La prueba externa posterior cubre la recuperación independiente de los datos sintéticos de aplicación.

## Copia externa automatizada de pruebas · 15/12/2026

Mario Palma autorizó la custodia con su perfil de Windows, ejecución diaria a las 19:00 de Guatemala y conservación sin borrado automático. Solo aplica a boda-pruebas. El directorio local es `%LOCALAPPDATA%\Boda81-Pruebas`, fuera de Git y del proyecto alojado. El subdirectorio copias contiene archivos .gcm. No usar esta instalación en producción.

### Alcance y garantías

- [Ejecutor](../scripts/backup-preview.mjs) con destino fijo, pooler de sesión con TLS verify-full, certificado raíz de Supabase verificado por huella y credencial SCRAM de solo lectura. Se instaló un rol sin bypass de RLS ni privilegios administrativos y políticas SELECT exclusivas para sus nueve tablas y versiones de migración. No se concedieron permisos sobre Auth. El primer intento falló al verificar Auth por nombre. Se corrigió la consulta usando el catálogo y sin ampliar permisos.
- Cada ejecución lee una instantánea de las nueve tablas en una transacción de solo lectura, comprueba evento, permisos y versiones, e incluye las once migraciones locales y la definición local de Auth. No es una copia de las configuraciones gestionadas por Supabase. La estructura de instalación debe revisarse cuando cambien las migraciones. El lector y sus políticas se vuelven a provisionar por separado en caso de pérdida del proyecto.
- La contraseña y la clave aleatoria de 256 bits se protegen con DPAPI CurrentUser en custodia.dpapi. AES-256-GCM autentica cabecera y contenido con nonce aleatorio. Una copia solo pasa de .partial a .gcm tras descifrarla y comparar todas las filas en PostgreSQL 17 temporal sin red. Los archivos previos se conservan. No usar un .partial como respaldo verificado.
- La restauración crea referencias de identidad por UUID cuando se necesitan para integridad referencial. Excluye cuentas operativas, contraseñas, sesiones, factores Auth y secretos de Netlify. Los grupos del ensayo no tienen enlaces cifrados de entrega. La clave de entrega y la recuperación de administradores necesitan custodia separada.
- Las copias sobreviven a la pérdida de Supabase mientras se conserve el equipo, el perfil y la custodia DPAPI. Perder el equipo o el perfil puede impedir recuperar las copias. Cualquier proceso que controle ese usuario podría acceder a ellas. Acordar una segunda custodia independiente antes de usar datos reales.

### Operación

La preparación inicial se realizó una vez con Node 24, Docker Desktop y la imagen local de Supabase PostgreSQL 17.12. El modo prepare obtiene solo la definición de Auth local y genera la custodia. El modo provision emite SQL privado con un verificador SCRAM para el editor del proyecto de pruebas. No guardar la salida en registros. Se instaló root.crt desde el certificado público de Supabase comprobado contra la huella del ejecutor. [Instalador](../scripts/install-preview-backup.ps1) copia el ejecutor fuera de la rama de trabajo. No reemplaza una tarea ni una versión existente.

La tarea Boda-Pruebas-Backup81 usa el perfil interactivo sin elevación. Requiere sesión iniciada, Docker Desktop activo, la imagen local disponible, Node y conexión al proyecto. StartWhenAvailable permite recuperar horarios omitidos. Se configuraron tres reintentos con intervalos de 15 minutos. No enciende el equipo. Verificar periódicamente espacio libre, último resultado y fecha del último .gcm. Si falla, conservar los archivos existentes, revisar conectividad, Docker y migraciones y reintentar. No hay alertas externas.

```powershell
Get-ScheduledTaskInfo -TaskName 'Boda-Pruebas-Backup81'
node "$env:LOCALAPPDATA\Boda81-Pruebas\backup-preview.mjs" verify
```

El modo verify restaura la copia más reciente sin conectarse al servidor remoto. La prueba manual y la ejecución iniciada desde el Programador generaron dos copias. Ambas se restauraron de nuevo con verify. Último código del Programador 0. Nueve tablas iguales, dos grupos, seis pases, dos asistentes y una entrada de historial. El [control criptográfico](../scripts/check-backup-crypto.mjs) pasó con node --test scripts/check-backup-crypto.mjs y cubrió clave errónea, truncamiento, alteración de cabecera, nonce, contenido y etiqueta. Falta observar la primera ejecución por horario.

## Respaldo antes de activar

Mario debe designar custodio, personal de guardia, destino cifrado fuera del proyecto, plazo de conservación y pérdida y demora máximas aceptables. Como propuesta, copiar antes de cada cambio y al menos a diario durante el RSVP. Si perder un día de respuestas es inaceptable, acordar mayor frecuencia o recuperación a un instante antes de distribuir. Comprobar límites del plan en [copias de Supabase](https://supabase.com/docs/guides/platform/backups).

- Registrar de forma privada proyecto, fecha UTC, versión de PostgreSQL, migración, identificador de copia y suma de integridad. Incluir estructura, permisos y datos de `public` y `wedding_private`, relaciones con Auth y procedimiento autorizado de recuperación de identidades. Verificar explícitamente el alcance del respaldo del proveedor. El CSV no preserva las relaciones ni el historial.
- Custodiar por separado la clave de entrega correspondiente a la copia. Sin ella los enlaces cifrados no se pueden recuperar. Guardar las referencias de configuración de Functions en el gestor autorizado. No adjuntar copias, credenciales ni huellas de invitación a CI, Git o tickets.
- Restaurar en destino aislado autorizado sin salidas a mensajería ni acceso de previews. Verificar versiones, roles, sesiones, políticas, invitaciones activas y revocadas, sumas de pases y respuestas, discrepancias, historial y recuperación de enlaces con grupos de control. No copiar datos reales a desarrollo. Registrar tiempos, desviaciones y aprobación del custodio. Si no se puede demostrar, bloquear publicación.

## Incidente

Suspender distribución y cambios si existe pérdida de integridad. Registrar solo hora, versión y síntomas. Con autorización, bloquear la publicación automática y [republicar el despliegue estable disponible](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) cuya compatibilidad con el esquema y las claves se haya comprobado. Si no hay versión previa, mantener el sitio fuera de servicio hasta corregir el fallo.

La reversión del código conserva Supabase. No deshacer migraciones aplicadas. Para cambios futuros mantener primero compatibilidad con ambas versiones mediante ampliaciones aditivas. Si se corrompieron datos, preservar el estado actual, restaurar por separado y conciliar respuestas posteriores antes de autorizar el cambio de destino. No sobrescribir el original ni rotar enlaces en lote. En caso de filtración, aislar, evaluar alcance y solicitar autorización de revocación específica. Repetir la [prueba de humo](operacion.md) antes de reanudar.
