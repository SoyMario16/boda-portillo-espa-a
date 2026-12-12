# Plan de implementación por fases

INVITACIÓN DIGITAL PREMIUM  /  MARIO PORTILLO & DORITA ESPAÑA

Versión 1.0 · 12 de diciembre de 2026 · Responsable: Mario Palma · Método incremental con gates de aprobación

8 fases | 24 subfases | 1 prompt ejecutable por subfase

## Objetivo del plan

Dividir el proyecto en entregas pequeñas, ejecutables y verificables. Codex debe implementar una subfase a la vez, mantener arquitectura limpia y no avanzar sin aprobación del responsable. El éxito exige tanto una experiencia visual premium como integridad, seguridad y operación de los enlaces personalizados.

## Fuentes y alcance

Base funcional y técnica: Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md, §§ 1–16 (incluye entrevista de Google Sheets y aclaraciones posteriores). Referencia metodológica: Plan_Implementacion_MVP_Casa_Apuestas_v1.0(1).docx, pp. 2–9 y 10–15: reglas, backlog, criterios, prompts y gates. Se adapta su estructura, no su dominio de apuestas. Los identificadores RF-01 a RF-18 se conservan; las reglas técnicas son criterios derivados, no nuevas peticiones de los novios.

## Alcance y fecha crítica

Mario Portillo y Dorita España; boda 16/01/2027; cierre RSVP 05/01/2027, hora pendiente. Champagne Luxury; sin fotos, galería, historia, vestimenta ni padres. Enlace personalizado, cupos, formulario y WhatsApp; niños permitidos, lluvia de sobres, música, contador y calendario. Panel completo condicionado a acuerdo; operación protegida mínima necesaria. Lugar/horario, número, lista, regla de niños, música y vigencia pendientes. No publicar con pendientes bloqueantes.

## Estrategia de ejecución

Priorizar el flujo vertical seguro sobre adornos complejos. Fase 1 comienza por diagnóstico, CLI e instalación (1.1). Las fases 2–6 pueden usar fixtures sintéticos mientras se esperan insumos, pero cada gate exige sus criterios aplicables. Las fases 7–8 no autorizan producción, importación real ni borrado por sí mismas. Las fechas son objetivos propuestos, no plazos garantizados.

# Hoja de ruta y gates

| Fase | Objetivo temporal propuesto | Hito de salida |
| --- | --- | --- |
| 1. Fundamentos técnicos y gobierno del proyecto | 12–13 dic | R0: instalación reproducible, build y pruebas base en verde; arquitectura y alcance documentados. |
| 2. Requisitos finales y dirección artística | 12–14 dic | R1: prototipo móvil y reglas comerciales aprobadas; pendientes bloqueantes identificados y sin datos ficticios en producción. |
| 3. Base de datos y enlaces personalizados | 14–16 dic | R2: dos familias de prueba aisladas; tokens seguros, RLS y rutas privadas verificadas. |
| 4. Experiencia visual de la invitación | 16–18 dic | R3: invitación completa en preview con contenido verificado o fixtures explícitos, sin fotografías, navegación y movimiento accesibles. |
| 5. Confirmación de asistencia y canales | 18–19 dic | R4: confirmación web y manual coherentes, límites y concurrencia probados. |
| 6. Operación privada y gestión de invitados | 19–21 dic | R5: operador autorizado puede importar, emitir, reconciliar y exportar sin exposición; alcance aprobado. |
| 7. Calidad integral, seguridad y aprobación | 21–22 dic | R6: candidato aprobado, pruebas críticas verdes, contenido validado, riesgos bloqueantes resueltos. |
| 8. Despliegue, cierre y mantenimiento | 23 dic; 5–6 y 16 ene | R7: publicación autorizada, entrega y operación verificadas; cierre y eliminación conforme a política aprobada. |

El 23/12 es una meta de publicación propuesta para dejar margen antes del 05/01. No es una autorización ni garantía. Si se retrasa la aprobación, reducir decoración opcional antes que seguridad, RSVP o pruebas. Fase 8 incluye operación posterior a la publicación.

# 0. Reglas generales para Codex

## 0.1 Reglas obligatorias

- Una sola subfase por ejecución; inspeccionar git status, AGENTS.md, stack, plan, requisitos, migraciones y pruebas existentes. Si falta un archivo, identificarlo; no inventar su contenido. No sobrescribir cambios ajenos.
- Arquitectura: UI Astro/React → endpoints delgados → servicios → dominio/repositorios → Supabase. No SQL privilegiado en UI, no reglas de pases en controladores, no API paralela; evitar sobreingeniería.
- Usar versiones estables compatibles, lockfile, TS estricto; no añadir librerías sin necesidad, licencia y justificación. Mantener migraciones aplicadas inmutables; cambios aditivos y reversión segura.
- No hardcodear secretos, tokens, nombres de invitados ni reglas pendientes. Datos sintéticos en pruebas, previews y CI; no registrar PII ni tokens. No realizar acciones productivas, envíos ni borrados sin autorización.
- Cada cambio tiene pruebas proporcionales: unitarias, SQL/integración, E2E, autorización, concurrencia, accesibilidad según riesgo. No marcar pruebas no ejecutadas como aprobadas.
- Git: main estable, develop integración si se adopta, feature/fase-X-Y-slug por subfase. No hacer push, merge o despliegue sin aprobación; preservar trabajo existente.
- Actualizar documentación, matriz RF→subfase→prueba→evidencia y ADR si cambia una decisión. No cerrar criterio con TODO crítico o supuesto oculto.
- Al terminar: resumen, archivos creados/modificados, comandos y resultados, pruebas pasadas/fallidas/no ejecutadas, migraciones, riesgos, pendientes, evidencia y estado del gate. Detenerse y solicitar revisión.

## 0.2 Definition of Done

- Criterios verificados con evidencia, regresión verde y alcance respetado.
- Cambios revisables, documentación y trazabilidad actualizadas, sin secretos ni PII.
- Gate aprobado por Mario Palma; si existe bloqueo, dejarlo explícito y detenerse.

## 0.3 Protocolo de ejecución

Preparar → diseñar → implementar → verificar → documentar → cerrar. Crear una rama por subfase si el repositorio y permisos lo permiten; no comprometer cambios ajenos. Copiar únicamente el prompt de la subfase activa a Codex junto con las fuentes de verdad.

# Catálogo funcional y trazabilidad

| ID | Requisito | Estado | Subfases dueñas / apoyo |
| --- | --- | --- | --- |
| RF-01 | Nombres de los novios | Confirmado | 2.1, 4.1 |
| RF-02 | Fecha 16/01/2027 | Confirmado | 2.1, 4.2 |
| RF-03 | Champagne Luxury y estilo | Confirmado | 2.2–2.3, 4.1–4.3 |
| RF-04 | Sin fotografías ni galería | Confirmado | 2.2–2.3, 4.1–4.3 |
| RF-05 | Enlace personal y pases | Confirmado | 3.1–3.3, 5.1–5.2, 6.2 |
| RF-06 | Lista de invitados disponible | Falta archivo | 2.1, 6.2, 8.2 |
| RF-07 | Formulario y WhatsApp | Confirmado | 5.1–5.3, 6.3 |
| RF-08 | Cierre 05/01/2027 | Hora pendiente | 2.1, 5.1–5.2, 8.3 |
| RF-09 | Niños permitidos | Regla cupo pendiente | 2.1, 5.1, 6.2 |
| RF-10 | Lugar Salón Los Abuelos | Contradicción pendiente | 2.1, 4.2 |
| RF-11 | 18:00 sin actividad identificada | Pendiente | 2.1, 4.2 |
| RF-12 | Lluvia de sobres | Copy pendiente | 2.1, 4.2 |
| RF-13 | Música | Pista/derechos pendientes | 2.1, 4.3 |
| RF-14 | Contador y calendario | Confirmado; hora pendiente | 4.2 |
| RF-15 | Sin historia ni frase aportada | Omitir | 2.1, 4.2 |
| RF-16 | Sin vestimenta ni colores reservados | Omitir | 2.1, 4.2 |
| RF-17 | Padres no proporcionados | Omitir | 2.1, 4.2 |
| RF-18 | Gestión privada | Propuesta comercial | 6.1–6.3 |

