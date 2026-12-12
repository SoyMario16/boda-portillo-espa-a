# ADR-001 · Astro y Netlify como aplicación y API únicas

| Campo | Registro |
| --- | --- |
| Estado | Aprobada por Mario Palma el 12 de diciembre de 2026 con el cierre de la subfase 1.3 |
| Subfase y RF afectados | 1.3, transversal a RF-05, RF-07 y RF-18 |
| Referencias | Stack v1.0, §§ 3.3, 7, 8 y 10 |

## Contexto y alternativas

La página editorial y las islas React pueden convivir con rutas privadas y endpoints en Astro. Un backend separado exigiría otro despliegue, duplicaría puntos de configuración e incorporaría una frontera de red. El plan prevé un único adaptador de Netlify y lógica desacoplada del framework.

## Decisión

Usar endpoints y SSR de Astro con Netlify Functions. Los adaptadores HTTP delegan en servicios y los servicios consumen contratos internos. Mantener variables confidenciales en el runtime de servidor y separar la infraestructura por contexto. El endpoint de salud verifica HTTP con una respuesta fija.

## Consecuencias y verificación

El build produce recursos estáticos y la función SSR. Playwright comprueba el contrato público de salud. Las bases por entorno se configuran cuando corresponda y los módulos de dominio continúan siendo portables. [Límites y entornos](../arquitectura.md)
