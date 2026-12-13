# Arquitectura y entornos

Astro entrega las páginas y aloja la única API. React se usa para islas interactivas y las rutas dinámicas se empaquetan como Netlify Functions. La primera ruta es `GET /api/health`, que comprueba que el servidor responde con HTTP 200 y el objeto JSON `{"status":"ok"}`. La respuesta se sirve con `Cache-Control: no-store` y su contrato se limita a disponibilidad HTTP.

## Límites y contratos

| Ubicación | Responsabilidad y dependencias permitidas |
| --- | --- |
| `src/pages/`, `src/components/`, `src/animations/` | Presentación Astro y React. Las islas usan estado visual, esquemas compartidos y datos mínimos recibidos del servidor. Los componentes cliente importan configuración de `astro:env/client`. |
| `src/pages/api/` | Endpoints Astro. Adaptan HTTP, validan entrada, verifican autorización cuando corresponda, llaman a servicios y traducen el resultado a una respuesta. |
| `src/schemas/` | Validación estructural de entradas y DTO compartidos mediante Zod. Las invariantes permanecen en el dominio y se verifican en servidor. |
| `src/server/services/` | Orquestación de casos de uso con entradas tipadas, resultados explícitos y contratos de repositorio. Los contratos de persistencia se definen junto al caso de uso que los consume. |
| `src/domain/` | Invariantes y tipos del dominio. Código puro, independiente de Astro, React, Supabase y Netlify. |
| `src/server/repositories/` | Implementaciones de persistencia que satisfacen los contratos de los servicios. Incluye el acceso privilegiado a Supabase cuando llegue la subfase autorizada. |
| `src/server/auth/`, `src/server/security/` | Sesión, autorización por evento y controles de seguridad. Sus módulos se consumen por interfaces de servidor. |
| `src/config/` | Esquema tipado de variables de entorno. Se carga desde `astro.config.mjs`. La configuración editorial y visual se incorporará cuando corresponda. |

Los endpoints y el código Astro del servidor componen sus dependencias. El flujo de una operación es navegador → endpoint → servicio → dominio y contrato de repositorio. La implementación de infraestructura depende del contrato del servicio. Cuando una página SSR renderice datos privados, consultará mediante el servicio y entregará únicamente el DTO visible a la isla. Las carpetas reservadas se incorporan con `.gitkeep` hasta que su primera subfase las utilice.

## Variables y aislamiento

| Variable | Contexto Astro | Uso |
| --- | --- | --- |
| `WEDDING_TIMEZONE` | Cliente, pública | Zona de referencia con valor predeterminado `America/Guatemala`. |
| `SITE_URL` | Servidor, pública | URL canónica del entorno cuando esté confirmada. |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Servidor, runtime | Configuración de Supabase con acceso restringido al servidor en esta base. La naturaleza publicable de la clave no cambia. |
| `SUPABASE_SECRET_KEY` | Servidor, runtime | Credencial privilegiada que usa el repositorio de invitaciones para la consulta SSR. |
| `INVITATION_EVENT_ID`, `INVITATION_RATE_LIMIT_SECRET` | Servidor, runtime | Evento consultado por la ruta privada y secreto de 32 bytes para el limitador persistente. [Contrato de la ruta SSR](ruta-privada.md). |
| `WHATSAPP_NUMBER` | Servidor, runtime | Número pendiente de aprobación. Se expondrá únicamente mediante el enlace autorizado cuando corresponda. |

Astro separa el módulo público `astro:env/client` del módulo exclusivo de servidor `astro:env/server`. Los consumidores futuros de las variables opcionales deben validar su presencia al activar la integración. La página técnica y el endpoint de salud funcionan con las variables de servidor ausentes. Mantén los valores locales en `.env`, ignorado por Git. [Variables de entorno en Astro](https://docs.astro.build/en/guides/environment-variables/)

| Entorno | Origen de configuración | Base y datos previstos |
| --- | --- | --- |
| Local | Variables locales cuando se incorporen integraciones. La instalación y la prueba técnica funcionan sin archivo `.env`. | Supabase local en la subfase 3.1 y únicamente datos sintéticos. |
| CI de GitHub | Variables técnicas del workflow y navegador efímero. | Sin base de datos, credenciales de Supabase ni datos de invitados en 1.3. |
| Deploy Preview y Branch Deploy | Valores de Functions restringidos a cada contexto de pruebas en Netlify. | Proyecto de Supabase aislado de producción y exclusivamente datos sintéticos cuando se habilite. |
| Producción | Variables de Functions restringidas al contexto de producción en Netlify. La configuración incorporada en build, como `SITE_URL`, se limita también a su contexto. | Proyecto de Supabase separado, con datos reales únicamente después de autorización. |

Al configurar Netlify, asigna las credenciales por contexto y evita valores compartidos entre producción y previews. En el entorno remoto, verifica la separación antes de activar endpoints dependientes de Supabase. El `netlify.toml` versiona el comando y el directorio de publicación. Esta subfase entrega la configuración local y el contrato de entornos. [Ámbitos y contextos en Netlify](https://docs.netlify.com/build/environment-variables/overview/#value-per-deploy-context)

## Pipeline de calidad

GitHub Actions se ejecuta en pull requests hacia `develop` o `main` y en push a esas ramas. El runner instala Node desde `.nvmrc` y usa npm y el lockfile. Ejecuta `npm ci`, `astro check`, Vitest, el build de Netlify y Playwright con Chromium. Una falla de esos pasos hace fallar el job. El último paso informa los avisos de npm sin convertir el riesgo preexistente en un bloqueo de desarrollo. La fase 7 exige resolver los hallazgos altos o críticos que afecten al candidato a publicación. El workflow tiene permiso de lectura y prescinde de secretos de aplicación. [GitHub Actions para Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs) · [Playwright en CI](https://playwright.dev/docs/ci)

Decisiones registradas. [ADR de arquitectura](adr/001-astro-netlify.md) · [ADR de dependencias y CI](adr/002-dependencias-ci.md)
