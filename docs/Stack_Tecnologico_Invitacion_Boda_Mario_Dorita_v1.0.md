# Especificación del stack tecnológico

## Invitación digital premium · Mario Portillo y Dorita España

**Versión:** 1.0 | **Fecha:** 12 de diciembre de 2026  
**Estado:** Propuesta técnica de implementación basada en la entrevista con los clientes  
**Tipo:** Landing page personalizada por invitado o familia, con gestión de asistencia  
**Fecha de boda:** 16 de enero de 2027  
**Cierre de confirmaciones:** 5 de enero de 2027 (hora de corte pendiente de validar)

---

## 1. Propósito y alcance

Desarrollar una invitación digital elegante, clásica y moderna, de identidad propia, con una experiencia visual premium y animaciones cuidadas. Cada invitación se abrirá mediante un enlace individual que identifica al invitado o grupo familiar y muestra sus pases asignados. La asistencia podrá confirmarse mediante un formulario web o por WhatsApp.

La ausencia de fotografías es una decisión de alcance, no una carencia que deba suplirse con imágenes de parejas ficticias. El diseño se apoyará en tipografía editorial, monograma, ilustraciones vectoriales, ornamentos, texturas discretas y movimiento.

El entregable se plantea como una aplicación web full-stack ligera, no como una SPA genérica ni como un sistema empresarial complejo. Se reutilizará infraestructura para futuras invitaciones sin imponer el mismo diseño a todos los clientes.

### 1.1 Fuentes y precedencia