La fase 7 valida regresión de todos los RF; fase 8 verifica entrega, operación y cierre. Los objetivos de calidad y seguridad derivan del stack, no de nuevos requisitos confirmados por clientes.

# Fase 1 · Fundamentos técnicos y gobierno del proyecto

HITO DE SALIDA  /  R0: instalación reproducible, build y pruebas base en verde; arquitectura y alcance documentados.

## Objetivo de la fase

Establecer un entorno reproducible y una arquitectura limpia antes de construir funcionalidades.

## Requerimientos cubiertos

Transversal RF-01–RF-18; calidad, seguridad y mantenimiento del stack, §§ 3, 10–12.

## Backlog de la fase

- Diagnosticar e instalar el stack base y las herramientas CLI.
- Definir fuentes de verdad, reglas de Codex y trazabilidad.
- Configurar separación de capas, entornos y CI.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 1.1 | Diagnóstico, CLI e instalación del stack tecnológico | Alta |
| 1.2 | Fuentes de verdad, alcance y reglas de Codex | Alta |
| 1.3 | Arquitectura, configuración y pipeline de calidad | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R0: instalación reproducible, build y pruebas base en verde; arquitectura y alcance documentados.

## Subfase 1.1 · Diagnóstico, CLI e instalación del stack tecnológico

PRIORIDAD ALTA  /  DEPENDENCIA: Inicio del proyecto

Objetivo: Verificar el entorno y dejar instalada la base técnica compatible, sin implementar la invitación.

Requerimientos cubiertos: Transversal; stack § 3 y § 11.

### Backlog de la subfase

- Inspeccionar Git, estado del repositorio, archivos existentes, SO, Node LTS, npm, Git, Docker (si Supabase local lo requiere) y disponibilidad de Astro, Supabase, Netlify y Playwright CLI; registrar versiones y limitaciones.
- Contrastar requisitos oficiales de Node, Astro, React, adaptador Netlify, Tailwind 4 y GSAP; elaborar matriz versión/compatibilidad/licencia y justificar paquetes. No usar nightly, --force ni --legacy-peer-deps para ocultar conflictos.
- Inicializar Astro en la raíz sin sobrescribir archivos; React, TypeScript estricto, adaptador @astrojs/netlify, Tailwind 4 + @tailwindcss/vite; instalar GSAP y @gsap/react, Lucide, fuentes Bodoni Moda y Jost, React Hook Form, resolvers, Zod, Supabase JS/SSR.
- Instalar dependencias de desarrollo: astro check, Vitest, Playwright, axe, Lighthouse CI, SVGO y Supabase CLI compatible; verificar plugins GSAP incluidos en gsap; Netlify CLI local solo si se necesita para pruebas. Figma es herramienta de diseño, no dependencia npm.
- Fijar Node y lockfile; configurar scripts dev, check, build, test y test:e2e; crear .env.example sin secretos y README con instalación, verificación y comandos. No enlazar ni modificar producción.
- Ejecutar npm ci, chequeo de tipos, build, smoke test y auditoría de dependencias; documentar resultados reales y bloqueos.

### Criterios de aceptación

- [ ] Matriz de diagnóstico y versiones resueltas, con justificación de desviaciones; no se ocultan errores de instalación.
- [ ] npm ci reproduce la instalación desde el lockfile; dev, check y build funcionan en entorno limpio; prueba mínima de arranque exitosa.
- [ ] Integraciones React/Netlify y Tailwind 4 configuradas sin duplicar Vite ni APIs; TS estricto activo.
- [ ] No hay secretos ni dependencias descartadas (galería, fotos, Motion/Lenis, Laravel); no hay código de negocio ni despliegue productivo.

Archivos objetivo (orientativos): package.json, package-lock.json, .nvmrc, astro.config.mjs, tsconfig.json, .env.example, README.md, docs/diagnostico-stack.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 1.1 – Diagnóstico, CLI e instalación del stack tecnológico. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Verificar el entorno y dejar instalada la base técnica compatible, sin implementar la invitación. Ejecuta cada ítem del backlog de 1.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son package.json, package-lock.json, .nvmrc, astro.config.mjs, tsconfig.json, .env.example, README.md, docs/diagnostico-stack.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-1-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 1.2 · Fuentes de verdad, alcance y reglas de Codex

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Convertir entrevista y stack en requisitos trazables y reglas permanentes del repositorio.

Requerimientos cubiertos: RF-01–RF-18.

### Backlog de la subfase

- Conservar el stack original en docs/; redactar alcance, catálogo RF y matriz fase/prueba, distinguiendo confirmado, pendiente y propuesta.
- Registrar contradicción de lugar, actividad de 18:00, lista, teléfono, música, niños, corte y acceso administrativo; no inventar respuestas.
- Crear AGENTS.md con límites, flujo Git, Definition of Done, plantilla de ADR, PR y registro de avances por subfase.
- Definir qué se excluye: fotos, galería, historia, vestimenta, padres, WhatsApp API y SaaS; panel completo condicionado.

### Criterios de aceptación

- [ ] Todos los RF están mapeados y los pendientes tienen responsable y condición de cierre.
- [ ] AGENTS.md exige una sola subfase, pruebas y aprobación; no se incorporan datos reales.
- [ ] Una revisión confirma que ningún requisito pendiente se convirtió en hecho.

Archivos objetivo (orientativos): AGENTS.md, docs/alcance.md, docs/requerimientos.md, docs/trazabilidad.md, docs/decisiones-pendientes.md, docs/adr/, .github/pull_request_template.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 1.2 – Fuentes de verdad, alcance y reglas de Codex. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Convertir entrevista y stack en requisitos trazables y reglas permanentes del repositorio. Ejecuta cada ítem del backlog de 1.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son AGENTS.md, docs/alcance.md, docs/requerimientos.md, docs/trazabilidad.md, docs/decisiones-pendientes.md, docs/adr/, .github/pull_request_template.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-1-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 1.3 · Arquitectura, configuración y pipeline de calidad

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Separar UI, dominio, servicios, repositorios e infraestructura sin crear complejidad innecesaria.

Requerimientos cubiertos: Transversal RF-05, RF-07, RF-18; RNF de mantenibilidad.

### Backlog de la subfase

- Crear estructura de src/domain, schemas, server/services, repositories, auth, security, components, animations y config; definir contratos y dirección de dependencias.
- Establecer endpoints Astro con adaptador Netlify como única API; separar módulos server-only y variables públicas/privadas; definir local, preview y producción con BD separadas.
- Configurar CI GitHub Actions con npm ci, check, lint si se adopta, Vitest, build y Playwright smoke; auditar dependencias y evitar secretos en logs.
- Documentar comandos y prueba de salud sin información privada; ADR para arquitectura y gestión de dependencias.

