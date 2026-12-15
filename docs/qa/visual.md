# 7.2 · Revisión visual y accesibilidad

14 de diciembre de 2026 · Aprobada por Mario Palma el 15 de diciembre de 2026. Rama `feature/fase-7-2-qa-visual` sobre `develop` en `c96f0fc`. La aprobación de 7.1 consta en el [registro](../registro-subfases.md).

## Recorrido con datos sintéticos

| Requisito | Revisión y evidencia |
| --- | --- |
| RF-03 y RF-04 | Timeless Romance aprobado en DP-13, sin fotos. [Sobre](../../artifacts/visual-review/phase-7/7.2/sobre.jpg), [portada móvil](../../artifacts/visual-review/phase-7/7.2/portada-390.jpg), [escritorio](../../artifacts/visual-review/phase-7/7.2/portada-1440.jpg) y [nombre largo](../../artifacts/visual-review/phase-7/7.2/nombre-largo.jpg). |
| RF-10 y RF-11 | Se aplican las confirmaciones posteriores del [registro de decisiones](../decisiones-pendientes.md), DP-01 y DP-02. Una celebración en Balneario Atulapa a las 18:00, sin ceremonia adicional. [Lugar y mapa](../../artifacts/visual-review/phase-7/7.2/lugar.jpg). |
| RF-12 | Texto aprobado en DP-10. [Regalos con texto ampliado](../../artifacts/visual-review/phase-7/7.2/regalos.jpg). |
| RF-13 | Sin pista autorizada. La [demostración de audio](../../tests/e2e/editorial-motion.spec.ts) prueba descarga al pulsar, pausa, rechazo y fallo de red con un tono sintético. |
| RF-14 | [Fecha y calendario](../../artifacts/visual-review/phase-7/7.2/fecha-1.jpg) y [reflujo al 200 %](../../artifacts/visual-review/phase-7/7.2/fecha-2.jpg). Temporizador con pausa y sincronización al volver. ICS según DP-11. |
| RSVP | [Formulario abierto](../../artifacts/visual-review/phase-7/7.2/respuesta.jpg) con selección de dos asistentes y enlace sintético. El corte relativo se genera al ejecutar la prueba. El corte aprobado sigue siendo el 6 de enero de 2027 a las 00:00 en Guatemala. |

## Dispositivos y accesibilidad

| Entorno | Resultado |
| --- | --- |
| Windows · Chromium 160.0.8195.19 | Ejecución local automatizada y revisión visual de capturas. Escritorio 1440 × 900, tableta 768 × 1024 y horizontal 844 × 390. |
| Ventanas estrechas del mismo Chromium | 320 × 568, 360 × 800 y 390 × 844. También 320 × 568 con tamaño raíz al 200 %. Cero desbordamiento horizontal y cero controles recortados en las mediciones. |
| Safari iOS, Chrome Android y navegador interno de WhatsApp | Pendientes. Sin dispositivos físicos conectados disponibles para esta revisión. |
| Lector de pantalla y zoom nativo | Pendientes. Se verificaron roles, nombres accesibles y foco por teclado. La ampliación CSS prueba reflujo y no reproduce todas las opciones de zoom del sistema. |

[Matriz de siete escenarios](../../artifacts/visual-review/phase-7/7.2/matrix.json). El campo axe vacío indica cero infracciones detectadas. El valor nulo indica que no se ejecutó axe a esa anchura. Se comprobaron las reglas disponibles WCAG A y AA hasta 2.2 en 320 px a ambas escalas y 1440 px, con el RSVP abierto. Se revisaron las capturas para comprobar el contraste sobre los fondos texturizados. Sobre papel plano, tinta y bronce dan 7,11:1 y 5,22:1 respectivamente. La revisión parcial no certifica conformidad integral.

Tab y Enter permiten abrir, enfocar la portada y llegar a la dedicatoria. Se comprobó la omisión, el movimiento reducido, el acceso sin JavaScript y la recuperación si falla la animación. En dispositivo físico queda recorrer desde el chat hasta el formulario, rotar y ampliar, comprobar con VoiceOver o TalkBack el encabezado, cupos, avisos y errores y volver desde Maps y calendario. Usar un evento sintético y anotar sistema y versión sin guardar enlaces.

## Correcciones y ejecución

El primer intento de Lighthouse quedó incompleto durante la regeneración de artefactos. Se repitió en serie. La primera matriz detectó 38 px de exceso a 320 px con texto al 200 %. Se ajustaron la cuadrícula de regalos, los grabados, las acciones y el contador que ahora admite dos filas. El separador de la portada indica el foco de teclado. La primera regresión compartió una dirección para todos los recorridos y alcanzó el límite de acceso. El servidor de pruebas ahora asigna una dirección sintética por escenario sin alterar el límite de la aplicación.

Se modificaron Countdown, EventDetails, Gifts, WeddingTitle, Engraving, romance.css, test-private.mjs, event-details.spec.ts, invitation-ssr.spec.ts, registro y trazabilidad. Se añadieron [review-mobile.ts](../../tests/preview/review-mobile.ts), estos dos informes, nueve capturas y dos resúmenes JSON. Sin dependencias nuevas, cambios de lockfile, migraciones, envíos ni despliegues.

| Criterio | Resultado |
| --- | --- |
| Reflujo, legibilidad y accesibilidad | Cumplido en el alcance local. Sin infracciones críticas detectadas. |
| Rendimiento y condiciones documentadas | [Tres mediciones](rendimiento.md) dentro de los umbrales de laboratorio. INP de campo pendiente. |
| Compatibilidad real | Pendiente y documentada para móviles, WhatsApp y tecnologías de asistencia. |

`npm run check` terminó sin errores ni advertencias y con una sugerencia previa en el estudio de fase 4. Pasaron 193 pruebas en la regresión final. `npm test` ejecutó 33 unitarias, `npm run test:e2e` ejecutó 12 de navegador y `npm run test:private` completó 122 SQL, 11 de integración, compilación y 15 SSR. El modo `--visual` repite el escenario de la matriz y añade Lighthouse. Se contabiliza una sola vez.

La 7.3, piloto y aprobación de contenido y release, queda sin iniciar hasta nueva autorización.
