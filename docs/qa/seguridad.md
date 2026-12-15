# 7.1 · Pruebas funcionales, concurrencia y seguridad

14 de diciembre de 2026 · Rama `feature/fase-7-1-pruebas-seguridad` desde `develop` en `ad8849e`. Aprobada por Mario Palma el 14 de diciembre de 2026. Pruebas con datos sintéticos en Windows, Node 24.19.0, PostgreSQL local de Supabase y Chromium. Sin cambios de reglas de negocio, migraciones ni llamadas a producción.

## Reproducción y resultados

En un checkout limpio con Docker, ejecutar `npm ci --no-audit`, instalar Chromium con `npm exec -- playwright install chromium` e iniciar el [entorno local](../supabase-local.md) con el comando de arranque. Usar una base de pruebas con migraciones y seed. Evitar reiniciar una base con datos que deban conservarse. Dejar libre el puerto 4321.

| Comando | Resultado local |
| --- | --- |
| `npm run check` | 0 errores, 0 advertencias. Una sugerencia preexistente por parámetro sin usar en el estudio visual de fase 4. |
| `npm test` | 33 unitarias |
| `npm run test:e2e` | 11 de navegador en desarrollo |
| `npm run test:private` | 122 pgTAP, 11 de integración, compilación de Netlify correcta y 14 de Playwright sobre SSR |
| `npm ci --dry-run --offline --ignore-scripts --no-audit` | Árbol compatible con el lockfile. Instalación limpia pendiente en CI. |
| `npm audit --audit-level=high` | Código 0 tras la actualización. 13 moderados, 0 altos y 0 críticos. |

Total final de 191 pruebas aprobadas y 0 fallidas. El [procedimiento privado](../../scripts/test-private.mjs) obtiene las claves de la CLI local en memoria y genera un evento y claves de prueba. Solo admite la API local en 127.0.0.1:54321. pgTAP revierte sus transacciones. Integración y SSR dejan eventos ficticios independientes en la base de prueba. El build contiene configuración de demostración y debe recompilarse para cada entorno.

## Matriz de evidencia

| Requisito | Casos y resultado local | Evidencia |
| --- | --- | --- |
| RF-05 | Dos familias alternadas, recarga, revocación, expiración, rotación e invalidez uniforme. Los datos de la otra familia no aparecen. | [Integración](../../tests/integration/invitations.test.ts), [SSR](../../tests/preview/invitation-ssr.spec.ts) |
| RF-06, RF-18 | Validación de lotes, duplicados, una sola emisión concurrente, descarga general estable y protección ante fórmulas, comillas y saltos de línea. Reporte sin enlaces. | [CSV](../../tests/unit/import.test.ts), [reporte](../../tests/unit/attendance.test.ts), [admin](../../tests/preview/admin-ssr.spec.ts) |
| RF-07 | Interrupción antes del envío y pérdida de respuesta después de guardar. El navegador mantiene el estado pendiente y el reintento confirma una vez. WhatsApp interceptado sin envío, discrepancias resueltas por admin. | [SSR](../../tests/preview/invitation-ssr.spec.ts), [SQL](../../supabase/tests/database/whatsapp.test.sql) |
| RF-08 | Límite exclusivo del 6 de enero de 2027 a las 00:00 de Guatemala, cierre durante el envío y bloqueo manual. | [Corte SQL](../../supabase/tests/database/rsvp.test.sql), [admin](../../tests/preview/admin-ssr.spec.ts) |
| RF-05, RF-09 | 20 solicitudes concurrentes entre dos eventos con reintentos, cruces y exceso de pases. Un grupo confirmó cuatro asistentes y el otro confirmó uno. Se registró un solo cambio por grupo. También se probó la reducción concurrente de cupo. Cada persona consume un pase. | [RSVP](../../tests/integration/rsvp.test.ts) |
| RF-18 | Aislamiento por evento con RLS, denegación de sesión revocada y rol anterior, MFA, sesión anónima y orígenes ajenos. | [RLS](../../supabase/tests/database/event_model.test.sql), [sesiones](../../tests/preview/admin-ssr.spec.ts) |
| API y privacidad | Rechazo de campos extra, JSON roto, tipo incorrecto, origen ausente o ajeno y exceso de solicitudes. Respuestas privadas con cabeceras para navegador y CDN. GET y HEAD de previsualización simulada sin modificar RSVP. | [Función compilada](../../tests/preview/invitation-ssr.spec.ts) |
| XSS y secretos | Marcado del nombre tratado como texto, CSP restringida, noindex y no-referrer en invitaciones. Búsqueda de valores sensibles de prueba en recursos públicos y consola de la función. Admin usa same-origin para formularios. | [SSR](../../tests/preview/invitation-ssr.spec.ts), [protección del panel](../../src/server/auth/guard.ts) |

## Dependencias y controles

La auditoría inicial indicó un paquete alto, `tar@7.5.24`. `npm update tar` mantuvo la versión por los rangos de los consumidores. Se fijó la dependencia transitiva en 8.0.2 mediante `overrides` en `package.json` y se actualizó `package-lock.json`. Sin dependencias directas nuevas. La versión admite Node 22 o superior, licencia BlueOak-1.0.0. Se retiraron cuatro paquetes transitivos. La compilación y las pruebas locales pasaron. Revisar la excepción al actualizar Netlify y node-pre-gyp porque ambos caminos solicitaban 7.x. Queda pendiente comprobar empaquetado alojado y reevaluar los 13 moderados de las cadenas de Astro, Netlify y SVGO antes de la publicación.

El flujo [Calidad](../../.github/workflows/ci.yml) incorpora Supabase local, la suite privada y el umbral alto de auditoría en esta etapa de verificación. Cambios adicionales en las tres pruebas de RSVP, SSR y CSV enlazadas arriba, [guía local](../supabase-local.md), [trazabilidad](../trazabilidad.md) y [registro](../registro-subfases.md).

## Criterios y bloqueos

| Criterio | Estado |
| --- | --- |
| Casos críticos y dependencias sin avisos altos o críticos aplicables | Verde local. Publicación bloqueada hasta verificar caché y registros alojados. |
| Sin accesos cruzados, duplicación ni sobrecupo con concurrencia | Cumplido en los escenarios ejecutados sobre PostgreSQL. |
| Reproducción en CI y límites documentados | Flujo configurado. Consultar la ejecución de Calidad asociada al merge en develop para verificar el resultado remoto. |

En un Deploy Preview autorizado hay que alternar dos enlaces ficticios, comprobar respuestas y caché del CDN, revisar la retención de rutas en los logs y registrar el resultado sin copiar credenciales. Seguir la [guía de revisión](../ruta-privada.md#cdn-y-retención). El prefetch local reproduce solicitudes de mensajería. La comprobación con WhatsApp real sigue pendiente.

Quien reciba un enlace reenviado podrá acceder como el grupo durante su vigencia. Compartir cada enlace por separado, restringir la entrega del CSV al custodio y revocar o rotar enlaces expuestos. El cifrado protege el almacenamiento del servidor. El archivo descargado contiene enlaces utilizables. Mantener abiertas DP-03, DP-04 y DP-12. No se enviaron mensajes ni se reemitieron enlaces de grupos existentes.

La subfase 7.2 cubrirá QA visual, accesibilidad y rendimiento móvil tras la aprobación expresa y la resolución de los bloqueos aplicables.