- [Cuestionario respondido por los clientes](https://docs.google.com/spreadsheets/d/1Ccg3FJ995kaF9QEX7c_wOjX58vEIzQvqoP8HyevdwxA/edit), pestaña `Respuestas de formulario 1`, fila 2, columnas A:AC; consultado el 12/12/2026.
- [Invitación de referencia](https://invitacion-boda-junior-kristhel.glasmmydigital.com/), indicada por los clientes. Referencia estética y funcional, no una autorización para copiar sus recursos ni su código.
- Aclaración posterior del desarrollador: confirmación por formulario **y** WhatsApp, enlaces personalizados con cantidad de personas y exclusión definitiva de fotografías. Esta aclaración prevalece sobre la respuesta anterior de WhatsApp únicamente y la sesión fotográfica «Por definir».

## 2. Requisitos derivados de la entrevista

| ID | Requisito | Estado / alcance |
|---|---|---|
| RF-01 | Nombres: Mario Portillo y Dorita España | Confirmado |
| RF-02 | Boda el 16/01/2027 | Confirmado |
| RF-03 | Paleta Champagne Luxury; estilo elegante, clásico y moderno | Confirmado |
| RF-04 | No incluir fotografías ni galería | Confirmado por aclaración posterior |
| RF-05 | Enlace individual con nombre y número de pases | Confirmado |
| RF-06 | Lista de invitados ya disponible | Confirmado; archivo/listado aún no recibido |
| RF-07 | Confirmación mediante formulario y WhatsApp | Confirmado por aclaración posterior |
| RF-08 | Fecha límite de confirmación: 05/01/2027 | Confirmado; falta definir hora exacta |
| RF-09 | Se permite asistencia de niños | Confirmado; regla de cómputo de pases pendiente |
| RF-10 | Lugar indicado: Salon los Abuelos, para ceremonia y recepción | Pendiente: también se contestó que NO son en el mismo lugar |
| RF-11 | Horario proporcionado: 6:00 p. m. | Pendiente: no se identifica actividad ni otros horarios |
| RF-12 | Lluvia de sobres | Confirmado; texto final pendiente |
| RF-13 | Música de fondo | Confirmado; canción, archivo y licencia pendientes |
| RF-14 | Cuenta regresiva y botón para guardar fecha | Confirmado |
| RF-15 | Sin historia de la pareja ni frase especial aportada | No incluir historia; cualquier copy nuevo requiere aprobación |
| RF-16 | Sin código de vestimenta ni colores reservados | No incluir sección de vestimenta; la paleta elegida es de diseño |
| RF-17 | Nombres de padres no proporcionados | Omitir salvo indicación posterior |
| RF-18 | Gestión de lista, pases y confirmaciones desde un panel privado | Recomendación técnica para operar el sistema; alcance comercial por aprobar |

**No asumir:** que las 6:00 p. m. corresponden a la ceremonia; que ambos eventos se celebran en el mismo sitio; que la paleta es obligatoria para los invitados; ni que los niños cuentan o no cuentan como pases. La publicación definitiva y el calendario requieren fecha, hora y ubicación validadas.

## 3. Decisión arquitectónica

### 3.1 Stack base seleccionado

| Capa | Tecnología | Aplicación concreta |
|---|---|---|
| Framework | Astro, versión estable compatible | HTML semántico, páginas estáticas y renderizado bajo demanda |
| UI interactiva | React + `@astrojs/react` | Sobre interactivo, RSVP, contador, controles de audio y panel administrativo |
| Lenguaje | TypeScript en modo estricto | Contratos, tipos de datos y seguridad de mantenimiento |
| Estilos | Tailwind CSS 4 + `@tailwindcss/vite` + CSS nativo | Sistema de diseño, responsividad, tokens CSS y composiciones propias |
| Animaciones | GSAP 3 + ScrollTrigger + SplitText + DrawSVG | Coreografía de apertura, títulos, ornamentos y transiciones |
| Integración GSAP | `@gsap/react` cuando aplique | Ciclo de vida de animaciones React, limpieza y scopes |
| Vectores / diseño | Figma + SVG optimizado con SVGO | Monograma, sello, filigranas e iconos propios |
| Tipografía | Fontsource o WOFF2 locales | Bodoni Moda + Jost; subconjuntos con caracteres españoles |
| Iconos | `lucide-react` o SVG accesibles | Ubicación, calendario, audio y acciones funcionales |
| Formularios | React Hook Form + Zod | Validación y estados del RSVP; revalidación en servidor |
| API | Endpoints de Astro ejecutados en Netlify Functions | Validar invitaciones, RSVP y operaciones administrativas |
| Base de datos | Supabase PostgreSQL | Eventos, invitaciones familiares, confirmaciones y auditoría mínima |
| Autenticación | Supabase Auth + `@supabase/ssr` (según integración) | Acceso privado de administradores; no exige cuenta al invitado |
| Acceso a datos | `@supabase/supabase-js` + migraciones SQL | Consultas tipadas, restricciones e integridad |
| Audio | HTMLAudioElement | Música activada por interacción, pausa/reanudación |
| Calendario | Generación de `.ics` y enlace de Google Calendar | Añadir la boda al calendario sin acceso a cuenta del invitado |
| Ubicación | Enlace externo de Google Maps | Navegación al lugar una vez verificado; sin mapa embebido obligatorio |
| Hosting | Netlify + `@astrojs/netlify` | HTTPS, despliegue continuo, previews y funciones serverless |
| Pruebas | Vitest + Playwright + axe-core + Lighthouse | Lógica, flujos, accesibilidad y rendimiento |
| Control de versiones | Git + GitHub + GitHub Actions | Revisión, CI y trazabilidad |
| Entorno | Node.js LTS compatible + npm + Supabase CLI | Instalación reproducible, migraciones y pruebas locales |

Usar versiones estables compatibles al iniciar, documentarlas y fijarlas mediante `package-lock.json` y `.nvmrc` (o equivalente). No utilizar dependencias nightly ni mezclar Tailwind 3 con el mecanismo de integración de Tailwind 4.

### 3.2 Tecnologías evaluadas, pero no incluidas inicialmente

| Tecnología | Decisión |
|---|---|
| Motion / Framer Motion | Opcional si surge una necesidad concreta no cubierta por GSAP o CSS; no duplicar motores. |
| Rive / Lottie | Opcional si se aprueba una ilustración interactiva compleja; SVG + GSAP suficiente inicialmente. |
| Lenis | No instalar de inicio; conservar scroll nativo y accesibilidad. |
| Embla Carousel | Excluido: no hay galería. |
| Cloudinary / almacenamiento de fotos | Excluido: no habrá fotografías; los SVG y audio autorizado pueden servirse como recursos propios. |
| Howler.js | No necesario para una sola pista musical. |
| Three.js / React Three Fiber | No necesario; añade peso y complejidad sin aportar valor esencial. |
| Redux / Zustand | No necesario: estado local y contexto puntual son suficientes. |
| Laravel / backend separado | No necesario: los endpoints Astro cubren el alcance. |
| WhatsApp Business Cloud API | Fuera del MVP; no se presupone aprobación, integración ni automatización de mensajes. |

### 3.3 Justificación de Astro + React

La mayor parte de la invitación consiste en contenido editorial y decorativo. Astro entrega HTML de forma eficiente; React se utiliza únicamente en islas interactivas y herramientas de administración. La ruta individual y los endpoints requieren renderizado bajo demanda, ya que el nombre, los pases y el estado del RSVP se consultan de forma privada y pueden cambiar sin redeploy.

Adoptar una sola capa de API: endpoints Astro desplegados con el adaptador Netlify. No crear una segunda API paralela en `netlify/functions` para las mismas operaciones. Las páginas públicas de información genérica pueden prerenderizarse; los contenidos personalizados y el panel no.

```mermaid
flowchart TD
    A[Invitado o familia] --> B[Astro SSR: invitación personalizada]
    B --> C[HTML + islas React + GSAP]
    C --> D[API de RSVP de Astro]
    C --> W[WhatsApp: conversación manual]
    D --> E[Servicios de dominio y validaciones]
    E --> F[(Supabase PostgreSQL)]
    G[Administrador autorizado] --> H[Panel privado Astro + React]
    H --> I[Supabase Auth]
    H --> J[API administrativa Astro]
    J --> E
    W -. Registro manual por operador .-> H
    N[Netlify] --- B
    N --- D
    N --- J
```

## 4. Dirección artística y diseño sin fotografías

### 4.1 Paleta aprobada: Champagne Luxury

| Token CSS | HEX | Aplicación |
|---|---|---|
| `--color-canvas` | `#FAF7F0` | Fondo marfil dominante |
| `--color-paper` | `#E8DDCC` | Tarjetas, sobre y fondos alternos |
| `--color-champagne` | `#D2BD9E` | Detalles, filigranas y ornamentos |
| `--color-gold` | `#B49767` | Sello, bordes, énfasis decorativo |
| `--color-ink` | `#514333` | Texto, encabezados, botones principales |

```css
:root {
  --color-canvas: #FAF7F0;
  --color-paper: #E8DDCC;
  --color-champagne: #D2BD9E;
  --color-gold: #B49767;
  --color-ink: #514333;
  --font-display: 'Bodoni Moda', Georgia, serif;
  --font-body: 'Jost', Arial, sans-serif;
  --radius-card: 0.25rem;
}
```

**Reglas:** utilizar tinta oscura sobre fondos claros para textos y controles; reservar el dorado y champán claros a detalles no esenciales. Verificar WCAG 2.2 AA: mínimo 4.5:1 para texto normal y 3:1 para texto grande y componentes visuales relevantes. No representar estados solo con color.

### 4.2 Identidad visual propuesta (sujeta a aprobación)

- Monograma original «M & D», diseñado en Figma y exportado a SVG.
- Sobre de papel marfil con sello de cera champán; relieve simulado mediante CSS y SVG.
- Portada tipográfica de gran tamaño con los nombres, fecha y ornamentos vectoriales.
- Recursos decorativos inspirados en papelería de lujo: filetes finos, arcos, filigranas y textura de papel sutil. No utilizar fotografías de personas ni imágenes de stock de parejas.
- Composición editorial, espacios en blanco amplios, jerarquía clara, transiciones suaves y tipografía de alta legibilidad.
- Vista previa de WhatsApp mediante imagen gráfica original con monograma y nombres de los novios, sin nombres de invitados, ni tokens, ni fotografías.
- Figma: aprobar primero dirección artística y prototipo móvil; diseñar estados cerrado, abierto, pendiente, confirmado, rechazado, expirado y enlace inválido.

### 4.3 Experiencia narrativa y animaciones

| Sección | Implementación visual | Tecnología |
|---|---|---|
| 1. Sobre de bienvenida | Sello, solapa y tarjeta; saludo personalizado y pases | CSS 3D / SVG + GSAP Timeline + React |
| 2. Revelación | Nombres y fecha con aparición tipográfica suave | GSAP SplitText + Astro |
| 3. Invitación personalizada | Nombre familiar, pases reservados y CTA | Astro SSR + React donde se necesite |
| 4. Cuenta regresiva | Días, horas, minutos, segundos; estado final al llegar el evento | React + Date API |
| 5. Detalles del evento | Bloques de ceremonia/recepción según datos confirmados | Astro + ScrollTrigger |
| 6. Calendario y ubicación | Acciones claras, iconos vectoriales | Astro + ICS + enlace externo |
| 7. Regalos | Lluvia de sobres, icono y mensaje aprobado | Astro + DrawSVG opcional |
| 8. Confirmación | Formulario limitado a pases, WhatsApp, estados | React Hook Form + Zod + API |
| 9. Cierre | Monograma y agradecimiento sin fotografías | Astro + SVG + GSAP |

Animación de apertura propuesta: 1–1.5 s aproximadamente; botón para omitir y acceder directamente. El contenido útil no dependerá de completar animaciones. Usar `transform` y `opacity` principalmente, aplicar `gsap.matchMedia()` y respetar `prefers-reduced-motion`; limpiar timelines y ScrollTriggers al desmontar. No secuestrar el scroll ni ocultar permanentemente contenido si JavaScript falla. El estado de apertura no constituye confirmación de asistencia.

## 5. Enlaces personalizados y reglas de negocio

### 5.1 Formato del enlace

```text
https://<dominio-aprobado>/i/<token-opaco>
```

Ejemplo de contenido (invitado de demostración, no registro real):

> Mario Palma y familia  
> Hemos reservado para ustedes 4 pases.  
> Confirmen su asistencia antes del 5 de enero de 2027.

Un enlace por grupo familiar o invitación individual. No crear páginas físicas por invitado, ni usar nombres, números de teléfono o IDs secuenciales en URLs. No construir la lista dentro del bundle ni en archivos JSON públicos.

### 5.2 Emisión y acceso

1. Importar o registrar las invitaciones con nombre para mostrar y pases enteros positivos.
2. Generar en servidor un token aleatorio de 32 bytes mediante CSPRNG (`crypto.randomBytes(32)`), codificado en base64url. Guardar solo SHA-256 del token, con índice único.
3. Entregar el enlace completo al operador en el momento de emisión; permitir una exportación de entrega al generar un lote (manejarla como información confidencial). Si se pierde el enlace original, emitir uno nuevo e invalidar el anterior. No prometer recuperar el token desde su hash.
4. Al abrir la ruta, validar formato, hash, evento, estado activo y política de vigencia. Renderizar exclusivamente los datos de esa invitación; no mostrar contactos ni otros grupos.
5. El invitado puede responder sin cuenta. El enlace es una credencial de posesión y puede reenviarse: no equivale a verificación de identidad. Informar de ello a los novios; una verificación adicional, si se exige, debe cotizarse.
6. No hacer mutaciones de estado por GET: vistas previas de WhatsApp, crawlers y precarga no deben confirmar ni consumir pases.
7. Tras el plazo de RSVP, conservar la visualización informativa hasta la fecha de caducidad aprobada y bloquear cambios web, salvo decisión explícita de los novios.

### 5.3 Formulario de confirmación

| Campo | Regla propuesta |
|---|---|
| Nombre del grupo | Solo lectura, obtenido en servidor |
| Pases asignados | Solo lectura, obtenido en servidor |
| ¿Asistirán? | Sí / No |
| Cantidad de asistentes | Entero 1..pases si responde sí; 0 si responde no |
| Comentario | Opcional y breve, únicamente si se aprueba incluirlo |

Ejemplo: para 4 pases, puede registrar 1, 2, 3 o 4 asistentes, o declinar con 0. El servidor debe rechazar 5, números negativos, decimales y datos manipulados. No exigir nombres de acompañantes ni datos de menores si no son necesarios. La asistencia de niños está permitida; pendiente definir si cada niño consume un pase o si existe una excepción. Hasta validarlo no habilitar reglas especiales.

**Estados:** `pending`, `confirmed`, `declined`. El cierre, revocación o expiración del enlace son estados de disponibilidad distintos del estado RSVP.

Propuesta: permitir actualizar una respuesta hasta el cierre, con confirmación visual, registro de fecha/canal y control de concurrencia. Si los novios prefieren una sola respuesta definitiva o cambios solo por administrador, ajustar antes de producción.

### 5.4 WhatsApp como segundo canal

Usar `https://wa.me/<numero-internacional>?text=<mensaje-codificado>` con el número aprobado por los novios (dígitos internacionales, sin signos ni espacios). El mensaje puede incluir el nombre del grupo y los pases, sin token completo ni otros datos innecesarios.

- Abrir WhatsApp no significa que se envió un mensaje ni que se confirmó la asistencia.
- El invitado debe enviar el mensaje de forma voluntaria; no enviar mensajes automáticamente.
- El operador recibe la respuesta y la registra en el panel privado, utilizando `source = whatsapp`.
- El formulario y WhatsApp comparten una única confirmación vigente por grupo. No sumar dos veces una misma familia.
- Si existe una respuesta previa contradictoria, el panel debe advertirlo y exigir revisión antes de reemplazarla; guardar historial mínimo.
- Si no se aprueba el panel completo, ofrecer una consola interna protegida de operación o proceso controlado equivalente. No dejar la sincronización como una promesa sin implementar.

La automatización mediante WhatsApp Business y webhooks no forma parte del alcance base; requiere evaluación adicional de permisos, costos, privacidad y manejo de errores.

## 6. Modelo de datos propuesto

PostgreSQL, UUID internos y migraciones versionadas. Un único evento inicial, con `event_id` para facilitar aislamiento y reutilización futura, sin construir un SaaS multiusuario completo.

| Tabla | Campos principales | Restricciones |
|---|---|---|
| `events` | `id`, `slug`, `couple_display_name`, `starts_at`, `timezone`, `rsvp_deadline_at`, `invitation_expires_at` | slug único; timestamps con zona; inicio y vigencias validados |
| `invitations` | `id`, `event_id`, `display_name`, `reserved_passes`, `token_hash`, `active`, `created_at`, `updated_at` | FK evento; token hash único; pases > 0 |
| `rsvps` | `invitation_id`, `status`, `attendee_count`, `source`, `updated_at`, `version` | PK/FK invitación; una respuesta vigente; reglas por estado; versión para concurrencia |
| `rsvp_history` | `id`, `invitation_id`, `old_status`, `new_status`, `old_count`, `new_count`, `source`, `actor_id` nullable, `created_at` | Solo escritura controlada; acceso privado |
| `event_admins` | `event_id`, `user_id`, `role` | PK compuesta, FK evento y usuario Auth; roles permitidos |

`source`: `web`, `whatsapp`, `admin`. `pending` puede representarse por ausencia de registro RSVP; si se persiste, el conteo es NULL y no existe confirmación efectiva. `declined` exige 0; `confirmed` exige 1..reserved_passes. Dado que los pases están en otra tabla, imponer el máximo en una operación transaccional (función SQL/RPC o capa transaccional equivalente), no en un `CHECK` entre tablas. Bloquear/serializar cambios sobre la invitación y su respuesta, incluyendo reducción de pases por debajo de asistentes confirmados. Revalidar plazo y estado dentro de la transacción; si cambió la versión, devolver conflicto y permitir recargar. Mantener historial junto a la actualización en la misma transacción. Si se usa RPC, restringir su ejecución y fijar `search_path` de forma segura; evitar funciones privilegiadas innecesarias.

### 6.1 Gestión mínima propuesta

Panel privado para importar CSV UTF-8 (`display_name,reserved_passes`), previsualizar errores, detectar posibles duplicados sin fusionar familias por nombre automáticamente, generar enlaces, revocar/reemitir, editar datos y registrar confirmaciones de WhatsApp. Resumen de grupos pendientes, confirmados y rechazados; pases asignados y personas confirmadas; exportación CSV sin tokens ni hashes por defecto. Separar cantidad de grupos y cantidad de asistentes. Neutralizar fórmulas de hoja de cálculo al exportar texto introducido por usuarios. El alcance visual del panel y acceso directo de los novios requieren aprobación comercial.

## 7. API y rutas

| Método / ruta | Responsabilidad | Acceso |
|---|---|---|
| `GET /` | Portada genérica sin datos de invitado, o indicación de enlace requerido | Público |
| `GET /i/[token]` | Render SSR de invitación válida y estado actual | Token |
| `POST /api/rsvp` | Validar token y actualizar RSVP de forma atómica | Token + validación de origen |
| `GET /api/calendar.ics` | Archivo genérico de evento aprobado | Público o token según privacidad del evento |
| `GET /admin` | Resumen e invitaciones | Auth + rol de evento |
| `POST /api/admin/invitations` | Alta individual / importación validada | Auth + rol |
| `PATCH /api/admin/invitations/[id]` | Edición, revocación/reemisión mediante acción explícita | Auth + rol |
| `POST /api/admin/rsvp` | Registro/actualización manual de asistencia | Auth + rol |
| `GET /api/admin/export` | Exportar reporte de asistencia | Auth + rol |

Contrato orientativo de formulario (valores ilustrativos):

```json
{
  "token": "<token-opaco>",
  "status": "confirmed",
  "attendeeCount": 3,
  "expectedVersion": 0
}
```

El servidor obtiene la invitación a partir del token; nunca confía en el nombre, los pases, el canal, el `event_id` ni la hora aportados por el cliente. Respuesta de éxito mínima: estado, asistentes confirmados, fecha de modificación y versión. Errores: `400/422` datos inválidos, `404` enlace inválido/revocado con mensaje genérico, `409` actualización concurrente, `410` confirmación cerrada, `429` límite de solicitudes, `500` error genérico sin detalles internos. Una respuesta repetida no genera asistentes adicionales.

## 8. Seguridad, privacidad y confiabilidad

- HTTPS y secretos exclusivamente del servidor (`SUPABASE_SECRET_KEY`); nunca usar prefijo `PUBLIC_` para secretos. Preferir las claves publishable/secret actuales de Supabase. Las secret keys eluden RLS: las operaciones con ellas necesitan autorización explícita en servidor; no confiar en RLS como protección de dichas consultas.
- Activar RLS en todas las tablas expuestas, sin lectura/escritura anónima de invitaciones ni RSVP. El panel usa sesión Auth y políticas de pertenencia a evento; cada endpoint verifica rol y ámbito. Las operaciones privilegiadas se aíslan en módulos server-only.
- Deshabilitar registro público administrativo, usar cuentas autorizadas y MFA cuando sea viable. Cookies de sesión seguras según SDK, validación CSRF/Origin en mutaciones administrativas y del RSVP, control de intentos y rate limiting persistente o de plataforma; no confiar en contadores en memoria serverless.
- `Cache-Control: private, no-store` en rutas personalizadas, panel y respuestas privadas; comprobar en Netlify que el CDN no sirve datos cruzados. Metadatos Open Graph genéricos, `X-Robots-Tag: noindex, nofollow`, `Referrer-Policy: no-referrer`, evitar trackers y recursos de terceros innecesarios. `noindex` no es control de acceso.
- No registrar tokens ni nombres completos en logs técnicos, errores o analítica. Revisar también los logs automáticos de CDN/hosting, restringir acceso y retención; la URL puede quedar en historial o en plataformas de mensajería. Validar y escapar contenido, configurar CSP compatible con Astro/GSAP sin permisos amplios innecesarios.
- No recopilar información personal innecesaria, datos de menores ni teléfonos si no son imprescindibles. Informar finalidad de RSVP y canal WhatsApp; acordar plazo de conservación y borrado posterior a la boda. Exportaciones y enlaces son confidenciales.
- Respaldo de la lista y respuestas antes del cierre y del evento; validar recuperación y documentar límites del plan Supabase/Netlify. Ante falla temporal, ofrecer WhatsApp sin afirmar que el RSVP web quedó registrado.

## 9. Fechas, calendario y música

### 9.1 Zona horaria

Zona del evento: `America/Guatemala`. Usar timestamps con zona (`timestamptz`) y almacenar instantes UTC; mostrar hora local de Guatemala independientemente del país desde el que se abra el enlace.

- Evento: 16/01/2027. Las 18:00 son un dato de entrevista **sin actividad identificada**. No fijar hora de inicio definitiva hasta confirmarla.
- RSVP: 05/01/2027. Propuesta de cierre inclusivo durante todo ese día: límite exclusivo `2027-01-06T00:00:00-06:00`; requiere aprobación. Aplicar en servidor, no por hora del teléfono.
- El contador depende del inicio real del evento; durante desarrollo usar fixture claramente marcado. Tras la fecha, mostrar estado «Llegó el gran día» o texto aprobado.
- Generar ICS con UID estable, DTSTAMP, DTSTART, ubicación y DTEND solo si se conoce, escape de texto y formato válido. Enlace de Google Calendar con los mismos datos; no inventar hora final. Hasta aprobación del horario, usar una fecha de todo el día si los novios lo autorizan, o no publicar el botón definitivo.

### 9.2 Música

Una pista autorizada por los novios y con derechos de uso correspondientes; título todavía pendiente. Servir audio comprimido localmente o desde alojamiento autorizado. Activarlo solo después de una acción del usuario (abrir invitación o pulsar reproducir), contemplar que Safari/WhatsApp bloqueen autoplay y ofrecer control visible de pausa/reproducción. No bloquear el acceso por error de audio; evitar carga anticipada pesada. No descargar ni extraer audio de plataformas sin autorización.

## 10. Arquitectura de código

```text
wedding-mario-dorita/
├── public/
│   ├── audio/                    # Solo pista autorizada
│   ├── illustrations/            # SVG originales
│   └── og/                       # Gráfica genérica sin datos privados
├── src/
│   ├── components/
│   │   ├── sections/             # Envelope, Hero, EventDetails, Gifts, Finale
│   │   ├── interactive/          # Countdown, RSVPForm, AudioControl
│   │   ├── admin/                # UI administrativa
│   │   └── ui/                   # Componentes accesibles compartidos
│   ├── animations/               # Timelines, scroll, motion preference
│   ├── config/                   # wedding.ts, theme.ts (sin invitados)
│   ├── domain/                   # Reglas puras: pases, estados, plazos
│   ├── schemas/                  # Zod: RSVP, importación, administración
│   ├── server/
│   │   ├── auth/                 # Sesión y autorización
│   │   ├── services/             # InvitationService, RsvpService, AdminService
│   │   ├── repositories/         # Acceso Supabase, sin lógica visual
│   │   └── security/             # Token, rate limit, validación de origen
│   ├── layouts/
│   ├── styles/                   # Tokens, base, tipografía, componentes
│   ├── utils/                    # Fecha, ICS, WhatsApp
│   ├── pages/
│   │   ├── index.astro
│   │   ├── i/[token].astro
│   │   ├── admin/index.astro
│   │   └── api/                  # Endpoints delgados
│   └── middleware.ts
├── supabase/
│   ├── migrations/
│   └── seed.sql                  # Exclusivamente datos ficticios
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── .nvmrc
├── astro.config.mjs
├── netlify.toml
├── package.json
├── package-lock.json
└── README.md
```

**Reglas de implementación:** endpoints delgados (parseo, autorización, invocación de servicio, respuesta); UI sin consultas privilegiadas; servicios orquestan reglas; repositorios encapsulan acceso a datos; validación compartida con Zod y validación definitiva en servidor. Evitar sobreingeniería: sin microservicios, event bus ni CQRS para este MVP.

## 11. Inicialización y configuración

Comandos orientativos, no ejecutados; revisar las versiones y requisitos de Node soportados al iniciar:

```bash
npm create astro@latest wedding-mario-dorita
cd wedding-mario-dorita
npx astro add react netlify
npm install tailwindcss @tailwindcss/vite
npm install gsap @gsap/react lucide-react
npm install @fontsource-variable/bodoni-moda @fontsource-variable/jost
npm install react-hook-form @hookform/resolvers zod
npm install @supabase/supabase-js @supabase/ssr
npm install -D vitest @playwright/test @axe-core/playwright @lhci/cli svgo supabase
```

La inicialización de Astro puede instalar React y TypeScript como parte de su flujo; seleccionar TypeScript estricto. No instalar plugins GSAP por separado si se distribuyen dentro de `gsap`. Añadir `astro check` y sus dependencias de desarrollo cuando lo solicite el CLI. Ejemplo de configuración:

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  adapter: netlify(),
  vite: { plugins: [tailwindcss()] },
});
```

En `src/styles/global.css`: `@import "tailwindcss";`. Importar en layouts. Marcar `export const prerender = false` en las rutas privadas/dinámicas; las estáticas pueden seguir prerenderizadas. Configurar `site` con el dominio definitivo cuando se apruebe. Usar el adaptador oficial para construir y empaquetar funciones; verificar comportamiento con Netlify en un preview.

Variables de entorno (`.env.example`, sin valores reales):

```dotenv
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
SITE_URL=
WEDDING_TIMEZONE=America/Guatemala
WHATSAPP_NUMBER=
```

Separar entornos local/preview/producción y sus bases de datos. No importar datos reales de invitados en previews públicos ni en CI. Configurar secretos runtime desde Netlify y no subir `.env` a GitHub. Mantener configuración editorial no sensible en `wedding.ts` y tema en tokens CSS; el estado operativo de plazos y asistentes reside en la base de datos.

## 12. Calidad, pruebas y despliegue

### 12.1 Objetivos de calidad (no resultados medidos)

| Indicador | Objetivo |
|---|---|
| LCP | ≤ 2.5 s en escenario móvil representativo |
| CLS | ≤ 0.1 |
| INP | ≤ 200 ms como objetivo de experiencia real |
| Lighthouse móvil | ≥ 90 rendimiento y accesibilidad, en configuración documentada |
| Animaciones | Cercanas a 60 FPS cuando lo permita el dispositivo |
| Pantallas | Desde 320 px; sin scroll horizontal |
| Accesibilidad | WCAG 2.2 AA como objetivo; revisión manual además de axe |

Mantener fuentes y SVG optimizados, carga diferida del audio, hidratación selectiva de React y CSS ligero. Evitar dependencias de fotografía inexistente. El rendimiento SSR depende del hosting, base de datos y conexión; medir en dispositivo real. Probar Chrome Android, Safari iOS, navegadores internos de WhatsApp y desktop, incluida navegación con teclado y lector de pantalla.

### 12.2 Casos de aceptación imprescindibles

- [ ] Un enlace válido muestra exclusivamente el nombre y pases del grupo correcto.
- [ ] Dos enlaces distintos no comparten información por caché, estado ni API.
- [ ] Token inválido, revocado o manipulado muestra mensaje seguro sin datos de terceros.
- [ ] Una familia de cuatro puede confirmar 1..4, declinar con 0 y nunca superar 4; probar manipulación directa de API.
- [ ] Reenvío del formulario, doble clic y concurrencia no duplican asistentes ni sobrescriben silenciosamente una versión nueva.
- [ ] Se aplica fecha de cierre en servidor, incluyendo prueba antes/en/después del límite y zonas horarias distintas.
- [ ] Abrir WhatsApp no altera RSVP; el operador registra la respuesta y el reporte no duplica grupos.
- [ ] Usuario sin sesión o sin rol no puede consultar, importar, exportar ni modificar invitaciones de ningún evento ajeno.
- [ ] Importación CSV valida nombres, pases y duplicados potenciales; exportación neutraliza fórmulas y no revela tokens.
- [ ] La vista previa del enlace no incluye datos del invitado ni provoca confirmaciones.
- [ ] El botón de calendario usa fecha/hora/ubicación aprobadas; el enlace Maps abre el lugar correcto.
- [ ] Música se puede pausar y la página funciona si su reproducción falla.
- [ ] Navegación accesible y funcional con animaciones reducidas; no hay secciones de fotografía, galería, vestimenta ni historia no aprobadas.
- [ ] Pruebas de carga razonables para la cantidad de invitados, una vez se conozca; revisar cuotas y errores del hosting.

### 12.3 Pipeline y producción

GitHub Actions: `npm ci`, chequeo de tipos Astro, lint si se configura, Vitest, build y Playwright sobre entorno de prueba. Deploy previews en Netlify; producción únicamente tras revisión y aprobación. Aplicar migraciones revisadas antes de publicar cambios dependientes; disponer de plan de rollback y exportación de respaldo. Configurar dominio/HTTPS, no-cache privado, acceso a logs y monitorización básica sin datos personales. Probar los enlaces reales con un grupo piloto antes de emitir el lote. No almacenar lista o tokens reales en issues, commits ni fixtures.

## 13. Plan de implementación y entregables

La fecha crítica para publicar no es la boda, sino el cierre de RSVP del **5 de enero de 2027**. Calendario propuesto, no compromiso contractual; presupone recepción oportuna de insumos. Priorizar el flujo funcional y una entrega suficientemente anterior al cierre.

| Fase | Fechas objetivo | Entregable / salida |
|---|---|---|
| 1. Cierre de requisitos y UI | 12–14 dic 2026 | Pendientes resueltos, Figma móvil, monograma, copy y paleta aprobados |
| 2. Base técnica y datos | 15–17 dic | Repo, Astro/React, migraciones, tokens, Auth, entorno de prueba |
| 3. Invitación visual | 16–19 dic | Sobre, portada, secciones, contador, calendario y animaciones |
| 4. RSVP y operación | 17–20 dic | Formulario, WhatsApp, importación y consola/panel mínimo acordado |
| 5. QA y aprobación | 21–22 dic | Pruebas funcionales, seguridad, móvil, accesibilidad y piloto |
| 6. Publicación y entrega | 23 dic (objetivo) | Dominio, enlaces individuales, guía de operación, respaldo inicial |
| 7. Cierre y reporte | 5–6 ene 2027 | Cierre según hora aprobada, reporte y respaldo |
| 8. Evento y cierre de datos | 16 ene 2027 y después | Sitio disponible según acuerdo, exportación y retiro de datos programado |

Las fases 2–4 pueden solaparse, pero no se debe publicar si persisten inconsistencias de horario/ubicación o fallas de seguridad/RSVP. Si hay poco tiempo, eliminar adornos avanzados antes que reducir pruebas, control de pases o privacidad.

## 14. Pendientes para los clientes y decisiones comerciales

| Prioridad | Confirmar / recibir |
|---|---|
| Bloqueante | Dirección y enlace Maps de ceremonia y recepción; aclarar contradicción «mismo salón» frente a «No». |
| Bloqueante | Actividad correspondiente a las 6:00 p. m., horario real de inicio y demás horarios que quieran mostrar. |
| Bloqueante | Lista de familias/invitados con nombre exacto y cantidad de pases. |
| Bloqueante | Número de WhatsApp autorizado para recibir confirmaciones y quién las registra. |
| Bloqueante | Regla de niños respecto del cupo, tratamiento de cambios y hora de cierre RSVP. |
| Alta | Canción y permiso de uso; si no llega, publicar sin música solo con autorización. |
| Alta | Aprobar monograma, ornamentación, texto de bienvenida, agradecimiento y lluvia de sobres. |
| Alta | Acordar panel mínimo o completo, accesos, exportación y soporte posterior. |
| Alta | Dominio, presupuesto de hosting/BD y titularidad de cuentas. |
| Media | Fecha de expiración de enlaces, disponibilidad tras el evento y política de eliminación de datos. |

No incluir sin nueva aprobación: fotografías, galería, historia, nombres de padres, código de vestimenta, hospedaje, pagos, transferencia bancaria, envío masivo automático, WhatsApp Business API o panel SaaS multi-boda.

Los planes gratuitos o de pago de Netlify y Supabase deben revisarse al contratar y según volumen, condiciones comerciales, cuotas y continuidad; no se asume un costo cero ni disponibilidad ilimitada. Presupuestar por separado dominio, servicios, diseño, desarrollo, importación, operación, soporte y funcionalidades administrativas.

## 15. Referencias técnicas oficiales

Verificadas para orientar la arquitectura el 12/12/2026; confirmar versiones concretas y condiciones de licencia al instalar.

- [Astro — integración Netlify y renderizado bajo demanda](https://docs.astro.build/en/guides/integrations-guide/netlify/)
- [Astro — estilos y Tailwind CSS](https://docs.astro.build/en/guides/styling/)
- [Netlify — Astro](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/)
- [GSAP — instalación](https://gsap.com/docs/v3/Installation/)
- [GSAP — ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [GSAP — SplitText](https://gsap.com/docs/v3/Plugins/SplitText/)
- [GSAP — DrawSVG](https://www.gsap.com/docs/v3/Plugins/DrawSVGPlugin/)
- [GSAP — matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/)
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase — claves API](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase — seguridad de datos](https://supabase.com/docs/guides/database/secure-data)
- [Supabase — Auth](https://supabase.com/docs/guides/auth)

## 16. Decisión final

**Astro + React + TypeScript + Tailwind CSS 4 + GSAP + SVG/Figma + Supabase PostgreSQL/Auth + Netlify** constituyen la base tecnológica de esta invitación. Zod, React Hook Form, Playwright y Vitest complementan la implementación.

El valor diferencial será una experiencia visual de papelería digital de lujo sin fotografías, junto con un sistema real y seguro de invitaciones personalizadas y confirmación centralizada por dos canales. La prioridad técnica es entregar enlaces funcionales, proteger los datos y evitar que se excedan los pases; la prioridad estética es conseguir elegancia y movimiento sin sacrificar legibilidad ni rendimiento.

Este documento es una especificación propuesta, no evidencia de que las dependencias estén instaladas, el sistema esté construido o las pruebas hayan sido ejecutadas. Las decisiones no confirmadas están identificadas como propuestas o pendientes para aprobación.