### Criterios de aceptación

- [ ] UI no importa repositorios privilegiados ni secretos; endpoints iniciales sin lógica de negocio.
- [ ] CI falla si check, build o pruebas fallan; entorno preview no usa credenciales productivas.
- [ ] README permite arrancar una copia limpia; ADR y límites de capas revisados.

Archivos objetivo (orientativos): src/, docs/arquitectura.md, docs/adr/, .github/workflows/ci.yml, netlify.toml, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 1.3 – Arquitectura, configuración y pipeline de calidad. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Separar UI, dominio, servicios, repositorios e infraestructura sin crear complejidad innecesaria. Ejecuta cada ítem del backlog de 1.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/, docs/arquitectura.md, docs/adr/, .github/workflows/ci.yml, netlify.toml, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-1-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 2 · Requisitos finales y dirección artística

HITO DE SALIDA  /  R1: prototipo móvil y reglas comerciales aprobadas; pendientes bloqueantes identificados y sin datos ficticios en producción.

## Objetivo de la fase

Cerrar decisiones que afectan fecha, contenido y reglas; aprobar diseño sin fotografías antes de codificar la experiencia visual.

## Requerimientos cubiertos

RF-01–04, RF-08–17; decisiones operativas RF-06, RF-07 y RF-18.

## Backlog de la fase

- Validar contenido, reglas de RSVP y lista de insumos.
- Diseñar sistema visual Champagne Luxury y prototipo Figma.
- Definir tokens, recursos gráficos y estados accesibles.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 2.1 | Validación de requisitos y contenido editorial | Alta |
| 2.2 | Sistema de diseño y prototipo Figma | Alta |
| 2.3 | Tokens visuales y recursos originales | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R1: prototipo móvil y reglas comerciales aprobadas; pendientes bloqueantes identificados y sin datos ficticios en producción.

## Subfase 2.1 · Validación de requisitos y contenido editorial

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Preparar una ficha de decisiones que el responsable pueda confirmar con los novios.

Requerimientos cubiertos: RF-01–02, RF-06–17, RF-18.

### Backlog de la subfase

- Registrar nombres, 16/01/2027, cierre 05/01/2027, niños permitidos, lluvia de sobres y música; excluir galería, historia, vestimenta y padres.
- Solicitar dirección y Maps de ambos lugares, resolver contradicción de Salón Los Abuelos, identificar actividad de 18:00, horario real de inicio y fin si existe.
- Definir número WhatsApp, custodio de lista, regla de niños/pases, cambios, hora de cierre, expiración y tratamiento de conflictos; validar panel/operación mínima.
- Preparar copy de bienvenida, regalo y despedida para aprobación; separar valores confirmados y placeholders solo de desarrollo.

### Criterios de aceptación

- [ ] Ficha identifica fuentes y decisiones pendientes con dueño; no se inventa horario, canción ni dirección.
- [ ] Se documenta explícitamente cuándo no puede publicarse calendario, contador o RSVP.
- [ ] No se fija regla de niños ni hora de corte hasta aprobación; si faltan decisiones, registrar bloqueo y continuar solo con fixtures en subfases autorizadas.

Archivos objetivo (orientativos): docs/contenido.md, docs/decisiones-pendientes.md, docs/requerimientos.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 2.1 – Validación de requisitos y contenido editorial. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Preparar una ficha de decisiones que el responsable pueda confirmar con los novios. Ejecuta cada ítem del backlog de 2.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son docs/contenido.md, docs/decisiones-pendientes.md, docs/requerimientos.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-2-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 2.2 · Sistema de diseño y prototipo Figma

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Diseñar una invitación de papelería digital premium sin depender de fotografías.

Requerimientos cubiertos: RF-03–04, RF-05, RF-07, RF-12–14.

### Backlog de la subfase

- Crear dirección editorial con fondo #FAF7F0, papel #E8DDCC, champán #D2BD9E, oro #B49767 y tinta #514333; Bodoni Moda y Jost.
- Diseñar portada/sobre, monograma M & D, sello, filigranas, jerarquía tipográfica y ritmo de secciones; sin fotos ni stock de parejas.
- Prototipar móvil 320–430 px y escritorio; estados cerrado, abierto, carga, error, inválido, pendiente, confirmado, declinado y cerrado.
- Preparar guía de contraste, foco, reducción de movimiento y especificación de transiciones. Si no hay acceso Figma, entregar especificación y boceto local claramente marcados para revisión humana.

### Criterios de aceptación

- [ ] Prototipo navegable o especificación visual equivalente revisable; aprobación de dirección por responsable, sin fingir aprobación de clientes.
- [ ] Paleta exacta; texto legible con contraste objetivo AA y estados no dependientes solo del color.
- [ ] Composición propia, sin plantilla genérica, fotos ni elementos copiados; recursos y licencias documentados.

Archivos objetivo (orientativos): docs/diseno-uiux.md, docs/recursos-visuales.md, archivo Figma o enlace aprobado

### Prompt para Codex

