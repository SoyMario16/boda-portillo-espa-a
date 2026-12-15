# 7.3 · Piloto de la invitación

**15 de diciembre de 2026 · Subfase aprobada por Mario Palma. Publicación en producción bloqueada.** Mario Palma autorizó la subfase desde `develop` después de aprobar 7.2. La aplicación examinada es [3070f91](https://github.com/SoyMario16/boda-portillo-espa-a/commit/3070f917d3f6acd942ed22003a8d28eb51a524a7). Su [CI de origen](https://github.com/SoyMario16/boda-portillo-espa-a/actions/runs/49583237506) pasó. La rama `feature/fase-7-3-piloto-release` añade soporte del piloto, pruebas y documentación. No se creó un tag. Al integrar, registrar el SHA definitivo y comprobar su propia CI.

## Cómo revisar

En el equipo del piloto, abrir [individual · 1 pase](http://127.0.0.1:57473/individual) y [familia · 4 pases](http://127.0.0.1:57473/familia). Los accesos son locales y redirigen a invitaciones sintéticas. Para revisar con los novios, mostrar la pantalla o las [capturas de diseño](visual.md). No compartir la URL resultante ni usar los accesos locales desde un teléfono externo.

1. Abrir el sobre con el sello o con Enter. Probar «Omitir apertura» en el otro grupo. Comparar nombres y pases. Revisar la fecha y la ubicación.
2. Pausar y reanudar el contador. Descargar el ICS y comprobar sábado 16 de enero de 2027 a las 18:00 en Guatemala. Revisar el [destino del mapa](https://maps.app.goo.gl/sy5NQehZ2EcwDmUq7).
3. En familia, elegir asistencia y tres personas. Revisar el aviso y el enlace de WhatsApp. El destino es ficticio. No enviar. Guardar por web, recargar y editar a dos. En individual solo debe poder elegirse una persona. Se puede declinar y volver a editar antes del corte.
4. Leer regalos y despedida. Registrar las correcciones y el dictamen de ambos novios en la [lista de aprobación](../checklist-release.md). No se ha contactado a terceros.

El servidor expone únicamente recursos públicos, invitaciones de prueba, calendario y RSVP en loopback. No expone el administrador. La operación manual se ensaya en una prueba privada independiente con Auth y membresía real de prueba, sin otorgar acceso a cuentas existentes.

## Matriz de verificación

| RF | Resultado y límites |
| --- | --- |
| 01–04 | Nombres, fecha, Timeless Romance, sobre y portada sin fotografías. [Revisión visual](visual.md). Falta el visto bueno de los novios. |
| 05–06 | Aislamiento de grupos, cupos individual y familiar y emisión desde CSV ficticio. La lista real y su custodia siguen en DP-03. |
| 07–09 | RSVP web y edición, errores, reintentos y rechazo. El chat interceptado no cambia el RSVP. Cada niño cuenta. El piloto muestra el día 5 inclusive y la base cierra el 06/01/2027 a las 06:00 UTC, medianoche de Guatemala. [Casos límite](seguridad.md). |
| 10–11 | Una celebración en Balneario Atulapa, Aldea Atulapa, Esquipulas, Chiquimula. Inicio a las 18:00. El catálogo se actualizó con DP-01 y DP-02 en lugar de las hipótesis de la entrevista. |
| 12–14 | Regalos y despedida según DP-10. Mario Palma autorizó publicar sin música el 15/12/2026 según DP-05. Contador e ICS usan 17/01/2027 00:00 UTC. Sin hora final inventada. |
| 15–17 | Sin historia, vestimenta, colores reservados ni nombres de padres. Sin galería, pagos ni envío masivo. Mario Palma eligió mantener la portada sin frase adicional el 15/12/2026. |
| 18 | [Prueba administrativa](../../tests/preview/admin-ssr.spec.ts). Un administrador emite dos enlaces desde CSV. El primero confirma dos personas por la API web. La reducción a un pase se rechaza. Tras rotar el enlace se conserva la asistencia. Una propuesta manual de una persona queda en revisión hasta verificarla. El informe pasa de dos asistentes a uno y conserva el historial. Se prueban también descarga general, cierre y revocación de sesión. [Operación](../guia-operacion.md). |

## Reproducibilidad y resultados

Usar Node 24, Chromium de Playwright y [Supabase local](../supabase-local.md) con migraciones y seed. Ejecutar en orden antes de iniciar el servidor.

| Comando | Resultado |
| --- | --- |
| `npm run check` | 0 errores, 0 advertencias, una sugerencia previa en el estudio visual de fase 4 |
| `npm test` | 33 unitarias |
| `npm run test:e2e` | 12 de navegador |
| `npm run test:private` | 122 SQL, 11 de integración y 15 SSR con compilación correcta |
| `npm run test:private -- --pilot` | Compilación y dos grupos nuevos en un evento sintético. Mantener abierta esta terminal. |
| `node scripts/check-pilot.mjs` | En otra terminal antes de guardar respuestas. Ambos grupos, WhatsApp sintético y calendario correctos. No envía mensajes ni guarda RSVP. |

193 pruebas de regresión aprobadas, cero fallidas, más la comprobación del piloto en Chromium. Los datos del piloto son persistentes en Supabase local. Detener el proceso con Ctrl+C si se inició en terminal. Cada reinicio crea otro evento y enlaces distintos. El vencimiento del 18 de enero a medianoche es exclusivo de la prueba. Evitar recompilar mientras se revisa. Sin dependencias, migraciones ni cambios de arquitectura. Los [scripts](../../scripts/) comparten el servidor de prueba con la [suite de invitaciones](../../tests/preview/invitation-ssr.spec.ts). Las rutas de invitación y secretos se excluyen de los informes.

## Reversión

1. Ante fuga de datos, respuestas duplicadas, error de cupos, hora incorrecta o acceso indebido, interrumpir entrega y registrar versión, síntoma y hora sin copiar credenciales. Para el piloto local basta detener su servidor. No reiniciar la base compartida.
2. Antes de un despliegue futuro, identificar en el proveedor el último artefacto estable comprobado, su configuración compatible, responsable y respaldo de claves. Si es la primera publicación y no existe versión estable, mantener suspendido el acceso hasta validar la corrección. Nunca asumir que una rama equivale al despliegue anterior.
3. Con autorización del responsable, restaurar el artefacto compatible. Conservar respuestas, historial, claves y migraciones. Si hay indicios de exposición, aislar el incidente y solicitar autorización para revocar o rotar los enlaces afectados. No revertir datos ni reemitir el conjunto por defecto.
4. Ejecutar pruebas de humo sobre dos grupos de control autorizados. Verificar HTTPS, ausencia de caché compartida, enlace inválido, aislamiento, fecha, mapa, ICS, RSVP único tras reintento, conciliación, exportación y cierre de sesión. Comparar totales e historial anteriores y posteriores. Solo reanudar entregas tras conformidad de Mario Palma.

## Criterios de salida

| Criterio | Estado |
| --- | --- |
| Piloto y aprobación humana | Piloto local verificado. R6 pendiente de revisión y decisiones de la [lista](../checklist-release.md). |
| Alcance, fechas y reglas consistentes | Verificados localmente con grupos sintéticos. Confirmación del teléfono real, dispositivos y entorno alojado pendiente. |
| Candidato, pruebas y reversión | Base identificada, regresión local verde y plan documentado. CI de la rama, versión alojada y ejercicio de recuperación pendientes. |

No hay autorización para producción, envío o carga real. La 8.1 queda sin iniciar.
