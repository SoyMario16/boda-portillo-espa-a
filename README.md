# boda-portillo-espa-a

Invitación digital para Mario Portillo y Dorita España. La subfase 1.1 prepara el entorno local y una página de verificación técnica de Astro, React y Tailwind.

## Instalación local

Usa Node.js 24.19.0, fijado en `.nvmrc`, y npm 11.17.0. En Windows con nvm-windows, selecciona Node con `nvm use 24.19.0` después de instalar esa versión mediante nvm.

```bash
npm ci
npm exec -- playwright install chromium
npm run dev
```

Abre [la página de verificación](http://127.0.0.1:4321/) y pulsa **Comprobar React**. La página funciona sin archivo `.env`, cuentas externas ni Docker. `.env.example` documenta las variables previstas para las futuras integraciones.

Con Astro en ejecución, [la ruta de salud](http://127.0.0.1:4321/api/health) devuelve HTTP 200 y `{"status":"ok"}`. Su respuesta comprueba disponibilidad HTTP.

En desarrollo, [el catálogo local](http://127.0.0.1:4321/__ui) muestra la paleta Champagne Luxury, los recursos y los estados de los controles. La ruta se registra únicamente con `npm run dev`.

```bash
curl -i http://127.0.0.1:4321/api/health
```

## Comandos de verificación

| Comando | Propósito |
| --- | --- |
| `npm run check` | Verificar tipos de Astro, React y pruebas en modo estricto. |
| `npm run build` | Generar los artefactos locales de Netlify. |
| `npm test` | Verificar con Vitest que GSAP incluye los plugins seleccionados. |
| `npm run test:e2e` | Arrancar Astro en el puerto 4321 y verificar HTML, Tailwind, hidratación y reglas axe en Chromium. Ejecutar con ese puerto libre. |
| `npm audit` | Revisar los avisos del árbol completo de dependencias. |
| `npm audit --omit=dev` | Revisar los avisos de dependencias de ejecución. |
| `npm exec -- supabase --version` | Verificar el binario local de Supabase. |

Consulta [el diagnóstico de la subfase 1.1](docs/diagnostico-stack.md) para ver versiones, compatibilidad y resultados.

El workflow de GitHub Actions instala Chromium y sus dependencias del sistema en el runner Linux. Reproduce los chequeos con `npm ci`, `npm run check`, `npm test`, `npm run build` y `npm run test:e2e`. El informe de CI usa `npm audit --audit-level=none` para mostrar hallazgos durante el desarrollo.

## Documentación del proyecto

- [Alcance y fuentes de verdad](docs/alcance.md)
- [Requerimientos](docs/requerimientos.md) y [trazabilidad](docs/trazabilidad.md)
- [Decisiones pendientes](docs/decisiones-pendientes.md) y [registro de subfases](docs/registro-subfases.md)
- [Arquitectura, entornos y pipeline](docs/arquitectura.md)
- [Reglas del repositorio para Codex](AGENTS.md)
