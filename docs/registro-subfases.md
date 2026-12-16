# Registro por subfase

| Subfase | Estado | Rama y referencia | Evidencia y revisión |
| --- | --- | --- | --- |
| 1.1 · Diagnóstico, CLI e instalación del stack | Aprobada e integrada | `feature/fase-1-1-diagnostico-stack`, merge `ab920d2` en `develop` | Mario Palma aprobó subir la rama e integrarla en `develop` en la conversación del proyecto. [Diagnóstico y verificaciones](diagnostico-stack.md). |
| 1.2 · Fuentes de verdad, alcance y reglas de Codex | Aprobada e integrada | `feature/fase-1-2-gobierno-proyecto`, merge `005b747` en `develop` | Mario Palma aprobó la subfase y autorizó la publicación y la integración en la conversación del proyecto el 12 de diciembre de 2026. [Alcance](alcance.md), [RF](requerimientos.md), [trazabilidad](trazabilidad.md) y [pendientes](decisiones-pendientes.md). |
| 1.3 · Arquitectura, configuración y pipeline de calidad | Aprobada e integrada | `feature/fase-1-3-arquitectura`, merge `ebf629d` en `develop` | Mario Palma aprobó la subfase y autorizó su integración el 12 de diciembre de 2026. [Arquitectura y entornos](arquitectura.md), [ADR-001](adr/001-astro-netlify.md) y [ADR-002](adr/002-dependencias-ci.md). |
| 2.1 · Validación de requisitos y contenido editorial | Aprobada e integrada | `feature/fase-2-1-requisitos-contenido`, merge `3a43f19` en `develop` | Mario Palma aprobó la entrega documental y autorizó su integración el 12 de diciembre de 2026. [Ficha de decisiones y borradores](contenido.md). |
| 2.2 · Sistema de diseño y prototipo Figma | Aprobada e integrada | `feature/fase-2-2-diseno-prototipo`, merge `19fc9f6` en `develop` | Mario Palma confirmó la rama y autorizó publicar su integración en `develop` el 12 de diciembre de 2026. [Diseño y prototipo](diseno-uiux.md) y [recursos visuales](recursos-visuales.md). |
| 2.3 · Tokens visuales y recursos originales | Aprobada e integrada | `feature/fase-2-3-tokens-recursos`, merge `186d26b` en `develop` | Mario Palma aprobó los cambios y autorizó integrarlos en `develop` el 12 de diciembre de 2026. [Recursos y catálogo local](recursos-visuales.md). |
| 3.1 · Supabase local y modelo de datos | Aprobada e integrada | `feature/fase-3-1-supabase-modelo-datos`, merge `400516c` en `develop` | Mario Palma aprobó la subfase y autorizó su integración en `develop` en la conversación del proyecto el 12 de diciembre de 2026. [Entorno local y verificación](supabase-local.md). |
| 3.2 · Servicio de invitaciones y tokens opacos | Aprobada e integrada | `feature/fase-3-2-invitaciones-tokens`, merge `ac02470` en `develop` | Mario Palma aprobó la subfase y autorizó su integración en `develop` en la conversación del proyecto el 12 de diciembre de 2026. [Servicio y verificación](servicio-invitaciones.md). |
| 3.3 · Ruta SSR privada y contrato de presentación | Aprobada e integrada | `feature/fase-3-3-ruta-ssr-privada`, merge `03b6286` en `develop` | Mario Palma aprobó la subfase y autorizó su integración en `develop` el 13 de diciembre de 2026. [Contrato y verificación](ruta-privada.md). |
| 4.1 · Sobre interactivo, portada y personalización | Aprobada e integrada | `feature/fase-4-1-sobre-portada`, merge `32ab271` en `develop` | Mario Palma aprobó la subfase y autorizó su integración en `develop` el 13 de diciembre de 2026. [Sobre y portada](sobre-portada.md). |
| 4.2 · Secciones del evento, regalos, cuenta regresiva y calendario | Aprobada e integrada | `feature/fase-4-2-detalles-calendario`, merge `e8d0160` en `develop` | Mario Palma confirmó el 13 de diciembre de 2026 una única celebración a las 18:00 en Balneario Atulapa, aprobó la subfase y autorizó su integración en `develop`. [Detalle, decisiones y verificación](evento-calendario.md). |
| 4.3 · Animaciones editoriales y música | Aprobada | `feature/fase-4-3-movimiento-audio`, base `develop` en `e8d0160` | Mario Palma aprobó la subfase y autorizó su integración en `develop` el 13 de diciembre de 2026. La pista definitiva sigue pendiente. [Movimiento y audio](movimiento-audio.md). |

### Evidencia de la subfase 1.2

- Se verificaron los 18 RF, su correspondencia con las subfases del plan, 15 decisiones con responsable y condición de cierre, y 35 enlaces locales y anclas. Se compararon los hashes SHA-256 de las dos fuentes v1.0 con los de partida.
- `git diff --check` pasó. `npm run check` terminó con cero errores, advertencias o sugerencias, `npm test` pasó 3/3 pruebas y `npm run build` generó la función SSR local.
- Playwright y las pruebas de datos quedaron sin ejecutar en esta entrega documental.