```text
Implementa exclusivamente la subfase 2.2 – Sistema de diseño y prototipo Figma. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Diseñar una invitación de papelería digital premium sin depender de fotografías. Ejecuta cada ítem del backlog de 2.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son docs/diseno-uiux.md, docs/recursos-visuales.md, archivo Figma o enlace aprobado. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-2-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 2.3 · Tokens visuales y recursos originales

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Convertir el diseño aprobado en una base visual implementable y reutilizable.

Requerimientos cubiertos: RF-03–04; accesibilidad y rendimiento.

### Backlog de la subfase

- Crear tokens CSS, escalas de tipografía, espaciado, bordes, sombras y movimiento; importar fuentes locales WOFF2 con caracteres españoles.
- Exportar/crear SVG originales del monograma, sello y ornamentos; optimizar con SVGO sin romper accesibilidad ni trazos animables.
- Implementar componentes UI mínimos: botones, separadores, campos y mensajes; estados focus-visible, error y disabled.
- Preparar gráfica Open Graph genérica sin datos de invitados y una página de pruebas solo local/no desplegada públicamente.

### Criterios de aceptación

- [ ] Tokens centralizados; estilos consistentes en móvil/escritorio y sin desbordamiento a 320 px.
- [ ] SVG optimizados con licencias registradas y sin recursos fotográficos.
- [ ] Controles funcionan con teclado y foco visible; no se publica ruta de catálogo de UI.

Archivos objetivo (orientativos): src/styles/, src/components/ui/, src/config/theme.ts, public/illustrations/, public/og/, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 2.3 – Tokens visuales y recursos originales. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Convertir el diseño aprobado en una base visual implementable y reutilizable. Ejecuta cada ítem del backlog de 2.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/styles/, src/components/ui/, src/config/theme.ts, public/illustrations/, public/og/, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-2-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 3 · Base de datos y enlaces personalizados

HITO DE SALIDA  /  R2: dos familias de prueba aisladas; tokens seguros, RLS y rutas privadas verificadas.

## Objetivo de la fase

Implementar una primera vertical segura: grupos, pases, emisión de enlaces y lectura privada por token.

## Requerimientos cubiertos

RF-05–06, RF-08–09, RF-18; seguridad de §§ 5–8.

## Backlog de la fase

- Crear esquema y migraciones reproducibles.
- Implementar emisión, revocación y consulta de invitaciones.
- Proteger el SSR, metadatos y caché de rutas privadas.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 3.1 | Supabase local y modelo de datos | Alta |
| 3.2 | Servicio de invitaciones y tokens opacos | Alta |
| 3.3 | Ruta SSR privada y contrato de presentación | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R2: dos familias de prueba aisladas; tokens seguros, RLS y rutas privadas verificadas.

## Subfase 3.1 · Supabase local y modelo de datos

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Materializar el esquema y restricciones de integridad sin datos reales.

Requerimientos cubiertos: RF-05–09, RF-18.

### Backlog de la subfase

- Inicializar Supabase CLI local si Docker disponible; configurar migraciones versionadas para events, invitations, rsvps, rsvp_history y event_admins.
- Definir UUID, FK, unicidad hash, pases positivos, estados y conteos; máximo entre tablas en transacción, no CHECK cruzado; fijar timestamptz y UTC.
- Activar RLS y denegar acceso anónimo a tablas privadas; crear roles/políticas y permisos mínimos; generar tipos de BD.
- Sembrar dos familias ficticias y evento demo; documentar supabase start/reset y alternativa de proyecto de prueba aislado si entorno local bloqueado.

### Criterios de aceptación

- [ ] Migraciones reproducen esquema limpio y datos sintéticos; no se editan migraciones aplicadas.
- [ ] Anónimo no lee ni escribe datos privados; FK y CHECK rechazan datos inválidos.
- [ ] Tipos y pruebas SQL/integración verifican restricciones; no se toca producción.

Archivos objetivo (orientativos): supabase/config.toml, supabase/migrations/, supabase/seed.sql, src/server/repositories/, src/types/, tests/integration/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 3.1 – Supabase local y modelo de datos. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Materializar el esquema y restricciones de integridad sin datos reales. Ejecuta cada ítem del backlog de 3.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son supabase/config.toml, supabase/migrations/, supabase/seed.sql, src/server/repositories/, src/types/, tests/integration/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-3-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 3.2 · Servicio de invitaciones y tokens opacos

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Emitir enlaces por grupo familiar sin exponer identificadores ni permitir enumeración.

Requerimientos cubiertos: RF-05–06; seguridad y vigencia.

### Backlog de la subfase

- Crear InvitationService y repositorio; token CSPRNG 32 bytes base64url, SHA-256 único almacenado; devolver enlace solo en emisión/reemisión.
- Validar formato, hash, evento, active y expiración; usar mensajes uniformes para inexistente/revocado/expirado; separar vigencia de cierre RSVP.
- Definir alta y reemisión atómicas, invalidar anterior; manejar colisión y evitar recuperación imposible desde hash.
- Aplicar rate limit persistente o de plataforma, no memoria serverless; pruebas con familias ficticias y sin tokens en logs.

### Criterios de aceptación

- [ ] Un token válido identifica solo su grupo y sus pases; tokens manipulados o revocados no entregan información.
- [ ] BD almacena hash, no texto plano; reemisión invalida token anterior y preserva RSVP.
- [ ] GET no muta datos; los tests cubren formato inválido, expiración y aislamiento.

Archivos objetivo (orientativos): src/server/services/InvitationService.ts, src/server/security/, src/server/repositories/, src/domain/, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 3.2 – Servicio de invitaciones y tokens opacos. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Emitir enlaces por grupo familiar sin exponer identificadores ni permitir enumeración. Ejecuta cada ítem del backlog de 3.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/server/services/InvitationService.ts, src/server/security/, src/server/repositories/, src/domain/, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-3-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 3.3 · Ruta SSR privada y contrato de presentación

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Mostrar nombre y pases del invitado con una ruta dinámica segura.

Requerimientos cubiertos: RF-05, RF-08; privacidad.

### Backlog de la subfase

- Implementar /i/[token] bajo demanda, con prerender false y consulta mediante servicio; / genérica sin datos de invitado.
- Definir DTO mínimo (nombre, pases, estado/version necesarios), página de enlace inválido y respuesta segura; no entregar lista, hashes ni claves.
- Aplicar no-store, noindex, nofollow y no-referrer; OG genérico; excluir trackers y terceros; verificar previews de mensajería sin mutaciones.
- Probar dos tokens y navegación alternada en preview; revisar bundling server-only y logs de aplicación/hosting, incluyendo política de retención.

### Criterios de aceptación

- [ ] Familia A nunca recibe datos de B aun con CDN, recarga o preview; no hay PII en OG ni bundle.
- [ ] SSR inválido es seguro y no rompe la experiencia; GET no confirma asistencia.
- [ ] Pruebas verifican headers, HTML y ausencia de credenciales; cualquier limitación de logs del hosting queda documentada y mitigada.

Archivos objetivo (orientativos): src/pages/i/[token].astro, src/pages/index.astro, src/middleware.ts, src/layouts/, tests/e2e/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 3.3 – Ruta SSR privada y contrato de presentación. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Mostrar nombre y pases del invitado con una ruta dinámica segura. Ejecuta cada ítem del backlog de 3.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/pages/i/[token].astro, src/pages/index.astro, src/middleware.ts, src/layouts/, tests/e2e/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-3-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 4 · Experiencia visual de la invitación

HITO DE SALIDA  /  R3: invitación completa en preview con contenido verificado o fixtures explícitos, sin fotografías, navegación y movimiento accesibles.

## Objetivo de la fase

Construir la landing elegante, accesible y fluida siguiendo la dirección artística aprobada.

## Requerimientos cubiertos

RF-01–05, RF-10–17.

## Backlog de la fase

- Implementar sobre, portada y presentación personalizada.
- Construir secciones editoriales y utilidades de evento.
- Añadir animaciones y audio con rendimiento controlado.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 4.1 | Sobre interactivo, portada y personalización | Alta |
| 4.2 | Secciones del evento, regalos, cuenta regresiva y calendario | Alta |
| 4.3 | Animaciones editoriales y música | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R3: invitación completa en preview con contenido verificado o fixtures explícitos, sin fotografías, navegación y movimiento accesibles.

## Subfase 4.1 · Sobre interactivo, portada y personalización

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Crear una apertura memorable sin bloquear el acceso a información importante.

Requerimientos cubiertos: RF-01–05.

### Backlog de la subfase

- Implementar Envelope y Hero con SVG/CSS y GSAP Timeline, monograma M & D, saludo SSR, pases y nombres/fecha.
- Crear apertura y opción omitir, duración objetivo 1–1.5 s, navegación por teclado y foco después de revelar.
- Garantizar acceso al contenido sin JavaScript o con error de animación; no asociar abrir con confirmar asistencia.
- Mantener islas React pequeñas; probar nombres largos, 1 vs varios pases y pantallas 320–430 px.

### Criterios de aceptación

- [ ] Apertura fluida, sin desplazamiento horizontal ni bloqueo; saltar funciona y contenido sigue accesible sin JS.
- [ ] Datos de grupo reales solo provienen del DTO privado; no hay tokens ni nombres de otros grupos.
- [ ] Reduced motion elimina transiciones innecesarias; no hay fotos ni imágenes de pareja.

Archivos objetivo (orientativos): src/components/sections/Envelope/, Hero/, src/animations/, src/pages/i/[token].astro, tests/e2e/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 4.1 – Sobre interactivo, portada y personalización. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Crear una apertura memorable sin bloquear el acceso a información importante. Ejecuta cada ítem del backlog de 4.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/components/sections/Envelope/, Hero/, src/animations/, src/pages/i/[token].astro, tests/e2e/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-4-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 4.2 · Secciones del evento, regalos, cuenta regresiva y calendario

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Completar contenido útil y acciones sin inventar datos no aprobados.

Requerimientos cubiertos: RF-02, RF-10–12, RF-14–17.

### Backlog de la subfase

- Implementar detalles de ceremonia/recepción solo según ficha aprobada, enlace Maps validado, lluvia de sobres y cierre editorial; omitir historia, vestimenta y padres.
- Crear contador React con instante UTC y zona America/Guatemala; manejar inicio pasado y fecha aún no definida; fixture de desarrollo claramente marcado.
- Generar ICS con UID estable, DTSTAMP, DTSTART, escape y DTEND solo si existe; enlace Google Calendar coherente con datos aprobados.
- Añadir pruebas de zona horaria, fechas límite, formato ICS y navegación externa; no filtrar token en referer.

### Criterios de aceptación

- [ ] Calendario, contador y Maps coinciden con datos aprobados o quedan deshabilitados hasta validación; sin horarios inventados.
- [ ] Contador no se vuelve negativo y libera intervalos; ICS válido y sin hora final ficticia.
- [ ] Lluvia de sobres y copy aprobados; no hay secciones fuera de alcance.

Archivos objetivo (orientativos): src/components/sections/EventDetails/, Gifts/, Finale/, src/components/interactive/Countdown.tsx, src/utils/calendar.ts, src/pages/api/calendar.ics.ts

### Prompt para Codex

```text
Implementa exclusivamente la subfase 4.2 – Secciones del evento, regalos, cuenta regresiva y calendario. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Completar contenido útil y acciones sin inventar datos no aprobados. Ejecuta cada ítem del backlog de 4.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/components/sections/EventDetails/, Gifts/, Finale/, src/components/interactive/Countdown.tsx, src/utils/calendar.ts, src/pages/api/calendar.ics.ts. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-4-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 4.3 · Animaciones editoriales y música

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Pulir movimiento, tipografía y audio sin comprometer experiencia móvil.

