# Ruta SSR privada

`GET /i/[token]` renderiza en el servidor y usa el servicio de invitaciones con el evento configurado en `INVITATION_EVENT_ID`. El HTML muestra el nombre y los pases. Cuando la confirmación está habilitada, `resolve_invitation_with_rsvp` reutiliza la validación de `resolve_invitation` y agrega estado, total de asistentes, versión, plazo y permiso de edición. El navegador obtiene la credencial de la ruta al enviar. La política de contenido permite conectar al mismo origen y bloquea los envíos HTML tradicionales. La ruta sigue mostrando la información después del cierre de RSVP mientras el enlace esté vigente. La portada técnica es genérica.

| Solicitud | Resultado |
| --- | --- |
| Enlace válido | HTTP 200 con nombre y pases del grupo |
| Enlace incorrecto, revocado, caducado o ajeno al evento | HTTP 404 con el mismo mensaje genérico |
| Límite de acceso alcanzado | HTTP 429 con `Retry-After: 60` |
| Integración sin configurar o temporalmente indisponible | HTTP 503 con un mensaje genérico |
| Método distinto de GET o HEAD | HTTP 405 |

La ruta aplica `Cache-Control: private, no-store`, `CDN-Cache-Control: no-store` y `Netlify-CDN-Cache-Control: no-store`. También aplica `X-Robots-Tag: noindex, nofollow` y `Referrer-Policy: no-referrer`. La política de contenido permite scripts del mismo origen en la respuesta válida para abrir el sobre. Bloquea scripts en línea, formularios y recursos de otros orígenes. Las vistas previas de mensajería reciben metadatos genéricos. Cuando se configura un origen HTTPS, Open Graph apunta a la portada y a la gráfica de boda aprobada. [Precedencia de caché en Netlify](https://docs.netlify.com/build/caching/caching-overview/#header-precedence)

## Verificación local

Usa un Supabase local desechable con las migraciones y el seed de la [guía de arranque](supabase-local.md). En una terminal de pruebas, captura las variables sin imprimir las claves. El navegador de Playwright debe estar instalado. La suite crea dos familias ficticias, un enlace revocado y un RSVP de prueba. Sirve el artefacto de Netlify a través de un servidor de prueba en loopback.

```powershell
$local = (npx supabase status -o json) -join "`n" | ConvertFrom-Json
$env:SUPABASE_URL = $local.API_URL
$env:SUPABASE_SECRET_KEY = if ($local.SECRET_KEY) { $local.SECRET_KEY } else { $local.SERVICE_ROLE_KEY }
$env:INVITATION_EVENT_ID = [guid]::NewGuid().ToString()
$env:INVITATION_RATE_LIMIT_SECRET = node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('base64url'))"
$env:SITE_URL = 'https://invitacion.example'
npm run build
npm exec -- playwright test --config playwright.invitation.config.ts
```

La prueba cubre navegación alternada, recarga, vista previa de mensajería y ausencia de cambios en el RSVP. También inspecciona los recursos públicos del build y la salida de la función empaquetada. Para recuperar el seed limpio, usa `npx supabase db reset` en el mismo entorno de prueba.

## CDN y retención

La verificación local comprueba el artefacto SSR, sus cabeceras y la salida de la aplicación. La comprobación del CDN, la vista previa alojada y la retención efectiva queda pendiente de acceso a un Deploy Preview autorizado. Netlify Observability puede mostrar la URL de la petición, que en esta ruta contiene la credencial. Los logs de Functions y los de solicitudes tienen retenciones distintas que dependen del plan y del servicio. [Observability](https://docs.netlify.com/manage/monitoring/observability/overview/) · [Retención de Functions](https://docs.netlify.com/build/functions/logs/#log-retention-and-limits)

En la revisión del hosting, usa dos enlaces de corta vigencia de un evento ficticio. Alterna ambos, comprueba el estado de caché y revisa las vistas de tráfico, Functions y cualquier destino de exportación configurado. Registra qué conserva cada sistema, quién tiene acceso y su plazo efectivo sin copiar rutas completas. Mantén el acceso a los logs limitado al personal autorizado durante el menor periodo disponible y excluye o redacta la ruta privada en las exportaciones que admitan ese control. Mantén desactivado el registro de depuración del framework en el entorno alojado. Si una URL se divulga, rota el enlace. La revisión con datos ficticios debe completarse antes de emitir enlaces reales. [Log Drains](https://docs.netlify.com/manage/monitoring/log-drains/)
