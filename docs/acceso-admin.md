# Subfase 6.1 · Acceso administrativo

Aprobada por Mario Palma el 14 de diciembre de 2026 para integrar en `develop`. Rama `feature/fase-6-1-auth-admin`, desde `develop` en `b557903`. RF-18 y seguridad transversal. La aprobación de DP-09 se documenta en el [ADR-003](adr/003-acceso-administrativo.md).

## Cómo revisar

Abre `/admin` en la vista local. Sin sesión llegarás a `/admin/login`. Introduce el correo y la contraseña sintéticos entregados por separado. Deja vacío el código para esta cuenta sin segundo factor. Comprueba que el panel muestra el rol de operador. Cierra la sesión y vuelve a abrir `/admin`. El formulario debe reaparecer.

[Acceso móvil](../artifacts/visual-review/phase-6/6.1/390-login.jpg) · [Panel móvil](../artifacts/visual-review/phase-6/6.1/390-panel.jpg) · [Acceso de escritorio](../artifacts/visual-review/phase-6/6.1/1280-login.jpg) · [Panel de escritorio](../artifacts/visual-review/phase-6/6.1/1280-panel.jpg)

## Alcance y verificación

| Criterio | Resultado local |
| --- | --- |
| Sesión y autorización por evento | Verificado. La sesión anónima, caducada, cerrada, sin membresía o con acceso solo a otro evento queda sin acceso al panel. RLS protege la lectura directa. Se probaron retirada de permiso y cambio de rol con la misma cookie. |
| Registro privado y permisos de servidor | Verificado. Altas públicas deshabilitadas en Auth local. Sin ruta de alta. El servidor usa el evento configurado y el rol de la base. Los parámetros y flags del navegador no otorgan permisos. |
| Acceso mínimo para pruebas | Verificado con cuentas sintéticas. Inicio, estado y cierre de sesión. No se habilitaron cuentas reales, gestión, importación, registro de respuestas ni exportación. |

El administrador podrá gestionar y exportar. El operador podrá registrar respuestas. Ambos mantienen las lecturas por evento de 3.1 y el historial sigue reservado al administrador. La política de permisos de la aplicación se prueba por separado. La [6.2](gestion-invitaciones.md) habilita las rutas de invitaciones para administradores. En 6.3 cada nueva ruta deberá declarar método y permiso, comprobar el ámbito del recurso y revalidar la operación al escribir. El control actual deniega las rutas que no estén expresamente habilitadas.

## Seguridad y operación

- Configurar `SITE_URL`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `INVITATION_EVENT_ID` e `INVITATION_RATE_LIMIT_SECRET` en el entorno de servidor. Usar HTTPS salvo en loopback local. El cliente SSR consulta la membresía bajo RLS con la sesión del usuario. La clave privilegiada del control de acceso solo consume el contador persistente.
- Los formularios de inicio y cierre requieren POST y origen exacto. Se mantienen tres contadores separados por IP seudonimizada para inicio, cierre y lecturas, con 30 solicitudes por minuto cada uno. Respuestas privadas sin almacenamiento en navegador ni CDN. Cookies HttpOnly y SameSite Strict, con Secure y prefijo __Host- en HTTPS.
- La [migración](../supabase/migrations/20261214030000_admin_sessions.sql) restringe la lectura de membresías a sesiones de Auth vigentes durante un máximo absoluto de ocho horas desde su creación. Se comprueban usuario, identificador de sesión, caducidad y nivel adicional cuando hay factor verificado. El cierre revoca la sesión actual. La función privada solo devuelve un booleano y necesita permisos para leer el esquema Auth.
- Para habilitar una cuenta se requerirá autorización, alta privada en Supabase Auth y asignación explícita en `event_admins` por mantenimiento. Si hay TOTP verificado se exige el código. El alta del factor no forma parte del panel. Antes de publicar, replicar la configuración en el entorno autorizado, aplicar la migración, verificar la línea de operación y validar el segundo factor con un dispositivo. No se modificó ningún proyecto remoto.

## Cambios y pruebas

Se añadieron `src/domain/admin.ts`, `src/env.d.ts`, `src/server/auth/{guard,session}.ts`, `src/layouts/Admin.astro`, las páginas de `src/pages/admin/` y los endpoints de `src/pages/api/admin/`. Se modificaron el middleware, la configuración de Supabase, la prueba SQL del modelo y la configuración de Playwright. Se actualizaron los documentos de requisitos, contenido, decisiones, Supabase local, trazabilidad y registro. Sin dependencias nuevas ni cambios al lockfile.

- [Permisos unitarios](../tests/unit/admin.test.ts) y [sesión SSR](../tests/preview/admin-ssr.spec.ts). Las pruebas de administración usan la función Netlify compilada, Docker y Supabase local en el puerto 54321. Se requiere un origen HTTPS de prueba y las variables de servidor. El proyecto de Playwright usa un evento propio, genera la cuenta y la retira al terminar.
- [Pruebas de base de datos](../supabase/tests/database/event_model.test.sql). Los conteos del seed se limitan al evento ficticio correspondiente para preservar otros grupos de prueba. Las sesiones y factores SQL se revierten al terminar.
- [Registro de comandos, incidencias y resultados](registro-subfases.md). Las pruebas de nivel de autenticación usan factores y claims sintéticos. No se verificó el ciclo de alta y validación con un autenticador físico.