Requerimientos cubiertos: RF-03–04, RF-13.

### Backlog de la subfase

- Añadir ScrollTrigger, SplitText y DrawSVG con GSAP; scopes/limpieza y matchMedia; priorizar transform/opacity y evitar scroll secuestrado.
- Coreografiar ornamentos, títulos y transición al cierre; evitar animar cada bloque o ocultar información si JS falla.
- Crear reproductor HTMLAudioElement con play/pause, inicio tras gesto y manejo de autoplay bloqueado; solo pista con autorización, sin extraer audio de plataformas.
- Optimizar SVG, fuentes e hidratación; diferir audio, verificar movimiento reducido y medir build/payload preliminar.

### Criterios de aceptación

- [ ] Animaciones no impiden lectura, teclado ni navegación; se limpian timelines y listeners.
- [ ] Música se controla, falla de forma segura y no se reproduce sin gesto permitido; si falta pista, queda pendiente, no se inventa.
- [ ] No se añaden motores duplicados, recursos pesados ni fotografías; capturas y medición de preview documentadas.

Archivos objetivo (orientativos): src/animations/, src/components/interactive/AudioControl.tsx, src/styles/, public/audio/, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 4.3 – Animaciones editoriales y música. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Pulir movimiento, tipografía y audio sin comprometer experiencia móvil. Ejecuta cada ítem del backlog de 4.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/animations/, src/components/interactive/AudioControl.tsx, src/styles/, public/audio/, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-4-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 5 · Confirmación de asistencia y canales

HITO DE SALIDA  /  R4: confirmación web y manual coherentes, límites y concurrencia probados.

## Objetivo de la fase

Cerrar el flujo transaccional de RSVP y unificar formulario con WhatsApp sin duplicar asistentes.

## Requerimientos cubiertos

RF-05, RF-07–09, RF-18.

## Backlog de la fase

- Implementar reglas de negocio y transacción RSVP.
- Construir formulario y estados de respuesta.
- Integrar WhatsApp como canal manual sin confirmación falsa.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 5.1 | Dominio RSVP, transacción y endpoint | Alta |
| 5.2 | Formulario React y estados de confirmación | Alta |
| 5.3 | WhatsApp y reconciliación de respuestas | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R4: confirmación web y manual coherentes, límites y concurrencia probados.

## Subfase 5.1 · Dominio RSVP, transacción y endpoint

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Aplicar reglas de pases y cierre en servidor con integridad concurrente.

Requerimientos cubiertos: RF-05, RF-07–09.

### Backlog de la subfase

- Definir schemas Zod y reglas puras: pending sin conteo efectivo, confirmed 1..pases, declined 0; niños según decisión aprobada, sin datos de menores.
- Implementar RsvpService, RPC/transacción SQL que bloquee invitación, revise token/estado/plazo, valide pases, expectedVersion y registre historial atómico; proteger reducción de pases concurrente.
- POST /api/rsvp con validación de origen, rate limit, DTO mínimo y errores 422/404/409/410/429/500; nunca confiar en pases, canal o fecha del cliente.
- Definir reintento idempotente: misma operación no duplica historial ni conteo; actualización distinta con versión obsoleta produce conflicto. Aplicar política de cambios acordada.

### Criterios de aceptación

- [ ] Para 4 pases se acepta 1–4 o rechazo con 0; 5, negativo, decimal, estados incoherentes fallan.
- [ ] Antes/en/después del corte se prueba con reloj controlado; límite aplicado en servidor y dentro de transacción.
- [ ] Reintentos/concurrencia no duplican personas ni pierden actualización; historial y RSVP son atómicos; RPC no es ejecutable por anónimo.

Archivos objetivo (orientativos): src/domain/, src/schemas/rsvp.ts, src/server/services/RsvpService.ts, src/pages/api/rsvp.ts, supabase/migrations/, tests/integration/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 5.1 – Dominio RSVP, transacción y endpoint. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Aplicar reglas de pases y cierre en servidor con integridad concurrente. Ejecuta cada ítem del backlog de 5.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/domain/, src/schemas/rsvp.ts, src/server/services/RsvpService.ts, src/pages/api/rsvp.ts, supabase/migrations/, tests/integration/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-5-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 5.2 · Formulario React y estados de confirmación

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Permitir confirmar o declinar con una interacción sencilla y confiable.

Requerimientos cubiertos: RF-05, RF-07–09.

### Backlog de la subfase

- Implementar React Hook Form + Zod: nombre y pases de solo lectura, sí/no, selector 1..pases o 0 al declinar.
- Mostrar estados pending/confirmed/declined, envío en curso, error, cerrado y conflicto; impedir doble clic y reintentar con seguridad.
- Mostrar éxito solo tras respuesta del servidor; recargar conserva estado; actualizar hasta cierre si política aprobada.
- Diseñar foco, etiquetas y mensajes aria-live; pruebas de manipulaciones directas, red interrumpida, móviles y sin JS con alternativa WhatsApp.

### Criterios de aceptación

- [ ] Confirmación exitosa coincide con BD; si API falla no aparece confirmación falsa.
- [ ] Formulario no permite exceder cupo, pero el servidor vuelve a validarlo; conflicto permite recargar.
- [ ] El invitado distingue pases reservados de asistentes; todos los estados son accesibles y verificables.

