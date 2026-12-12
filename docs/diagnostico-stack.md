# Diagnóstico e instalación del stack · Subfase 1.1

## Diagnóstico inicial

- Windows x64, build 26200. Node.js 24.19.0 LTS (Krypton), npm 11.17.0 y Git 2.50.1.windows.1. Se reutilizó Node instalado para evitar cambios globales.
- Docker CLI 29.1.3. La consulta al motor Docker Desktop desde el sandbox devolvió acceso denegado. El binario de Supabase y las pruebas de esta entrega no necesitan el motor. La verificación del entorno PostgreSQL local corresponde a 3.1.
- Git limpio al iniciar, `main` alineada con la referencia local `origin/main`, con dos commits (`5e21062` y `0d584ab`). Existían el README y los dos documentos de alcance. No se encontró `AGENTS.md`, manifiesto npm, migraciones, pruebas ni código de aplicación. Se creó la rama local `feature/fase-1-1-diagnostico-stack`.
- Astro, Playwright, Supabase y Netlify CLI no estaban disponibles en PATH. Los primeros tres se instalaron como herramientas locales. La compilación con el adaptador oficial cubre el chequeo local requerido y permite diferir Netlify CLI. Figma queda como herramienta externa.
- El registro público de npm devolvió `ENOTFOUND` desde el sandbox. La comprobación de red autorizada fuera del sandbox respondió correctamente.

## Alcance y decisiones abiertas

El producto será una invitación editorial sin fotografías, con enlaces privados para grupos, cupos reservados y un RSVP vigente compartido por el formulario web y el registro manual de WhatsApp. La boda está prevista para el 16 de enero de 2027 y el cierre de RSVP para el 5 de enero de 2027. Faltan validar sede y Maps de ceremonia y recepción, actividad de las 18:00 y demás horarios, lista y pases, número y operador de WhatsApp, canción y licencia, cómputo de niños, hora de corte, modificaciones, vigencia, textos y alcance administrativo. El lugar de ceremonia y recepción figura como coincidente y distinto en la entrevista. Estas decisiones quedan abiertas.

El stack (§ 13) propone iniciar con requisitos y UI y permite solapamientos. El plan asigna ese trabajo a fases posteriores y exige revisar cada subfase. La autorización explícita de Mario Palma identifica 1.1 como entrega inicial. Ambos originales se preservan y la discrepancia de cronograma queda para su revisión.

## Matriz de versiones

Versiones estables consultadas en los metadatos del registro oficial el 12 de diciembre de 2026. Los paquetes directos llevan versión exacta y el lockfile resuelve sus dependencias transitivas.

| Tecnología | Existente | Seleccionada | Licencia | Compatibilidad y justificación |
| --- | --- | --- | --- | --- |
| Node.js | 24.19.0 | 24.19.0 | MIT | LTS en el equipo. Cumple los requisitos de Astro, Vite, Tailwind, Supabase y las herramientas de pruebas. |
| npm | 11.17.0 | 11.17.0 | Artistic-2.0 | npm de la instalación existente. Cumple el mínimo de Astro y escribe lockfile v3. |
| `astro` | Ausente | 7.5.1 | MIT | CLI local, SSR y Vite 8. Requiere Node ≥22.23.4 y npm ≥9.6.5. |
| `@astrojs/react` | Ausente | 7.1.10 | MIT | Renderizado e hidratación de islas. Sus pares incluyen React 19 y Oxc. |
| `@astrojs/netlify` | Ausente | 8.2.15 | MIT | Adaptador oficial. Declara Astro `^7.0.0` y Vite `^8.4.1`. |
| `@astrojs/check` | Ausente | 0.9.12 | MIT | Chequeo de archivos Astro y TypeScript. Declara TypeScript 5 o 6. |
| `react` | Ausente | 19.3.1 | MIT | Islas interactivas. La integración Astro admite React 19. |
| `react-dom` | Ausente | 19.3.1 | MIT | Renderizador e hidratación. Se alinea con React 19.3.1. |
| `@types/node` | Ausente | 24.19.5 | MIT | Tipos de Node 24 para la configuración y las pruebas. |
| `@types/react` | Ausente | 19.3.3 | MIT | Tipos de React 19 aceptados por la integración de Astro. |
| `@types/react-dom` | Ausente | 19.3.0 | MIT | Tipos del renderizador de React 19. |
| `typescript` | Ausente | 6.0.3 | Apache-2.0 | TypeScript 6.0.3 satisface el rango de Astro Check. El registro ofrece 7.0.2, fuera de ese rango. |
| `tailwindcss` | Ausente | 4.3.5 | MIT | Estilos y utilidades en Tailwind CSS 4. |
| `@tailwindcss/vite` | Ausente | 4.3.5 | MIT | Plugin oficial con soporte de Vite 8. Misma versión que Tailwind. |
| `gsap` | Ausente | 3.15.1 | GSAP Standard, sin cargo | Motor de animación. Distribuye Timeline, ScrollTrigger, SplitText y DrawSVGPlugin. |
| `@gsap/react` | Ausente | 2.1.2 | GSAP Standard, sin cargo | Hook oficial `useGSAP`. Acepta GSAP 3.12.5 o posterior de la rama 3 y React ≥17. |
| `lucide-react` | Ausente | 1.91.0 | ISC | Iconos SVG de importación individual. Acepta React 19. |
| `@supabase/supabase-js` | Ausente | 2.120.0 | MIT | Cliente para datos y Auth. Requiere Node ≥22. |
| `@supabase/ssr` | Ausente | 0.12.7 | MIT | Integración de Auth SSR. Requiere Supabase JS `^2.114.0`. |
| `react-hook-form` | Ausente | 7.93.0 | MIT | Estado de formularios. Acepta React 19 y requiere Node ≥18. |
| `@hookform/resolvers` | Ausente | 7.0.15 | MIT | Adaptador Zod para React Hook Form. Acepta React Hook Form `^7.55.0` y Zod 4. |
| `zod` | Ausente | 4.6.7 | MIT | Validación mediante esquemas de TypeScript. |
| `@fontsource-variable/bodoni-moda` | Ausente | 5.3.1 | OFL-1.1 | Archivos locales de la familia editorial, reservados para la subfase visual. |
| `@fontsource-variable/jost` | Ausente | 5.3.1 | OFL-1.1 | Archivos locales de la familia de lectura, reservados para la subfase visual. |
| `vitest` | Ausente | 5.1.2 | MIT | Verificación automatizada de módulos. Compatible con Node 24 y Vite 8. |
| `@playwright/test` | Ausente | 1.66.0 | Apache-2.0 | Prueba de arranque en navegador y CLI local. Requiere Node ≥20. |
| `@axe-core/playwright` | Ausente | 4.14.1 | MPL-2.0 | Auditoría accesible integrada con Playwright. Requiere Node ≥22.12. |
| `@lhci/cli` | Ausente | 0.17.0 | Apache-2.0 | Herramienta de medición para las subfases de calidad. Requiere Node ≥22.19. |
| `svgo` | Ausente | 4.1.0 | MIT | Optimización de recursos SVG. Requiere Node ≥16. |
| `supabase` | Ausente | 3.6.0 | MIT | CLI de desarrollo local con binario npm específico de plataforma. El entorno completo usa Docker. |

