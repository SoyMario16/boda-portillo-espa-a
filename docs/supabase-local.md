# Supabase local

La subfase 3.1 usa la CLI 3.6.0 fijada en el repositorio, Docker y PostgreSQL 17. El proyecto local se llama `boda-portillo-espa-a`. La API usa el puerto 54321 y PostgreSQL el 54322. Las fechas de prueba corresponden a un evento ficticio de 2030.

Desde 6.1 el registro público está deshabilitado y se admite TOTP. Para releer la configuración local tras actualizar, usa `npx supabase stop` conservando los datos, el comando de inicio de abajo y `npx supabase migration up --local`. Para actualizar una base existente omite el reset. La membresía exige [sesión vigente](acceso-admin.md).

## Inicio y reinicio

Desde la raíz del repositorio, con las dependencias instaladas y Docker en ejecución:

```bash
npx supabase start -x realtime,storage-api,imgproxy,mailpit,studio,edge-runtime,logflare,vector,supavisor
npx supabase db reset
npx supabase test db
```

El reinicio descarta los datos del proyecto local y reaplica las migraciones y `supabase/seed.sql`. Úsalo con la base desechable de desarrollo. El seed crea un evento y dos invitaciones sintéticas, con hashes de relleno que no se derivan de enlaces. Versiona cambios del esquema mediante nuevas migraciones.

`npx supabase stop` detiene los servicios y conserva los datos locales.

Si Docker no está disponible, se puede usar un proyecto Supabase de pruebas creado específicamente para este repositorio, previa autorización. Comprueba su referencia y que esté libre de datos reales antes de aplicar las migraciones, cargar el seed y ejecutar las mismas pruebas contra su conexión de pruebas. Guarda las credenciales de esa conexión fuera del repositorio y de los logs.

## Modelo y permisos

- `events` almacena los instantes como `timestamptz`. PostgreSQL opera en UTC y la zona de presentación registrada para el evento es `America/Guatemala`. Las fechas pueden omitirse durante la preparación.
- `invitations` guarda el cupo positivo y un hash único de 64 caracteres hexadecimales. `rsvps` limita cada invitación a una respuesta vigente. Pendiente usa conteo nulo, rechazo usa cero y confirmación usa un entero positivo dentro del cupo.
- La confirmación y una reducción de pases se serializan al modificar la misma fila de invitación. Si dejan un conteo superior al cupo, PostgreSQL rechaza la operación. Con aislamiento de instantánea, una escritura concurrente puede requerir reintentar la transacción completa tras el error `40001`.
- Una sesión autenticada necesita membresía en el evento para leer datos. Tanto `admin` como `operator` pueden consultar invitaciones y respuestas de los eventos asignados. La lectura del historial queda reservada a `admin`. Las consultas autenticadas de invitaciones deben seleccionar columnas individuales porque `token_hash` está reservado al servidor.
- Los permisos del rol de servidor permiten modificar respuestas y añadir historial. Los clientes anónimos y las sesiones autenticadas carecen de permisos de escritura. Las membresías se aprovisionan con una cuenta de mantenimiento.

## Verificación

`supabase test db` ejecuta las pruebas pgTAP con datos sintéticos en una transacción revertida. Comprueba el seed, UTC, claves foráneas, unicidad, combinaciones de estado y conteo, el límite de pases en ambas direcciones, los permisos para el historial y el aislamiento entre eventos. La prueba simula identidades de Supabase Auth sin crear cuentas de uso real.

Para regenerar los tipos, usa PowerShell 7:

```powershell
$types = npx supabase gen types typescript --schema public
if ($LASTEXITCODE -eq 0) {
  $types | Set-Content -Encoding utf8NoBOM src/types/database.ts
  npm exec --offline -- prettier --no-config --no-semi --single-quote --write src/types/database.ts
}
```

[CLI de Supabase](https://supabase.com/docs/guides/local-development/cli/getting-started) · [Pruebas pgTAP](https://supabase.com/docs/guides/local-development/testing/pgtap-extended) · [Generación de tipos](https://supabase.com/docs/guides/api/rest/generating-types)