Archivos objetivo (orientativos): src/components/interactive/RSVPForm.tsx, src/schemas/rsvp.ts, src/components/ui/, tests/e2e/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 5.2 – Formulario React y estados de confirmación. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Permitir confirmar o declinar con una interacción sencilla y confiable. Ejecuta cada ítem del backlog de 5.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/components/interactive/RSVPForm.tsx, src/schemas/rsvp.ts, src/components/ui/, tests/e2e/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-5-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 5.3 · WhatsApp y reconciliación de respuestas

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Habilitar un segundo canal sin automatización no contratada.

Requerimientos cubiertos: RF-07, RF-08, RF-18.

### Backlog de la subfase

- Construir wa.me con número internacional aprobado y texto codificado con grupo, respuesta y cantidad; nunca incluir token ni datos innecesarios.
- Mostrar que abrir WhatsApp no equivale a enviar ni confirmar; mantener estado web sin cambios; alternativa si falta número o falla API.
- Definir contrato de registro manual por operador: misma transacción RSVP, source whatsapp, versión e historial; exigir resolución explícita de conflictos.
- Probar enlace, encoding, límites, duplicidad de canal y mensajes de contingencia; no automatizar WhatsApp Business ni envío masivo.

### Criterios de aceptación

- [ ] El clic no modifica BD y no reporta envío realizado; el mensaje es comprensible y no contiene token.
- [ ] Respuesta web y WhatsApp convergen en un único RSVP por grupo; conflicto queda marcado para revisión.
- [ ] Número real y operador se validan antes de publicación; registro operativo se completa en fase 6.

Archivos objetivo (orientativos): src/utils/whatsapp.ts, src/components/interactive/, docs/operacion-rsvp.md, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 5.3 – WhatsApp y reconciliación de respuestas. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Habilitar un segundo canal sin automatización no contratada. Ejecuta cada ítem del backlog de 5.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/utils/whatsapp.ts, src/components/interactive/, docs/operacion-rsvp.md, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-5-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 6 · Operación privada y gestión de invitados

HITO DE SALIDA  /  R5: operador autorizado puede importar, emitir, reconciliar y exportar sin exposición; alcance aprobado.

## Objetivo de la fase

Proporcionar un mecanismo protegido para administrar pases, enlaces y confirmaciones manuales; interfaz completa solo si se contrata.

## Requerimientos cubiertos

RF-05–07, RF-09, RF-18 (propuesta comercial).

## Backlog de la fase

- Configurar Auth y autorización por evento.
- Importar lista y administrar enlaces/pases.
- Registrar WhatsApp y generar reporte operativo.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 6.1 | Autenticación y autorización administrativa | Alta |
| 6.2 | Importación de invitados, pases y emisión de enlaces | Alta |
| 6.3 | Registro manual, auditoría y reporte de asistencia | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R5: operador autorizado puede importar, emitir, reconciliar y exportar sin exposición; alcance aprobado.

## Subfase 6.1 · Autenticación y autorización administrativa

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Proteger toda operación administrativa, tanto UI como endpoints.

Requerimientos cubiertos: RF-18; seguridad transversal.

### Backlog de la subfase

- Acordar panel mínimo, panel completo o consola protegida; registrar decisión antes de implementar UI extensa.
- Configurar Supabase Auth/SSR, alta administrativa no pública, cookies seguras, sesión y roles por event_admins; MFA si viable según alcance.
- Verificar rol y evento en cada endpoint, validar origen/CSRF, rate limit y rutas no-store; aislar secret key en servidor.
- Probar usuarios anónimos, rol insuficiente, evento ajeno y sesión vencida; preparar login/logout o mecanismo de consola autorizado.

### Criterios de aceptación

- [ ] Sin sesión o rol no hay lectura, escritura, exportación ni consulta cruzada.
- [ ] No existe registro público admin; privilegios no se derivan de flags del navegador.
- [ ] Acceso mínimo acordado disponible en entorno de prueba; no se crean cuentas reales sin autorización.

Archivos objetivo (orientativos): src/server/auth/, src/middleware.ts, src/pages/admin/, src/pages/api/admin/, tests/integration/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 6.1 – Autenticación y autorización administrativa. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Proteger toda operación administrativa, tanto UI como endpoints. Ejecuta cada ítem del backlog de 6.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/server/auth/, src/middleware.ts, src/pages/admin/, src/pages/api/admin/, tests/integration/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-6-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 6.2 · Importación de invitados, pases y emisión de enlaces

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Gestionar familias y generar enlaces listos para entregar de forma controlada.

Requerimientos cubiertos: RF-05–06, RF-09, RF-18.

### Backlog de la subfase

- Implementar CSV UTF-8 display_name,reserved_passes: previsualizar, validar nombres y enteros positivos, marcar duplicados potenciales sin fusionar por nombre.
- Alta individual o lote con errores claros y reintentos seguros; utilizar servicio de tokens; exportar enlaces completos solo en emisión bajo acceso privado.
- Permitir editar nombre/pases y revocar/reemitir explícitamente; transacción impide reducir pases por debajo de confirmados.
- Usar exclusivamente datos ficticios en preview/CI; lista real solo mediante canal autorizado en producción tras gate de seguridad.

### Criterios de aceptación

- [ ] CSV inválido no genera filas silenciosas; importación repetida no duplica lotes sin decisión explícita.
- [ ] Reemisión invalida enlace previo; la respuesta vigente permanece; token no se recupera del hash.
- [ ] Operador autorizado puede obtener enlaces de emisión; no aparecen en reporte estándar ni logs.

Archivos objetivo (orientativos): src/server/services/AdminService.ts, src/schemas/import.ts, src/pages/api/admin/invitations/, src/components/admin/, tests/

### Prompt para Codex