### Evidencia de la subfase 1.3

- `npm ci --no-audit --prefer-offline` reinstaló 1.014 paquetes con Node 24.19.0 y npm 11.17.0. El hash del lockfile coincidió antes y después.
- `npm run check` verificó 10 archivos sin errores ni advertencias. Vitest y Playwright pasaron 3/3 pruebas cada uno. El build generó la función SSR de Netlify y una invocación local de la función empaquetada a `/api/health` respondió HTTP 200, JSON y `Cache-Control: no-store`.
- Se validaron el YAML del workflow, el TOML de Netlify, las declaraciones públicas y de servidor de Astro y los recursos del build. La clave de prueba sintética no apareció en los activos públicos. Los originales v1.0 conservaron sus hashes.
- `npm audit --audit-level=none` terminó con código 0 e informó 13 hallazgos moderados y uno alto en `tar`, ya identificado en 1.1. La auditoría se mantiene visible en CI.
- GitHub Actions completó los pasos del pipeline para el merge en `develop`. La verificación de un Deploy Preview de Netlify queda pendiente de configurar la infraestructura correspondiente. [Ejecución de CI](https://github.com/SoyMario16/boda-portillo-espa-a/actions/runs/49017802273)

### Evidencia de la subfase 2.1

- La revisión documental comprobó 18 estados de requisitos, sus asignaciones de subfase, 15 decisiones con responsable y condición de cierre y 24 enlaces o anclas locales. Los documentos v1.0 conservaron sus hashes SHA-256.
- `git diff --check`, `npm run check`, `npm test` (3/3) y `npm run build` pasaron. Playwright y las verificaciones con datos reales quedaron fuera de esta comprobación documental.
- La ficha registra los bloqueos de publicación. Los acuerdos de los novios y la aprobación de los textos siguen pendientes.

### Evidencia de la subfase 2.2

- Se verificaron cinco colores, Bodoni Moda y Jost, y se inspeccionaron capturas del sobre, portada, detalles y formulario en Figma. La lectura de interacciones confirmó 60 conexiones. El plan Starter rechazó las acciones condicionales y el límite de llamadas dejó incompleto el enlace nativo del formulario y del índice de estados.
- La alternativa local pasó en Chromium a 320, 390, 430 y 1440 px sin desbordamiento horizontal. Se comprobaron carga, error y reintento, enlace inválido, apertura y omisión, respuestas de una y dos personas, negativa, cierre y conservación de la respuesta de prueba al volver a la portada. También se verificaron WhatsApp y audio simulados, las fuentes locales, el foco al navegar con teclado y la reducción de movimiento.
- Axe reportó cero incidencias de las reglas WCAG seleccionadas en el estado RSVP pendiente del boceto local. `node --check`, `git diff --check` y la comprobación de enlaces locales pasaron. Las fuentes v1.0 y la aplicación Astro conservaron su contenido.
- Mario Palma aprobó la entrega de diseño. Los textos editoriales, la pista musical y los datos del evento que requieren confirmación siguen pendientes. [Archivo Figma](https://www.figma.com/design/a1KoNrjq3UNW6R2F38gM1D/Mario-Dorita-Champagne-Luxury) · [Boceto local](prototipo-2-2/index.html)

### Evidencia de la subfase 2.3

- Los cuatro SVG se optimizaron con SVGO. Su peso total pasó de 6.794 a 4.745 bytes, antes del salto de línea final. Se conservaron los títulos, los `viewBox` y los IDs animables de la filigrana. Se inspeccionó el PNG Open Graph de 1200 × 630 px y 53.734 bytes.
- `npm run check` verificó 17 archivos sin errores ni advertencias. Vitest pasó 3/3 y Playwright 6/6. El catálogo cabe a 320, 390, 430 y 1440 px. Se verificaron el teclado, el foco visible, el movimiento reducido, las ayudas y errores de campo, y cero incidencias de axe en las reglas seleccionadas.
- `npm run build` pasó. La función SSR empaquetada devolvió 404 para `/__ui` y 200 para `/`. El build contiene tres archivos WOFF2, ambas licencias y la gráfica Open Graph. El manifiesto de dependencias, el lockfile y las fuentes v1.0 conservaron su contenido.
- El límite de llamadas de Figma Starter impidió repetir la exportación directa. Se usaron la geometría y las referencias visuales aprobadas en 2.2. La captura adicional del catálogo quedó sin ejecutar por el límite de la revisión automática. Las comprobaciones de navegador anteriores sí se completaron.

### Evidencia de la subfase 3.1

- Supabase CLI 3.6.0 y PostgreSQL 17 aplicaron las dos migraciones y el seed al iniciar y al reiniciar la base local. Se verificaron un evento y dos familias ficticias. Los tipos regenerados coincidieron con los entregados.
- Las 45 aserciones pgTAP pasaron. PostgREST devolvió HTTP 401 y SQLSTATE `42501` tanto para la lectura como para la escritura anónimas. Cuatro pruebas con dos conexiones verificaron ambas órdenes de confirmación y reducción de cupo bajo `READ COMMITTED` y `REPEATABLE READ`.
- Vitest pasó 3/3, Astro revisó 18 archivos sin observaciones y el build generó la función SSR. La ejecución se limitó al entorno local. [Comandos y modelo](supabase-local.md).

### Evidencia de la subfase 3.2

- La base local recibió la migración nueva sobre 3.1. La regeneración de tipos incorporó las tres RPC y el acceso a esas funciones quedó reservado al servidor.
- Vitest pasó 10 pruebas unitarias y cinco de integración a través de PostgREST. Se comprobó aislamiento entre grupos y eventos, caducidad, revocación, conservación del RSVP y del historial, colisiones, reemisión concurrente y uso del límite desde dos conexiones.
- pgTAP pasó 53 aserciones, incluidas las 45 de 3.1. Astro revisó 25 archivos sin observaciones y el build generó la función SSR. La prueba de la ruta privada y de los logs del hosting corresponde a 3.3. [Comandos de verificación](servicio-invitaciones.md#verificación-local).

### Evidencia de la subfase 3.3

- Cuatro pruebas de Chromium y del artefacto SSR local verificaron navegación alternada y recarga con dos familias, escapado de HTML, portada genérica y cabeceras privadas. También comprobaron estados HTTP 404, 405, 429 y 503.
- La vista previa de mensajería y las consultas GET y HEAD conservaron el RSVP. Se inspeccionaron los metadatos, los recursos públicos y la salida de la función para verificar la ausencia de datos de familias y credenciales. El CDN y la retención real de logs del hosting requieren un Deploy Preview autorizado. [Verificación y retención](ruta-privada.md).

### Evidencia de la subfase 4.1

- Las siete pruebas del artefacto SSR local pasaron. Cubrieron dos familias, nombre largo, uno y varios pases, anchos de 320, 390 y 430 px, teclado, foco, movimiento reducido y acceso con JavaScript desactivado o con la descarga de GSAP interrumpida.
- La apertura conservó la invitación, el RSVP y su historial. Las cabeceras privadas, los metadatos genéricos y la ausencia de datos de familia en los recursos públicos también se comprobaron. La política de contenido permite el módulo externo local en la vista válida. [Verificación del sobre](sobre-portada.md#verificación).
- El build de Netlify y las diez pruebas unitarias pasaron. Astro revisó 37 archivos sin errores, advertencias ni sugerencias.

### Evidencia de la subfase 4.2

- Pasaron 16 pruebas unitarias, 8 pruebas de navegador en desarrollo y 7 pruebas de la ruta privada empaquetada. Astro revisó 52 archivos sin observaciones y el build generó la función SSR de Netlify.
- Se comprobó el contador en el instante de inicio, la descarga ICS con `DTSTART:20270117T000000Z` y los enlaces externos sin referente. El calendario confirmado carece de hora de fin y el artefacto excluye las rutas de demostración. [Detalles y verificación](evento-calendario.md).

### Evidencia de la subfase 4.3

- Chromium verificó la restauración del título y la filigrana con movimiento reducido, la descarga de audio tras pulsar, la pausa y los fallos de permiso y red. La suite de desarrollo pasó 11 pruebas. La precarga de dependencias de Vite se ajustó tras una contención del caché en Windows.
- Pasaron 16 pruebas unitarias, 7 pruebas de la ruta privada y el build aislado de Netlify. Se capturaron los detalles y el cierre a 390 px y se midió la carga diferida. El artefacto excluye la página y el tono ficticios. [Capturas y medición](movimiento-audio.md#medición-preliminar).
- DP-05 sigue pendiente. La verificación en iOS y WhatsApp está programada para la regresión en dispositivos.

### Fase 4 · Revisión visual reabierta el 13 de diciembre de 2026

Mario Palma solicitó revisar la calidad visual de 4.1–4.3 tras la integración de 4.3 en `develop` mediante `234b7dd`. Se conserva el historial técnico. La rama `refactor/fase-4-premium-ui-ux-redesign` parte de ese merge.

La primera iteración reúne la [auditoría](design/auditoria-visual-fase-4.md), el [análisis de referencias](design/benchmark-visual-fase-4.md) y el [informe con las tres propuestas, capturas y resultados](../artifacts/visual-review/phase-4/report.md).

### 13 de diciembre de 2026 · Timeless Romance

Mario Palma aprobó la propuesta B y autorizó ejecutar 4.1, 4.2 y 4.3 consecutivamente en esta revisión. [Informe, archivos, criterios y evidencias](../artifacts/visual-review/phase-4/final-report.md).

- **4.1 · RF-01–05.** Sobre por capas, sello, portada y dedicatoria SSR. Se corrigieron el foco del título y la extracción. Compilación y 8 pruebas privadas correctas antes de pasar al evento, incluidos nombres extensos y cupos límite.
- **4.2 · RF-02–04, RF-10–12, RF-14–17.** Calendario, cuenta regresiva y celebración única. Mario aprobó regalos y despedida en DP-10. Se inspeccionaron las secciones a 320, 390 y 1440 px. Dos pruebas de evento y 17 unitarias correctas. Se precisó el selector de hora y se repitieron las 8 pruebas privadas con éxito. El módulo de animación y la carga de React en el entorno de pruebas se verificaron de nuevo en 4.3.
- **4.3 · RF-03–05, RF-13–14.** Movimiento, audio condicionado a autorización, control del contador, optimización y tres revisiones visuales. Resultado final de Astro sin diagnósticos, compilación, 17 unitarias, 11 de navegador y 8 SSR correctas. Siete resoluciones y dos grabaciones. Pendientes DP-05, bienvenida, validación física, tecnología asistiva y métricas de campo. Sin publicación ni trabajo de fase 5.

### 14 de diciembre de 2026 · Fase 4 aprobada

Mario Palma aprobó expresamente la implementación de Timeless Romance en las subfases 4.1–4.3 y autorizó subir la rama e integrarla en `develop`. Se cierra la revisión visual del hito R3 para RF-01–05 y RF-10–17 con las evidencias anteriores. La autorización se limita a la integración. Siguen pendientes la pista de música, la bienvenida y las comprobaciones en dispositivos reales.

### 14 de diciembre de 2026 · Subfase 5.1 aprobada

Mario Palma autorizó la subfase desde `develop` tras aprobar la fase 4. Rama local `feature/fase-5-1-rsvp` sobre `6e43501`. [Informe, contrato y criterios](rsvp.md). RF-05 y RF-07–09. Mario confirmó un pase por persona incluidos los niños, corte exclusivo el 6 de enero de 2027 a las 00:00 de Guatemala, edición web hasta ese momento y revisión manual de discrepancias con WhatsApp.

- `npm run check` y `npm run build` correctos en una copia aislada de la aplicación. `npm test` pasó 19 pruebas. `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 9 pruebas contra la función compilada.
- `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10 pruebas. La primera ejecución falló en el caso de cierre porque el reloj local de PostgreSQL iba unos 23 segundos detrás del sistema y el fixture restaba 5 segundos. Se sustituyó por una fecha pasada fija y se repitió la suite. La transacción conserva el reloj de la base.
- `supabase test db supabase/tests/database/invitation_access.test.sql supabase/tests/database/rsvp.test.sql` pasó 18 comprobaciones de acceso, corte y atomicidad. Se omitió la suite histórica del modelo que requiere exactamente las dos invitaciones del seed. Se conservó la base local con sus fixtures. No se repitió la regresión visual, sin cambios de interfaz.
- Mario Palma aprobó expresamente la subfase 5.1 y autorizó subir la rama e integrarla en `develop`. La migración y las pruebas se ejecutaron exclusivamente en local. Siguen pendientes los insumos de publicación DP-03 y DP-12 y la operación manual en 5.3. La siguiente subfase es 5.2 y no se ha iniciado.

### 14 de diciembre de 2026 · Subfase 5.2 aprobada

Mario Palma solicitó implementar la 5.2 tras aprobar la 5.1. Rama local `feature/fase-5-2-formulario-rsvp` sobre `976d742` de `develop`. [Informe, criterios y capturas](formulario-rsvp.md) para RF-05 y RF-07–09.

- `npm run check` y `npm run build` correctos en una copia aislada de la aplicación. `npm test` pasó 21 pruebas. `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 10 pruebas privadas y `npm exec -- playwright test` pasó 11 pruebas de desarrollo en un puerto temporal.
- `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10 pruebas. `supabase test db` sobre invitation_access, rsvp y rsvp_preview pasó 27 comprobaciones. Se preservaron los datos locales y no se ejecutó event_model, que requiere el seed exacto.
- La prueba ampliada de doble clic reveló que el estado de envío podía desaparecer prematuramente. El segundo trabajador no pudo reutilizar el evento del primero. Se adelantó el bloqueo a la validación y se repitió la suite con un evento sintético nuevo. La versión final pasó las 79 comprobaciones.
- Mario Palma aprobó la subfase 5.2 y autorizó subir la rama e integrarla en `develop`. La migración de lectura se aplicó únicamente en Supabase local. Quedan pendientes DP-04 y las pruebas en dispositivos físicos. No se inició 5.3.

### 14 de diciembre de 2026 · Subfase 5.3 aprobada

Mario Palma autorizó la 5.3 tras aprobar la 5.2. Rama `feature/fase-5-3-whatsapp-rsvp` desde `develop` en `d6411a7`. [Informe, decisiones DP-04 y DP-08, criterios y capturas](operacion-rsvp.md). Cambios en RSVP.astro, RSVPForm.tsx, rsvpMessage.ts, whatsapp.ts, tipos de BD, migración de conciliación, pruebas unitarias, SSR y SQL, ficha de contenido, decisiones, formulario, trazabilidad y registro. Sin nuevas dependencias ni cambio de arquitectura.

- Se aplicó `20261214020000_reconcile_whatsapp.sql` únicamente mediante migración local y se regeneraron los tipos con Supabase. `supabase test db` sobre invitation_access, rsvp, rsvp_preview y whatsapp pasó 53 comprobaciones. `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10. Se omitió event_model por requerir el seed exacto, preservando los datos locales.
- En copia aislada, `npm run check` sin diagnósticos, `npm run build` correcto y `npm test` con 24 pruebas aprobadas. `npm exec -- playwright test` pasó 11 en desarrollo. `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 10 con destino ficticio y navegación interceptada. Chromium sin desbordamiento en cuatro anchos y axe sin infracciones en la sección evaluada.
- Sin número, la primera ejecución SSR pasó 7, falló en 2 y dejó 1 sin ejecutar. La espera de guardado superó cinco segundos y el siguiente trabajador falló al preparar el evento. La repetición aislada con evento nuevo pasó las 10 sin modificar código. Vigilar el tiempo de respuesta en CI. No se probaron teléfonos físicos ni la línea real.
- Mario Palma aprobó la subfase 5.3 el 14 de diciembre de 2026 y autorizó subir la rama e integrarla en `develop`. Queda pendiente validar el destino real y el acceso del operador antes de publicar. No se enviaron mensajes. La siguiente subfase es 6.1 de autenticación y autorización administrativa, aún sin iniciar.

### 14 de diciembre de 2026 · Subfase 6.1 aprobada

Mario Palma solicitó la 6.1 tras aprobar la 5.3 y confirmó DP-09. Rama `feature/fase-6-1-auth-admin` sobre `b557903` de `develop`. [Informe y criterios de RF-18](acceso-admin.md).

- Se reinició Supabase local conservando los datos y se ejecutó `supabase migration up --local` para aplicar la política de sesiones. Se comprobaron registro público deshabilitado y TOTP habilitado. `supabase test db` pasó las 102 comprobaciones de los cinco archivos. `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10 pruebas.
- `npm run check` sin diagnósticos y `npm run build` correcto. `npm test` pasó 25 pruebas. `npm exec -- playwright test` pasó 11 en desarrollo y `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 13 con la función compilada. Total final de 161 comprobaciones.
- El primer recorrido SSR compartió la configuración del evento entre suites. Pasaron dos pruebas, falló la preparación de la invitación y nueve no se ejecutaron. Se aislaron los proyectos de Playwright. El recorrido manual de Chromium mostró un 403 al enviar con origen nulo. Se conservó el origen en formularios del mismo sitio y se añadió una prueba de regresión. Se repitió la batería satisfactoriamente.
- En navegador se verificó entrada y cierre a 390 y 1280 px, con 401 tras cerrar. La solicitud 31 recibió 429 y Retry-After de 60 segundos. Otra dirección siguió obteniendo 401. Pendientes dispositivos físicos y comprobación del autenticador real antes de producción. Sin cuentas reales ni despliegue. Mario Palma aprobó la 6.1 y autorizó publicar la rama e integrarla en `develop`. La 6.2 sigue sin iniciar.

### 14 de diciembre de 2026 · Subfase 6.2 aprobada

Mario Palma solicitó implementar 6.2 tras aprobar 6.1. Rama `feature/fase-6-2-invitaciones` sobre `0a7bfab` de `develop`. [Informe, criterios, prueba guiada y capturas](gestion-invitaciones.md). RF-05, RF-06, RF-09 y RF-18. DP-09 reserva la gestión al administrador.

- Se añadieron el esquema de importación, AdminService, SupabaseAdminRepository, los endpoints de invitaciones y su controlador, los componentes del panel, CSS, descarga privada, migración y pruebas de importación y SQL. Se actualizaron la guarda de acceso, el layout y página de administración, tipos de base, pruebas SSR, requisitos, decisiones y trazabilidad. Sin dependencias nuevas ni cambios de lockfile.
- `supabase migration up --local` aplicó únicamente en local `20261214040000_manage_invitations.sql`. `supabase gen types typescript --schema public` regeneró los tipos. `supabase test db` pasó 111 comprobaciones en seis archivos. `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10 pruebas.
- La primera verificación de tipos coincidió con una compilación que compartía caché y falló al renombrar un directorio de Vite en Windows. Al repetirla aparecieron dos avisos de tipo de evento obsoleto. Se sustituyó FormEvent por SubmitEvent. Verificación final en una copia aislada con `npm run check` sin diagnósticos, `npm run build` correcto, `npm test` con 28 pruebas, `npm exec -- playwright test --config playwright.invitation.config.ts` con 13 y `npm exec -- playwright test` con 11. Total de 173 comprobaciones aprobadas.
- Chromium a 390 y 1280 px sin desbordamiento. Se comprobó descarga de tres enlaces sintéticos, edición y reemisión. La vista local conserva tres grupos de prueba. No se probaron dispositivos físicos, logs de alojamiento ni datos reales. Sin envíos ni despliegue. Pendientes DP-03 y DP-12. Mario Palma aprobó la 6.2 y autorizó subir la rama e integrarla en `develop`. La subfase 6.3 de registro manual y reporte queda sin iniciar hasta nueva autorización.

### 14 de diciembre de 2026 · Subfase 6.3 aprobada

Mario Palma solicitó la 6.3 tras aprobar la 6.2. Rama `feature/fase-6-3-asistencia` sobre `7b67de4` de `develop`. [Guía, criterios y capturas](guia-operacion.md). RF-07, RF-08 y RF-18. Aplican DP-06 a DP-09.

- Se añadieron Attendance, AttendanceRow y sus estilos, dominio y esquema de asistencia, endpoints rsvp y export, servicio y repositorio, migración, pruebas SQL y unitarias. Se actualizaron el panel, rutas protegidas, tipos de base, pruebas SSR y documentación. La descarga privada y el informe comparten protección de texto CSV. Las mutaciones usan un lector JSON común con límites por endpoint. Sin nuevas dependencias ni cambios al lockfile.
- `supabase migration up --local` aplicó `20261214050000_attendance_snapshot.sql` y `20261214060000_admin_only.sql` únicamente en local. `supabase gen types typescript --schema public` regeneró los tipos. `supabase test db` pasó 122 comprobaciones en siete archivos. `npm exec -- vitest run --config vitest.integration.config.ts` pasó 10 pruebas.
- `npm run check` sin diagnósticos y `npm run build` correcto. `npm test` pasó 32 pruebas, `npm exec -- playwright test --config playwright.invitation.config.ts` pasó 13 y `npm exec -- playwright test` pasó 11. Total de 188 comprobaciones aprobadas.
- En Chromium a 320, 390 y 1280 px se comprobó ausencia de desbordamiento. El filtro de revisión mostró un grupo, la descarga del administrador incluyó los cuatro y el administrador completó ambos recorridos con una sola cuenta. La respuesta coincidente mantuvo el total de tres personas. Sin cuentas reales, mensajes, respaldos reales ni despliegue. Pendientes validación física y operativa, custodia y retención antes de publicación. La subfase 7.1 queda sin iniciar.
- Mario Palma actualizó DP-09 durante la revisión de 6.3. [ADR-004](adr/004-administrador-unico.md) sustituye la separación de roles. Se comprobó que una membresía operator no inicia sesión ni obtiene datos ni registra cambios. No se promovieron cuentas. Mario Palma aprobó el 14 de diciembre de 2026 la subfase 6.3, incluido el CSV general, y autorizó el commit, la publicación de la rama y el merge a `develop`.
- Mario Palma solicitó una entrega general y aprobó cifrado en servidor con reemisión inicial confirmada. [ADR-005](adr/005-entrega-general.md). Se actualizó el panel, la configuración de entorno, el servicio, el repositorio y el CSV. Se añadió el módulo de cifrado y se aplicó `20261214070000_private_delivery.sql` en local. Sin dependencias nuevas. La vista previa de cinco grupos se canceló sin reemitir. En un evento sintético separado se descargaron dos archivos idénticos de cuatro grupos tras recargar. Las pruebas cubren también revocación, cambios de clave, confirmación obsoleta y preservación del RSVP. Pendientes la configuración y respaldo de la clave en el entorno autorizado y la comprobación del dominio público.

### 14 de diciembre de 2026 · Subfase 7.1 aprobada

Mario Palma autorizó iniciar 7.1 tras integrar 6.3 en `develop` mediante `ad8849e`. Rama `feature/fase-7-1-pruebas-seguridad`. [Informe y matriz de pruebas](qa/seguridad.md) para RF-05–09 y RF-18. Mario Palma aprobó la subfase y autorizó subir la rama e integrarla en develop. La validación alojada sigue pendiente. Se mantienen abiertas DP-03, DP-04 y DP-12. Sin despliegue ni inicio de 7.2.

### 14 de diciembre de 2026 · Subfase 7.2 aprobada

Mario Palma solicitó la 7.2 tras aprobar la 7.1 e integrarla en `develop` mediante `c96f0fc`. Rama `feature/fase-7-2-qa-visual`. [Informe visual](qa/visual.md) y [rendimiento](qa/rendimiento.md). El 15 de diciembre de 2026 Mario Palma aprobó la 7.2 y autorizó subir la rama e integrarla en develop. Pendientes dispositivos físicos, lector de pantalla, zoom nativo e INP de campo. Sin despliegue ni inicio de 7.3.

### 15 de diciembre de 2026 · Subfase 7.3 aprobada

Mario Palma autorizó el piloto desde `develop` tras aprobar la 7.2. Rama `feature/fase-7-3-piloto-release` sobre `3070f91`. [Informe RF-01–18](qa/piloto.md) y [lista de aprobación](checklist-release.md). 193 comprobaciones de regresión aprobadas y recorrido de ambas invitaciones locales verificado. El 15 de diciembre de 2026 Mario Palma aprobó la entrega técnica y autorizó subir la rama e integrarla en develop. Quedan pendientes la revisión de los novios y las condiciones de R6. Sin tag, despliegue, importación real, envío ni inicio de la fase 8.

El 15/12/2026 Mario Palma autorizó expresamente publicar sin música (DP-05, RF-13) y conservar la portada sin frase de bienvenida adicional (DP-10, RF-15). Confirmó en la conversación de 7.3 que la estética y los textos siguen pendientes de revisión por Mario Portillo y Dorita España.

### 15 de diciembre de 2026 · Subfase 8.1 aprobada

Mario Palma solicitó preparar 8.1 desde `develop` tras integrar 7.3 en `604faec`. Confirmó el visto bueno de los novios a la versión del piloto, hasta 150 invitados y preferencia de mínimo coste. Rama `feature/fase-8-1-despliegue`. [Informe y criterios](deploy.md), [restauración sintética](rollback.md), [operación](operacion.md). R6 pendiente. Mario autorizó crear la organización Supabase Free y dos proyectos vacíos. Se verificaron ambos en estado Healthy. Con autorización posterior se configuró Auth y se aplicaron las 11 migraciones únicamente en boda-pruebas mediante el editor SQL. Ensayo con reversión, historial, RLS, permisos y límite SQL verificados. Mario autorizó el borrador gratuito de Netlify y la clave exclusiva de la rama revision. Se verificaron HTTPS, SSR, respuesta web y aislamiento de grupos sintéticos. Se validaron denegación sin membresía, acceso con rol admin, lectura del informe y cierre de sesión. Se revocó el permiso temporal. La restauración remota transaccional verificó nueve tablas y el ensayo Docker volvió a pasar. Free carece de copias administradas. Mario autorizó copias externas de pruebas en su perfil, diarias a las 19:00, sin eliminación. Se añadieron backup-preview.mjs, check-backup-crypto.mjs e install-preview-backup.ps1. Dos archivos verificados, tarea con resultado 0 y recuperación independiente documentada en rollback.md. Sin cambios en dependencias ni migraciones. Sin compras, publicación productiva, carga real ni inicio de 8.2.

Mario Palma aprobó el 15/12/2026 la subfase 8.1 en la rama feature/fase-8-1-despliegue y autorizó su publicación en GitHub e integración en develop. La aprobación excluye producción. R6 permanece abierto y no se autoriza la carga real.

### 15 de diciembre de 2026 · Corrección editorial previa a 8.2 aprobada

Mario Palma aprobó el borrador revisado y autorizó subir la rama e integrarla en `develop` el 15/12/2026. Producción queda fuera de esta autorización.

Rama fix/ajustes-invitacion-antes-8-2 desde 7cd1093. Mario Palma pidió ajustar portada, dedicatoria, ubicación, mensaje de asistencia, regalos y contacto. Confirmó mantener el plazo de respuesta y autorizó el número de Dorita solo en el borrador para esta entrega. Sin inicio de 8.2, cambios de base de datos remota ni publicación de producción.

Se verificaron los dos enlaces de prueba en el [borrador actualizado](https://app.netlify.com/projects/boda-md-pruebas-81/deploys/6b21c8ce13e7d059421ce90d), incluidos el texto exacto del plazo, los cupos en asistencia y el destino de WhatsApp sin enviar mensajes. npm run check, npm test, npm run test:e2e y npm run test:private pasaron con 196 pruebas. La primera ejecución SSR falló por un espacio supuesto entre nombre y flecha. Se corrigió la aserción y se repitió la batería privada completa. Sin dependencias ni migraciones nuevas.

## 8.2 · Carga, emisión y entrega · 15/12/2026

Preparación técnica en revisión por Mario Palma. Rama `feature/fase-8-2-entrega` desde `develop` en `71b227b`, con 8.1 y el ajuste editorial aprobados. RF-05 a RF-07 y RF-18. Sin cambios de arquitectura, dependencias, migraciones, permisos ni despliegues.

Mario Palma facilitó el Excel. Se comprobó en privado la correspondencia fila por fila del CSV y se ejecutó el validador local sin errores. Mario Palma resolvió la discrepancia con el resumen al confirmar los cupos de la hoja de detalle. La nueva validación local coincidió con los 47 grupos y 127 pases aprobados. Entregará personalmente el CSV a los novios, registrará las respuestas recibidas por Dorita España y les enviará el listado de confirmados. Ninguna de estas decisiones autoriza la carga en producción.

| Criterio del plan | Evidencia y estado |
| --- | --- |
| Filas resueltas y totales conciliados | [Validador](../scripts/validar-entrega.ts), [pruebas](../tests/unit/entrega.test.ts) y [emisión local](../tests/preview/admin-ssr.spec.ts) con dos grupos sintéticos, cuatro pases y dos enlaces. Pendientes la carga real y su conciliación. |
| Entrega confidencial y respaldo | [Procedimiento](entrega.md) y exclusiones de Git verificadas para los cuatro nombres de archivo. Pendientes custodia, respaldo cifrado recuperable y entrega personal. El CSV en claro permite abrir todas las invitaciones. |
| Piloto y recepción confirmados | Probados en local los destinos individuales, metadatos genéricos, formulario y conciliación. Pendientes piloto autorizado, contacto de soporte definitivo, recepción y aprobación del reparto por los novios. |

Se crearon la guía de entrega, el validador, sus pruebas unitarias y el [ejemplo sintético](../tests/fixtures/grupos-sinteticos-8-2.csv). Se ampliaron la prueba SSR administrativa, `.gitignore` y los documentos de operación, contenido, decisiones, requisitos, trazabilidad, registro y [control de salida](checklist-release.md).

El comando de ejemplo de la guía confirmó dos grupos y cuatro pases. `npm run check` terminó sin errores ni advertencias, con una sugerencia previa de fase 4. `npm test` pasó 39 pruebas. `npm run test:private` pasó 122 SQL, 11 de integración, compilación Astro y 15 SSR. El primer intento SSR perdió un módulo generado al coincidir con la comprobación de Astro. Se repitió la batería completa por separado. `npm run test:e2e` pasó 12 pruebas. Total de 199 pruebas aprobadas. `git diff --check` y `git check-ignore` correctos.

Sin datos reales en el repositorio. Producción, importación, piloto real, distribución y envío de mensajes sin ejecutar por falta de insumos y autorizaciones específicas. R6 sigue pendiente. La revisión técnica no cierra 8.2 ni inicia 8.3, cierre de RSVP, reporte y retiro de información.

## Ajustes de invitación durante la pausa de 8.2 · 16/12/2026

Mario Palma solicitó cambiar el inicio al 16 de enero de 2027 a las 18:30 en Guatemala. Se actualizaron la celebración, la cuenta regresiva, el calendario y el piloto local. «Tu asistencia» indica los espacios del grupo en singular o plural. Cupos y cierre de RSVP sin cambios.

En la rama de 8.2 pasaron las 199 pruebas de las mismas cuatro baterías, incluida la compilación. La primera comprobación del piloto encontró la versión anterior en memoria. Tras reiniciar el servidor local, `node scripts/check-pilot.mjs` verificó las vistas de uno y cuatro espacios y el calendario. Sin cambios de dependencias, migraciones, datos reales ni entornos remotos. Pendiente revisión.

Mario Palma aprobó los ajustes el 16/12/2026 y autorizó actualizar únicamente el [borrador de Netlify](https://app.netlify.com/projects/boda-md-pruebas-81/deploys/6b22cc1765808f445d34d502). Se verificaron las 18:30, el contador visible y los mensajes de dos y cuatro espacios en los dos grupos sintéticos existentes. Calendario con inicio a las 00:30 UTC del 17 de enero y salud HTTP 200. Sin envíos, importaciones ni publicación en producción. Pendiente revisión de los novios.

## Música al abrir el sobre · 16/12/2026

Mario Palma aportó el MP3 y confirmó el permiso de uso web y la actualización del [borrador de pruebas](https://app.netlify.com/projects/boda-md-pruebas-81/deploys/6b22d003d39dfe4c9ba7ecd6). RF-13 y DP-05 quedan actualizados. [Control de audio](movimiento-audio.md) con inicio al abrir, omisión silenciosa, bucle, pausa y reanudación. Sin dependencias ni migraciones nuevas.

Pasaron `npm run check`, `npm test`, `npm run test:e2e` y `npm run test:private` con 199 pruebas y compilación. El primer recorrido esperó una sección de asistencia ausente en el caso sintético. Se corrigió el destino del desplazamiento y se repitieron las pruebas de navegador y la batería privada. Se verificó el MP3 contra el original. En Netlify se comprobó el control al abrir, pausar, reanudar y desplazarse. Pendiente revisión en teléfonos físicos y aprobación del cambio. Producción intacta.

## 8.2 · Preparación de la salida solicitada el 16/12/2026

Mario Palma aprobó los cambios con música y pidió pasar a producción. El CSV privado volvió a validar 47 grupos y 127 pases. Las 11 migraciones coinciden con la base de integración. Supabase mostró el proyecto productivo activo en el plan gratuito. La auditoría de npm registró 13 avisos moderados, ninguno alto ni crítico.

Pasaron `node scripts/rehearse-recovery.mjs` con 150 respuestas sintéticas y reintentos y `node scripts/check-deployment.mjs` con HTTP 200 para el origen de prueba correcto y 503 para los dos casos de configuración incorrecta. Se preparó la separación de respaldos y pasó el ensayo local de custodia y generación del rol con un identificador ficticio. No acredita recuperación productiva. Pendientes la activación efectiva, el acceso administrativo, la carga, el piloto real y el acuse privado.

## R6 · Autorización de Mario Palma del 16/12/2026

Mario Palma aprobó expresamente las cuatro propuestas y confirmó la aprobación de los novios del borrador con música. Autoriza commit, push e integración en develop y main, producción gratuita con credenciales exclusivas y carga de 47 grupos con 127 pases tras verificar el sitio. La referencia de contenido es el borrador de música anterior. Registrar el SHA definitivo con el despliegue. Las pruebas físicas de iOS, Android, WhatsApp y accesibilidad quedan pendientes antes del reparto. El piloto real y el acuse de los novios requieren evidencia independiente.

Netlify asignó mario-y-dorita-2027.netlify.app sin conectar el repositorio. Se mantienen el cierre exclusivo del 06/01/2027 a las 00:00 y la celebración del 16/01/2027 a las 18:30. Los enlaces vencen el 01/02/2027 a las 00:00 en Guatemala. Mario Palma asume administración, soporte y custodia de respaldos cifrados diarios a las 19:00. Revisar la conservación el 28/02/2027 sin eliminación automática.

## Cómo registrar una entrega

Añade una entrada por subfase con su estado, rama, base, referencia revisada y entregables. Registra los criterios, comandos y resultados, las decisiones que cambian el alcance, los riesgos y la evidencia correspondiente. Para un RF verificado, indica versión, prueba, resultado y enlace a la evidencia. Registra la aprobación de Mario Palma con fecha y referencia antes de marcar el cierre.
