# Servicio de invitaciones

`InvitationService` emite, reemite y resuelve invitaciones para un evento explícito. `SupabaseInvitationRepository` conecta el servicio con Supabase usando una credencial de servidor. El adaptador que invoque las escrituras debe autorizar previamente al operador para ese evento. La ruta SSR y el panel tienen sus propias subfases.

## Emisión y consulta

- El token se genera en el servidor con 32 bytes aleatorios y se codifica en base64url canónico. El enlace usa el origen configurado en `SITE_URL` y la ruta `/i/<token>`. El servicio original solo devuelve el token al emitir o reemitir. El panel incorpora la [entrega general cifrada](adr/005-entrega-general.md) en 6.3. PostgreSQL almacena un SHA-256 único.
- La reemisión compara el hash anterior en la escritura atómica. Si dos operaciones parten del mismo hash, solo una obtiene un enlace. Una colisión de unicidad permite hasta tres intentos en total. La reemisión conserva el ID, los pases, el RSVP y su historial. Las invitaciones revocadas permanecen inactivas.
- La resolución exige un token canónico, una invitación activa en el evento solicitado y una caducidad posterior a la hora de PostgreSQL. Una caducidad sin definir mantiene el enlace indisponible. Una vez configurada, el cierre de RSVP puede haber pasado y la consulta sigue disponible hasta la caducidad. La fecha definitiva sigue pendiente en DP-12.
- El resultado válido contiene solo nombre del grupo y pases. Los formatos incorrectos, enlaces desconocidos, eventos distintos, revocaciones y caducidades devuelven el mismo resultado. La consulta de la invitación es de solo lectura. Los errores de persistencia se traducen a mensajes sin parámetros sensibles.

## Límite de acceso

La resolución consulta primero un límite persistente de 30 intentos por dirección de cliente y minuto fijo. El servidor pasa una dirección obtenida del contexto confiable de la plataforma y aplica HMAC-SHA-256 con `INVITATION_RATE_LIMIT_SECRET`, una clave de 32 bytes en base64url por entorno. El limitador guarda solo el identificador derivado y su contador en un esquema privado. El recuento es atómico entre instancias, las solicitudes eliminan ventanas antiguas en lotes y una indisponibilidad del limitador impide consultar la invitación. La ventana y el umbral son valores iniciales sujetos a validación en el entorno desplegado.

El acceso público HTTP y la revisión de los logs de la plataforma se comprueban en 3.3. Al conectar la ruta, suministra la dirección del cliente desde la integración del hosting y limita el registro de rutas que contienen credenciales. [Referencia de RPC de Supabase](https://supabase.com/docs/reference/javascript/rpc)

## Verificación local

Inicia un Supabase local desechable siguiendo la [guía de arranque](supabase-local.md#inicio-y-reinicio). El reinicio carga solo datos ficticios. Corre pgTAP antes de la integración porque las pruebas HTTP crean eventos y familias adicionales.

```powershell
npx supabase db reset
npx supabase test db
npm test

$local = (npx supabase status -o json) -join "`n" | ConvertFrom-Json
$env:TEST_SUPABASE_URL = $local.API_URL
$env:TEST_SUPABASE_SECRET_KEY = if ($local.SECRET_KEY) { $local.SECRET_KEY } else { $local.SERVICE_ROLE_KEY }
$env:TEST_SUPABASE_PUBLISHABLE_KEY = if ($local.PUBLISHABLE_KEY) { $local.PUBLISHABLE_KEY } else { $local.ANON_KEY }
npm exec -- vitest run --config vitest.integration.config.ts
Remove-Item Env:TEST_SUPABASE_URL,Env:TEST_SUPABASE_SECRET_KEY,Env:TEST_SUPABASE_PUBLISHABLE_KEY
```

Para recuperar el seed limpio tras las pruebas, ejecuta `npx supabase db reset` en el mismo entorno desechable.