Fuentes oficiales consultadas

- Entorno y reproducibilidad. [Ciclo de Node.js](https://nodejs.org/en/about/previous-releases) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)
- Aplicación y estilos. [Instalación de Astro](https://docs.astro.build/en/install-and-setup/) · [Integración React](https://docs.astro.build/en/guides/integrations-guide/react/) · [Versiones de React](https://react.dev/versions) · [TypeScript](https://www.typescriptlang.org/download/) · [TypeScript en Astro](https://docs.astro.build/en/guides/typescript/) · [Tailwind con Vite](https://tailwindcss.com/docs/installation/using-vite)
- Netlify. [Adaptador oficial Astro](https://docs.astro.build/en/guides/integrations-guide/netlify/) · [Integración de Netlify con Astro](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) · [Versión de Node en build](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/) · [Runtime de Functions](https://docs.netlify.com/build/functions/configuration/#node-js-version-for-runtime)
- Animación, fuentes e iconos. [GSAP](https://github.com/greensock/GSAP) · [GSAP React](https://github.com/greensock/react) · [Licencia de GSAP](https://gsap.com/standard-license/) · [Lucide](https://lucide.dev/guide/react) · [Bodoni Moda](https://fontsource.org/fonts/bodoni-moda/use) · [Jost](https://fontsource.org/fonts/jost/use)
- Datos y formularios. [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started) · [Supabase JS](https://supabase.com/docs/reference/javascript/installing) · [Autenticación SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client) · [React Hook Form](https://react-hook-form.com/get-started) · [Resolvers](https://github.com/react-hook-form/resolvers) · [Zod](https://zod.dev/)
- Calidad. [Vitest](https://vitest.dev/guide/) · [Playwright](https://playwright.dev/docs/intro) · [axe con Playwright](https://playwright.dev/docs/accessibility-testing) · [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/getting-started.md) · [SVGO](https://svgo.dev/docs/introduction/)

## Configuración

Astro se inicializó manualmente en la raíz para conservar los documentos existentes. El adaptador y React se registran en `astro.config.mjs`. Tailwind 4 usa el plugin oficial en la configuración Vite de Astro y una sola importación CSS. Se extiende `astro/tsconfigs/strict`. La página de verificación usa SSR para que el build ejercite la generación de la función Netlify. El botón de la isla se habilita cuando React termina de hidratarla. `.env.example` contiene variables vacías y la zona horaria pública de referencia.

Se desactivó la emulación local de Edge Functions en el adaptador. El emulador reportó un error al iniciar en Windows y la página técnica usa una función SSR de Node. Esta configuración permite probar localmente la ruta con Astro y conserva el empaquetado del adaptador.

## Auditoría de dependencias

`npm audit --json` y `npm audit --omit=dev --json` devolvieron código 1. Cada informe marcó 14 paquetes afectados (13 moderados, 1 alto y 0 críticos), incluidos los paquetes afectados indirectamente. La exclusión de dependencias de desarrollo conserva el resultado porque Astro y el adaptador de Netlify también tienen rutas hacia las dependencias señaladas.

| Paquete con avisos directos | Severidad máxima | Aplicabilidad en la subfase |
| --- | --- | --- |
| `tar@7.5.24` | Alta | Entra por `@netlify/edge-bundler` y `@mapbox/node-pre-gyp`. La página técnica no recibe ni extrae archivos TAR. La corrección completa requiere una rama fuera del rango `^7` pedido por ambos consumidores. |
| `css-what@7.0.0` | Moderada | Entra por SVGO y su analizador de selectores. La página técnica no acepta SVG ni selectores externos. Los consumidores declaran `^7`; los avisos incluidos alcanzan versiones anteriores a 8.1.0. |
| `glob@13.0.7` y `minimatch@10.2.6` | Moderada | Entran por herramientas de empaquetado de funciones. La página técnica no recibe patrones de archivos. Las ramas instaladas quedan limitadas por las dependencias declaradas aguas arriba. |

Referencias de los paquetes señalados. [tar](https://github.com/advisories/GHSA-7c32-79xj-j3jp) · [css-what](https://github.com/advisories/GHSA-4x64-245j-54h4) · [glob](https://github.com/advisories/GHSA-qxr8-q827-836c) · [minimatch](https://github.com/advisories/GHSA-c859-jr93-m5j4)

El árbol conserva los rangos declarados por sus dependencias. Se requiere volver a auditar antes de una publicación, con los paquetes corregidos o una decisión explícita sobre el riesgo residual. La auditoría del lockfile tampoco certifica el comportamiento del runtime alojado. No se aplicó `npm audit fix --force`.

npm también emitió avisos de obsolescencia para dependencias transitivas de OpenTelemetry, `node-domexception` y `glob`. El aviso de `allow-scripts` para el `postinstall` de `esbuild@0.28.1` es informativo en npm 11.17.0. [Política de scripts de npm](https://docs.npmjs.com/cli/v11/commands/npm-approve-scripts/)

## Verificación de la instalación

| Comando | Resultado observado |
| --- | --- |
| `npm install` | Generó el lockfile v3. Instaló 1,014 paquetes en Windows x64. |
| `npm ci` | Reinstaló 1,014 paquetes. El SHA-256 del lockfile coincidió antes y después. |
| `npm ls vite --all` | Vite 8.4.2 en una única resolución, compartida con Astro, React, Netlify, Tailwind y Vitest. |
| `npm exec -- playwright install chromium` | Descargó Chromium y el ejecutable headless 160.0.8195.19. Playwright recuperó automáticamente un reinicio de conexión en la primera descarga. |
| CLI locales con `--version` | Astro 7.5.1, Supabase 3.6.0, Playwright 1.66.0, Lighthouse CI 0.17.0 y SVGO 4.1.0. Supabase necesitó autorización para inicializar su directorio de configuración de usuario. |
| `npm run check` | 8 archivos, 0 errores, 0 advertencias y 0 sugerencias. |
| `npm run build` | Build local completado. El adaptador produjo recursos en `dist/_astro/` y la función SSR en `.netlify/v1/functions/ssr/ssr.mjs`. |
| `npm test` | 3/3 pruebas verificaron la resolución local de ScrollTrigger, SplitText y DrawSVGPlugin. |
| `npm run test:e2e -- --repeat-each=2 --workers=1` | 4/4 ejecuciones aprobadas. Playwright arrancó `npm run dev` y comprobó HTML del servidor, CSS aplicado, hidratación de React y cero incidencias de axe para las reglas configuradas. |

La instalación se verificó en Windows x64. El lockfile también incluye binarios opcionales de Tailwind y Supabase para Linux x64 y todas sus entradas con URL de descarga apuntan al registro oficial de npm con un valor de integridad.

El primer intento E2E dentro del sandbox no pudo crear el directorio local de configuración de Netlify. Un intento posterior observó un clic anterior a la hidratación. La verificación final usó autorización para el directorio local y un botón que espera a React. Se ejecutó el CLI de Lighthouse CI para verificar su versión. Las mediciones de rendimiento, el runtime alojado por Netlify y el entorno de datos en Docker quedan para sus respectivas subfases.

Se comprobó que Git ignora los archivos `.env` locales y los artefactos generados. Los recursos públicos no contienen los nombres de las variables privilegiadas comprobadas ni el prefijo de clave secreta de Supabase. El estado local de Netlify carece de identificador de sitio vinculado. Las dependencias descartadas están ausentes del lockfile y los dos documentos v1.0 conservan sus hashes SHA-256 iniciales.
