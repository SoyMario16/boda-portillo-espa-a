# 8.1 · Infraestructura y despliegue controlado

**15/12/2026 · Subfase aprobada por Mario Palma para integrar en develop. Producción bloqueada.** Rama `feature/fase-8-1-despliegue` desde [604faec](https://github.com/SoyMario16/boda-portillo-espa-a/commit/604faec412e27915415d18c4f41e4ef26104e11a). La [CI de la base](https://github.com/SoyMario16/boda-portillo-espa-a/actions/runs/49591796723) pasó. Mario Palma confirmó la aprobación editorial de ambos novios. Falta cerrar [R6](checklist-release.md) y autorizar por separado el despliegue del SHA final.

## Configuración propuesta

Conservar Astro SSR y Netlify Functions. Usar el [subdominio incluido](https://docs.netlify.com/manage/domains/domains-fundamentals/understand-domains/) con [HTTPS administrado](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/). Nombre sugerido sujeto a disponibilidad, `mario-y-dorita.netlify.app`. Fijar el nombre antes de emitir enlaces. El cambio posterior rompería los enlaces ya distribuidos. [Estimación y límites](operacion.md).

Ambas sesiones se verificaron el 15/12/2026 en modo de lectura. Netlify muestra Free Legacy. La búsqueda por nombre del repositorio no devolvió coincidencias. Verificar permisos de integración con GitHub antes de conectar el proyecto.

Con autorización de Mario Palma se creó la organización Boda Mario y Dorita en Supabase Free (US$0/mes). El panel mostró ambos proyectos nano en estado Healthy. Con la selección Américas, Supabase asignó boda-pruebas a us-west-2 y boda-produccion a us-east-1. La latencia de pruebas puede diferir de la de producción.

Se habilitaron Data API y RLS automático para tablas nuevas, sin conceder acceso automático a las tablas. Supabase generó contraseñas independientes. No se copiaron ni guardaron fuera del formulario. Antes de conectar por contraseña, establecer una nueva por proyecto y custodiarla en un gestor autorizado. Solo se migró boda-pruebas. Producción sigue sin migraciones de la aplicación. Pendientes soporte y custodia. No contratar servicios ni activar recargas.

| Ámbito | Configuración |
| --- | --- |
| Builds | `PRODUCTION_DB_ORIGIN` y `PREVIEW_DB_ORIGIN` son los orígenes HTTPS de dos proyectos diferentes. Usar las URL de proyecto de la API, sin ruta, claves, puerto ni cadena de conexión. Verificar los identificadores en Supabase para evitar dos alias del mismo proyecto. |
| Builds de producción | Solo después de R6 y autorización expresa, establecer `APPROVED_PRODUCTION_SHA` con el SHA completo de la revisión aprobada de `main`. Retirarlo tras la operación. Limitar quién puede modificarlo. |
| Variables de Netlify | El [comando de build](../scripts/netlify-build.mjs) deriva `SITE_URL` de `URL` o `DEPLOY_PRIME_URL` y fija `EXPECTED_SUPABASE_ORIGIN` en el servidor. No sobreescribirlos. [Variables de compilación](https://docs.netlify.com/build/configure-builds/environment-variables/). |
| Functions por contexto | `SUPABASE_URL` idéntico al origen elegido sin barra final, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `INVITATION_EVENT_ID`, `INVITATION_RATE_LIMIT_SECRET`, `INVITATION_DELIVERY_KEY` y `WHATSAPP_NUMBER`. Secretos de 32 bytes independientes en base64url para límite y entrega. Respaldar la clave de entrega. Número ficticio en pruebas. |

En [Netlify](https://docs.netlify.com/build/environment-variables/overview/) revisar valores por contexto y disponibilidad de ámbitos. No asignar credenciales productivas globales ni exponerlas a compilaciones de ramas. Si la cuenta no permite el aislamiento necesario, detener la activación y revisar alternativas con Mario. Las pruebas solo usan datos sintéticos. Proteger `main`, desactivar publicación automática y revisar el destino antes de vincular el repositorio. La verificación de SHA protege la ruta de build configurada. No impide publicaciones manuales externas ni sustituye permisos del proveedor.

## Verificación remota de boda-pruebas · 15/12/2026

Mario Palma autorizó configurar el proyecto de pruebas y aplicar sus migraciones sin pagos ni cambios en producción. La CLI local carecía de sesión. Por preferencia de Mario se usó el editor SQL del navegador, sin enlazar la CLI, copiar claves ni guardar fragmentos. Se desactivó el registro público, se verificó tras recargar y se confirmó TOTP habilitado.

Se cotejaron las 11 migraciones con Git en 604faec. El inventario inicial devolvió cero usuarios, cero tablas de aplicación e historial inexistente. El primer ensayo terminó en ROLLBACK y se volvió a comprobar el estado inicial. La misma transacción terminó en COMMIT en la segunda ejecución. El historial supabase_migrations.schema_migrations se creó con RLS y conserva versión, nombre y el SQL completo de cada archivo como un elemento de statements. Antes de usar otra herramienta de migración, comparar su historial con el remoto. No repetir el lote.

| Control posterior al COMMIT | Resultado |
| --- | --- |
| Historial | 11 versiones, última 20261214070000 |
| Tablas public y wedding_private | 9 de 9 con RLS. Sin privilegios directos de lectura o escritura para anon ni de escritura para authenticated |
| Funciones públicas de la aplicación | Las 10 permiten ejecución a service_role y la deniegan a anon y authenticated. Se excluye la función de infraestructura rls_auto_enable que ya existía |
| Límite SQL con service_role | 31 llamadas sintéticas en la misma ventana, 30 admitidas y 1 bloqueada. Tras ROLLBACK quedaron cero contadores, eventos, invitados y usuarios |
| Pendiente | Verificación de logs y custodia productiva. Sin administradores activos |

## Borrador en Netlify · 15/12/2026

Mario Palma autorizó crear el proyecto gratuito de pruebas, el borrador y la transferencia de una clave exclusiva de boda-pruebas limitada a la rama revision. [Borrador SSR](https://revision--boda-md-pruebas-81.netlify.app/) en boda-md-pruebas-81, Free Legacy, sin repositorio conectado. La API de Netlify confirmó que el proyecto no tiene despliegue publicado. La raíz es genérica. Los enlaces de grupo son privados y no se registran aquí.

Se usó Netlify CLI 27.29.0 de forma externa, sin modificar dependencias. Se creó con sites:create --disable-linking, se compiló localmente con node scripts/netlify-build.mjs en contexto deploy-preview con la URL del alias y los dos orígenes públicos, y se cargó con netlify deploy --alias revision --no-build --dir dist indicando el sitio de pruebas por ID. La CLI rechazó combinar --context y --no-build. El primer borrador devolvió 503 porque el alias manual usa branch-deploy, rama revision. Tras asignar las variables a esa rama, el [segundo borrador](https://app.netlify.com/projects/boda-md-pruebas-81/deploys/6b21780a4bdaf96a97b2d120) pasó las pruebas. El artefacto procede de la rama local en revisión, sin commit nuevo.

Free Legacy no permite restringir a Functions solamente. Las cuatro claves protegidas tienen un único valor de rama y pueden usarse en Builds, Functions y Runtime. Solo el origen público de Supabase tiene además un valor de deploy-preview. Mantener el sitio sin Git conectado y separado de producción. No reutilizar estas credenciales. Revisar rotación y custodia antes de cualquier cambio de entorno.

| Comprobación HTTPS | Resultado |
| --- | --- |
| Salud y raíz | 200 en ambas. Salud con no-store y portada genérica con no-cache |
| Enlace inválido y acceso administrativo | 404 y 200 respectivamente, ambos con no-store, private y noindex, nofollow |
| Dos grupos sintéticos | Seis pases en total. La familia A confirmó dos asistentes por web y persistieron al recargar. La familia B conservó cuatro pases y respuesta pendiente. Sin mensajes enviados |
| Límites | Grupos de prueba creados mediante SQL con huella, sin copia cifrada para CSV. No se probó la exportación. El número de WhatsApp es ficticio |

## Acceso administrativo en el borrador · 15/12/2026

La ruta privada redirigió a inicio de sesión. Se creó una identidad sintética en Auth sin enviar correo y sin activar el registro público. Antes de asignarle el evento se rechazó la entrada con un mensaje genérico. Con membresía admin inició sesión, conservó acceso al recargar y consultó invitaciones y asistencia. El informe mostró un grupo confirmado con dos asistentes y un grupo pendiente con cuatro pases.

Al cerrar sesión, Auth pasó de una sesión a cero y la ruta de asistencia volvió al inicio de sesión. Se retiró el permiso temporal y se verificaron cero membresías. La identidad sintética permanece en Auth sin acceso al evento. No se conservó la contraseña ni se enroló un segundo factor. Ver el [ensayo de recuperación remota](rollback.md).

## Secuencia para los siguientes despliegues

1. Registrar aprobación, SHA, saldo disponible y despliegue de retorno. Verificar el [respaldo y su restauración](rollback.md) antes de tocar un proyecto con datos.
2. Si se habilita la CLI en el futuro, contrastar en pruebas `supabase migration list --linked` y `supabase db push --linked --dry-run` con las once migraciones versionadas. Revisar diferencias antes de aplicar. En cada entorno confirmar proyecto y permisos, aplicar solo las migraciones autorizadas en orden y comprobar historial, RLS, RPC y Auth. Sin seed remoto, sin reset y sin alta pública. Asociar únicamente al administrador autorizado del evento. [Entornos Supabase](https://supabase.com/docs/guides/deployment/managing-environments).
3. Validar un Deploy Preview con dos grupos ficticios y el aislamiento de claves y registros. Comprobar la [matriz de humo](operacion.md). Revisar expiración DP-12 y WhatsApp DP-04. Repetir las verificaciones de proyecto antes de cualquier operación productiva.
4. Solo tras aprobación explícita del candidato exacto, habilitar la publicación controlada y ejecutar la misma matriz con grupos de prueba autorizados. Registrar resultado sin enlaces. Revertir si falla. La lista de invitados y la distribución pertenecen a la 8.2.

## Evidencia local y criterios

| Criterio | Evidencia y estado |
| --- | --- |
| HTTPS, SSR y privacidad | `node scripts/check-deployment.mjs` compiló con orígenes ficticios. HTTP 200 con base coincidente y 503 con origen cambiado o ausente, todos sin caché. Los tests SSR inspeccionaron bundle y consola. Dominio, certificado y logs del proveedor pendientes. |
| Backup y aislamiento | [Ensayo PostgreSQL](rollback.md) aprobado. Dos proyectos distintos verificados en el panel. Copia local cifrada y restauración independiente de pruebas verificadas. Pendientes custodia productiva, restitución de claves y validación de la futura conexión de producción. |
| Control de producción | Las [pruebas](../tests/unit/deployment.test.ts) rechazan rama, SHA, protocolo o contexto incorrectos. Solo se desplegó y probó el borrador. R6 sigue abierto. |

`npm run check` sin errores ni advertencias, con una sugerencia histórica de fase 4. `npm test` 36, `npm run test:e2e` 12 y `npm run test:private` 122 SQL, 11 integración, build y 15 SSR. Total de 196 pruebas aprobadas. El primer ensayo del comando de Netlify falló porque Astro requería un objeto de configuración. Se corrigió y repitió con éxito. Los dos ensayos de despliegue y recuperación se añadieron al flujo Calidad. El flujo Calidad se ejecuta al integrar en develop.

`npm audit` informó 13 avisos moderados, cero altos y cero críticos. Reevaluar antes de publicar. Cambios en `netlify.toml`, `src/config/env.mjs`, `src/middleware.ts`, `src/pages/index.astro`, CI, registro, contenido, trazabilidad, decisiones y checklist. Se añadieron módulo de configuración, pruebas, scripts de compilación, verificación, recuperación y monitorización, y tres guías. Sin dependencias nuevas, cambios de lockfile ni migraciones nuevas. La autorización adicional cubre las migraciones y el borrador de pruebas.