```text
Implementa exclusivamente la subfase 6.2 – Importación de invitados, pases y emisión de enlaces. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Gestionar familias y generar enlaces listos para entregar de forma controlada. Ejecuta cada ítem del backlog de 6.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/server/services/AdminService.ts, src/schemas/import.ts, src/pages/api/admin/invitations/, src/components/admin/, tests/. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-6-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 6.3 · Registro manual, auditoría y reporte de asistencia

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Unificar los canales en una fuente confiable para los novios.

Requerimientos cubiertos: RF-07, RF-08, RF-18.

### Backlog de la subfase

- Implementar operación manual WhatsApp por administrador, estado y conteo con misma transacción, control de versión y revisión de contradicciones.
- Mostrar grupos pendientes/confirmados/declinados y totales pases/personas; distinguir conteo de familias de asistentes; filtrar según alcance.
- Exportar CSV sin token, hash ni información innecesaria; neutralizar fórmulas y proteger descarga. Registrar historial y actor.
- Crear guía de operador: gestionar respuestas, cambios fuera de plazo solo si están autorizados, exportar y respaldar; si panel completo no aprobado, ofrecer operación mínima protegida.

### Criterios de aceptación

- [ ] Una familia con respuestas web y WhatsApp cuenta una sola vez; historial permite explicar cambios.
- [ ] Totales concilian con BD; exportación no expone tokens ni ejecuta fórmulas.
- [ ] El operador puede registrar y corregir con autorización; no se da por aprobado acceso directo de novios.

Archivos objetivo (orientativos): src/pages/api/admin/rsvp.ts, src/pages/api/admin/export.ts, src/server/services/, src/components/admin/, docs/guia-operacion.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 6.3 – Registro manual, auditoría y reporte de asistencia. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Unificar los canales en una fuente confiable para los novios. Ejecuta cada ítem del backlog de 6.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son src/pages/api/admin/rsvp.ts, src/pages/api/admin/export.ts, src/server/services/, src/components/admin/, docs/guia-operacion.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-6-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 7 · Calidad integral, seguridad y aprobación

HITO DE SALIDA  /  R6: candidato aprobado, pruebas críticas verdes, contenido validado, riesgos bloqueantes resueltos.

## Objetivo de la fase

Demostrar la calidad del producto antes de importar datos reales y emitir invitaciones.

## Requerimientos cubiertos

RF-01–18 y objetivos de calidad del stack § 12.

## Backlog de la fase

- Regresión funcional y pruebas adversariales.
- Pruebas responsive, accesibilidad y rendimiento.
- Piloto, revisión del cliente y autorización de release.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 7.1 | Pruebas funcionales, concurrencia y seguridad | Alta |
| 7.2 | QA visual, accesibilidad y rendimiento móvil | Alta |
| 7.3 | Piloto y aprobación de contenido y release | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R6: candidato aprobado, pruebas críticas verdes, contenido validado, riesgos bloqueantes resueltos.

## Subfase 7.1 · Pruebas funcionales, concurrencia y seguridad

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Verificar reglas críticas de extremo a extremo y eliminar fugas.

Requerimientos cubiertos: RF-05–09, RF-18; seguridad.

### Backlog de la subfase

- Ejecutar Vitest, integración sobre PostgreSQL real de prueba y Playwright; cubrir token revocado, expirado, dos familias, cupos, cierre y reintentos concurrentes.
- Probar manipulación de cuerpo/API, autorización por evento, RLS, CSRF/origen, rate limiting, caché CDN y prefetch de WhatsApp.
- Revisar XSS, CSP compatible, no-referrer, noindex, secretos en bundle/logs, CSV injection y dependencias; documentar mitigaciones y riesgo residual de enlace reenviado.
- Verificar recuperación de errores y que fallas de red no muestran éxito; generar matriz de evidencias sin PII.

### Criterios de aceptación

- [ ] Todos los casos críticos pasan; no hay vulnerabilidades críticas/altas sin resolver que afecten release.
- [ ] No hay accesos cruzados, duplicaciones ni exceso de pases incluso bajo concurrencia.
- [ ] CI reproduce pruebas; limitaciones reales se registran como bloqueo, no como éxito.

Archivos objetivo (orientativos): tests/unit/, tests/integration/, tests/e2e/, docs/qa/seguridad.md, docs/trazabilidad.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 7.1 – Pruebas funcionales, concurrencia y seguridad. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Verificar reglas críticas de extremo a extremo y eliminar fugas. Ejecuta cada ítem del backlog de 7.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son tests/unit/, tests/integration/, tests/e2e/, docs/qa/seguridad.md, docs/trazabilidad.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-7-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 7.2 · QA visual, accesibilidad y rendimiento móvil

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Asegurar que la elegancia no comprometa rapidez, legibilidad ni compatibilidad.

Requerimientos cubiertos: RF-03–04, RF-10–14; objetivos RNF.

### Backlog de la subfase

- Probar 320 px en adelante, iOS Safari, Android Chrome, desktop y navegador interno WhatsApp en dispositivos disponibles; registrar matriz real de dispositivos.
- Revisar teclado, lector de pantalla, contraste WCAG 2.2 AA objetivo, reduced motion, zoom, fallback de JS/audio y nombres largos; axe automatizado y revisión manual.
- Medir Lighthouse móvil objetivo ≥90 rendimiento/accesibilidad, LCP ≤2.5 s y CLS ≤0.1 en escenario documentado; INP ≤200 ms como objetivo de campo, no fingir medición real.
- Optimizar fuentes, JS, SVG, lazy audio, SSR y animaciones; retirar adornos no esenciales si comprometen estabilidad. Guardar capturas y reportes.

### Criterios de aceptación

- [ ] Sin scroll horizontal ni controles ilegibles; no hay violaciones críticas de accesibilidad sin remediar.
- [ ] Mediciones y condiciones reales documentadas; desviaciones justificadas y aprobadas o bloquean release si críticas.
- [ ] Compatibilidad WhatsApp/iOS se prueba realmente o queda marcada pendiente, nunca simulada como aprobación.

Archivos objetivo (orientativos): tests/e2e/, lighthouse config, docs/qa/visual.md, docs/qa/rendimiento.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 7.2 – QA visual, accesibilidad y rendimiento móvil. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Asegurar que la elegancia no comprometa rapidez, legibilidad ni compatibilidad. Ejecuta cada ítem del backlog de 7.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son tests/e2e/, lighthouse config, docs/qa/visual.md, docs/qa/rendimiento.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-7-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 7.3 · Piloto y aprobación de contenido y release

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Obtener evidencia funcional y validación humana antes de compartir enlaces reales.

Requerimientos cubiertos: RF-01–18.

### Backlog de la subfase

- Preparar preview con familias sintéticas, recorrido de apertura, contador, calendario, RSVP, WhatsApp y operación manual.
- Revisar lista de pendientes: lugar/dirección/horario, teléfono, corte, niños, cambios, música autorizada, expiración, copy y alcance admin.
- Entregar checklist de aprobación al responsable; solicitar revisión de novios sobre estética y textos. No representar aprobación no recibida.
- Documentar candidato, commit/tag, riesgos, plan de rollback, pruebas de humo y criterios de bloqueo. Si no hay música, omitir solo con autorización.

### Criterios de aceptación

- [ ] Evidencia de piloto y aprobación humana registrada; si faltan insumos críticos, release no se aprueba.
- [ ] Sin fotos ni funcionalidades fuera de alcance; fechas y reglas consistentes en todas las pantallas.
- [ ] Candidato identificable, pruebas verdes y plan de reversión documentado.

Archivos objetivo (orientativos): docs/qa/piloto.md, docs/checklist-release.md, docs/decisiones-pendientes.md, docs/trazabilidad.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 7.3 – Piloto y aprobación de contenido y release. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Obtener evidencia funcional y validación humana antes de compartir enlaces reales. Ejecuta cada ítem del backlog de 7.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son docs/qa/piloto.md, docs/checklist-release.md, docs/decisiones-pendientes.md, docs/trazabilidad.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-7-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Fase 8 · Despliegue, cierre y mantenimiento

HITO DE SALIDA  /  R7: publicación autorizada, entrega y operación verificadas; cierre y eliminación conforme a política aprobada.

## Objetivo de la fase

Publicar de forma controlada, operar el RSVP y retirar los datos según el acuerdo.

## Requerimientos cubiertos

RF-05–08, RF-10–14, RF-18; continuidad y privacidad.

## Backlog de la fase

- Configurar producción y recuperación.
- Importar lista real y entregar enlaces de manera confidencial.
- Cerrar confirmaciones, entregar reporte y retirar datos.

## Subfases

| ID | Entrega | Prioridad |
| --- | --- | --- |
| 8.1 | Infraestructura productiva y despliegue controlado | Alta |
| 8.2 | Carga real, emisión y entrega a los clientes | Alta |
| 8.3 | Cierre de RSVP, reporte y retiro de información | Alta |

## Condición de cierre

Completar los criterios de cada subfase, aportar pruebas y trazabilidad, resolver bloqueos aplicables y obtener aprobación explícita antes de avanzar. R7: publicación autorizada, entrega y operación verificadas; cierre y eliminación conforme a política aprobada.

## Subfase 8.1 · Infraestructura productiva y despliegue controlado

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Preparar Netlify/Supabase de producción, dominio y rollback sin exponer datos.

Requerimientos cubiertos: RF-05–08, RF-14, RF-18.

### Backlog de la subfase

- Verificar titularidad, presupuesto, cuotas, dominio y acceso autorizado; separar secretos/runtime y base de datos de previews.
- Aplicar migraciones revisadas, comprobar RLS, HTTPS, no-store, rate limit, logs minimizados y capacidad; configurar monitorización sin PII.
- Crear respaldo y procedimiento de restauración; probar recuperación en entorno aislado. Plan de rollback de código compatible con migraciones aditivas.
- Desplegar solo con aprobación explícita y ejecutar smoke test en producción con datos de prueba autorizados; no publicar enlaces reales aún.

### Criterios de aceptación

- [ ] Dominio/HTTPS y SSR verificados; secretos no están en Git ni browser.
- [ ] Backup y recuperación demostrados o limitación documentada como bloqueo; preview no usa BD productiva.
- [ ] Producción no se activa sin gate R6 y autorización; prueba de humo evidencia funcionamiento.

Archivos objetivo (orientativos): netlify.toml, docs/deploy.md, docs/rollback.md, docs/operacion.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 8.1 – Infraestructura productiva y despliegue controlado. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Preparar Netlify/Supabase de producción, dominio y rollback sin exponer datos. Ejecuta cada ítem del backlog de 8.1 y comprueba todos sus criterios de aceptación; los archivos objetivo son netlify.toml, docs/deploy.md, docs/rollback.md, docs/operacion.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-8-1 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 8.2 · Carga real, emisión y entrega a los clientes

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Entregar invitaciones individuales verificadas sin difusión accidental.

Requerimientos cubiertos: RF-05–07, RF-18.

### Backlog de la subfase

- Recibir lista y pases aprobados por canal privado; validar duplicados y totales antes de confirmar importación en producción.
- Emitir enlaces, entregar lote confidencial solo al operador autorizado; guardar respaldo cifrado/protegido según acuerdo. No mandar masivamente por WhatsApp.
- Probar piloto real autorizado, confirmar nombres y pases correctos, OG genérico, formulario y reconciliación. No usar respuestas de prueba como reales.
- Entregar guía de uso, contacto de soporte y procedimiento de reemisión; registrar aprobación y evidencia redactada sin tokens ni PII.

### Criterios de aceptación

- [ ] Totales importados coinciden con lista aprobada; errores de filas resueltos antes del lote.
- [ ] Enlaces entregados de forma privada; ningún token en Git, CI, issues o reportes generales.
- [ ] Piloto real y entrega confirmados por responsable; envío a invitados queda a cargo del operador autorizado.

Archivos objetivo (orientativos): docs/entrega.md, docs/guia-operacion.md, docs/checklist-release.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 8.2 – Carga real, emisión y entrega a los clientes. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Entregar invitaciones individuales verificadas sin difusión accidental. Ejecuta cada ítem del backlog de 8.2 y comprueba todos sus criterios de aceptación; los archivos objetivo son docs/entrega.md, docs/guia-operacion.md, docs/checklist-release.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-8-2 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

## Subfase 8.3 · Cierre de RSVP, reporte y retiro de información

PRIORIDAD ALTA  /  DEPENDENCIA: Gate anterior aprobado o excepción documentada por el responsable

Objetivo: Gestionar cierre el 5 de enero y continuidad hasta la boda del 16 de enero, con privacidad posterior.

Requerimientos cubiertos: RF-08–09, RF-18.

### Backlog de la subfase

- Aplicar hora de cierre aprobada en Guatemala; verificar acceso informativo y bloqueo de mutaciones web, con excepción manual solo si está autorizada.
- Conciliar respuestas WhatsApp y web, resolver conflictos con operador, exportar reporte final de grupos y asistentes y respaldo privado.
- Acordar soporte hasta boda, expiración, política de retención y fecha de borrado; preparar procedimiento de retiro y eliminación de datos/backups según capacidades.
- No ejecutar eliminación irreversible ni cambios productivos sin autorización explícita; documentar traspaso y lecciones aprendidas.

### Criterios de aceptación

- [ ] Prueba de corte efectiva en servidor; conteo final conciliado y entregado solo a destinatario autorizado.
- [ ] Plan de disponibilidad hasta boda y retiro definido, con propietario y fecha; borrado real requiere aprobación.
- [ ] Reporte sin tokens; incidentes y pendientes documentados, no se promete borrado de backups fuera de control.

Archivos objetivo (orientativos): docs/cierre-rsvp.md, docs/retencion-datos.md, docs/entrega.md

### Prompt para Codex

```text
Implementa exclusivamente la subfase 8.3 – Cierre de RSVP, reporte y retiro de información. Lee AGENTS.md si existe, el stack v1.0, este plan y los requisitos; revisa git status, arquitectura, migraciones y pruebas relacionadas antes de editar. Objetivo: Gestionar cierre el 5 de enero y continuidad hasta la boda del 16 de enero, con privacidad posterior. Ejecuta cada ítem del backlog de 8.3 y comprueba todos sus criterios de aceptación; los archivos objetivo son docs/cierre-rsvp.md, docs/retencion-datos.md, docs/entrega.md. Si el diagnóstico revela incompatibilidad o falta autorización/insumo, documenta el bloqueo, usa únicamente alternativas de desarrollo permitidas y no inventes resultados. Mantén endpoints delgados, lógica en dominio/servicios, repositorios aislados, secretos server-only y datos sintéticos. No adelantes otra subfase, no modifiques producción ni sobrescribas cambios ajenos. Usa rama feature/fase-8-3 si procede. Ejecuta pruebas base y de regresión pertinentes; actualiza trazabilidad y ADR si aplica. Entrega resumen, archivos, comandos, resultados, migraciones, evidencia, riesgos y criterios cumplidos/pendientes. Detente y solicita aprobación de Mario Palma.
```

# Cierre y fuentes de referencia

Fuentes de verdad: stack técnico v1.0, entrevista (https://docs.google.com/spreadsheets/d/1Ccg3FJ995kaF9QEX7c_wOjX58vEIzQvqoP8HyevdwxA/edit), aclaraciones de Mario Palma y decisiones posteriores aprobadas. El plan de referencia del MVP Casa de Apuestas v1.0 aporta la estructura de gobernanza, no requisitos del producto.

Decisiones de planificación: ocho fases y 24 subfases; propuesta de calendario anterior al cierre, alcance administrativo mínimo condicionado, y diagnóstico de CLI como interpretación de “Eli”. Este plan no demuestra instalación, pruebas, despliegue ni aprobación de clientes; instruye a Codex para ejecutarlos y reportar evidencia.

## Documentación técnica para diagnóstico

- Astro: https://docs.astro.build/en/
- Tailwind: https://tailwindcss.com/docs
- GSAP: https://gsap.com/docs/v3/
- Supabase: https://supabase.com/docs
- Netlify: https://docs.netlify.com/
- Playwright: https://playwright.dev/docs/intro
