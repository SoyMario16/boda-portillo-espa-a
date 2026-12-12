# Dirección visual y prototipo · Champagne Luxury

**Subfase 2.2, entrega de diseño aprobada por Mario Palma el 12 de diciembre de 2026.** La ficha de 2.1 aporta los datos confirmados y los borradores editoriales. Los lugares, horarios, textos y música sujetos a validación conservan su estado. [Contenido editorial](contenido.md) · [Decisiones pendientes](decisiones-pendientes.md)

## Archivos de revisión

- Figma contiene los fundamentos editables, los controles y 42 pantallas y vistas de revisión. Los recorridos de apertura, detalles, música y varias transiciones RSVP están conectados. El plan Starter no admite las acciones condicionales utilizadas en el primer intento. El límite de llamadas impidió completar la conexión directa a los destinos restantes. [Archivo de Figma](https://www.figma.com/design/a1KoNrjq3UNW6R2F38gM1D/Mario-Dorita-Champagne-Luxury)
- Abre el sobre desde los puntos de entrada principales para revisar la composición. [Sobre móvil en Figma](https://www.figma.com/design/a1KoNrjq3UNW6R2F38gM1D/Mario-Dorita-Champagne-Luxury?node-id=3-2) · [Portada de escritorio en Figma](https://www.figma.com/design/a1KoNrjq3UNW6R2F38gM1D/Mario-Dorita-Champagne-Luxury?node-id=3-304) · [Respuesta pendiente en Figma](https://www.figma.com/design/a1KoNrjq3UNW6R2F38gM1D/Mario-Dorita-Champagne-Luxury?node-id=4-151)
- El [boceto local navegable](prototipo-2-2/index.html) completa el recorrido de revisión y los estados del formulario con datos sintéticos. Desde la raíz del repositorio, después de `npm ci`, levanta un servidor local con `python -m http.server 4173 --bind 127.0.0.1` y abre [el boceto en localhost](http://127.0.0.1:4173/docs/prototipo-2-2/). Usa **Revisar estados** al pie para entrar a cada escenario.

## Composición

La portada toma la estructura de un sobre de papelería. El lienzo marfil enmarca el papel, el sello de tinta y los pliegues en champán. El monograma **M&D** aparece en el sello y en el encabezado. El oro se reserva para filetes, diagonales, el diamante y la filigrana. La pareja y la fecha dominan la primera lectura.

En móvil el sobre, el sello y las acciones siguen el orden de lectura. En escritorio el campo de papelería se abre a la derecha y el bloque tipográfico ocupa la izquierda. Tras la apertura, la invitación y la tarjeta de pases se distribuyen en dos columnas que se apilan en móvil. Los anchos de revisión son **320, 390 y 430 px** y **1440 px**.

El ritmo de lectura es **sobre → portada y pases → detalles → regalo y despedida**. La confirmación también se puede abrir desde la portada. Bodoni Moda se usa para titulares, nombres y firma. Jost se usa para lectura, etiquetas y acciones. Los datos ficticios llevan la identificación «Prototipo · Datos de demostración».

## Recorrido y estados

| Escenario | Respuesta de la interfaz |
| --- | --- |
| Sobre cerrado y abierto | **Abrir invitación** inicia la revelación. **Omitir apertura** llega a la portada de inmediato. La portada muestra nombres, fecha y dos pases del grupo ficticio. |
| Carga y error | **Preparando la invitación** avanza a la apertura del sobre. En error se ofrece **Intentar de nuevo** o volver al inicio. |
| Enlace inválido | Indica que el enlace no está disponible y permite volver al inicio de la demostración. |
| RSVP pendiente | Identifica el grupo de prueba y sus dos pases. Ofrece asistir, declinar o consultar cómo funcionará WhatsApp. |
| Asistencia confirmada | Permite confirmar una o dos personas del grupo de prueba y muestra la cantidad registrada. El boceto local conserva la respuesta mientras dura la sesión de demostración. |
| Respuesta declinada | Pide confirmar la decisión y muestra que se registró. |
| Confirmaciones cerradas | Explica que terminó el plazo y permite volver a los detalles. El boceto local conserva el estado cerrado al volver a la portada. |
| Calendario y contador | La interfaz indica que el horario está pendiente. La habilitación requiere los datos aprobados en 2.1. |
| Música | Estados de reproducción y pausa simulados para revisar etiquetas y posición. La pista y su autorización siguen pendientes. |

El WhatsApp de demostración explica la intervención del operador y permite volver al formulario. El boceto funciona localmente con estado en memoria y carece de envíos, base de datos y datos de invitados reales.

## Accesibilidad y transición

| Par de colores | Contraste calculado | Uso |
| --- | ---: | --- |
| Tinta #514333 sobre lienzo #FAF7F0 | 8,92:1 | Texto, bordes de controles y foco. |
| Tinta #514333 sobre papel #E8DDCC | 7,11:1 | Texto y etiquetas sobre tarjetas. |
| Tinta #514333 sobre champán #D2BD9E | 5,23:1 | Texto en superficies champán si se requiere. |
| Lienzo #FAF7F0 sobre tinta #514333 | 8,92:1 | Etiqueta de la acción principal. |
| Oro #B49767 sobre lienzo #FAF7F0 | 2,60:1 | Adorno sin significado funcional. |

Los estados se diferencian por títulos y mensajes visibles. Los controles conservan etiquetas textuales, un área de al menos 44 px de alto y un anillo exterior de foco en tinta. En el boceto la navegación con teclado al cambiar de vista lleva el foco al título. Los contrastes se compararon con los objetivos de texto y componentes de WCAG 2.2 AA. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste de componentes](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Foco visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

La apertura usa una disolución de **320 ms** en Figma. El boceto añade un desplazamiento breve en esa misma duración. **Omitir apertura** es instantáneo y el boceto desactiva el movimiento con `prefers-reduced-motion`. La navegación de formularios y los estados de resultado usan cambios directos. La pausa de **650 ms** representa una carga de demostración. La futura apertura de solapa deberá conservar una ruta sin movimiento y llevar el foco al primer encabezado de la invitación.
