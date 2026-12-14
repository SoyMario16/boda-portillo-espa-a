# Alcance y fuentes de verdad

## Fuentes y precedencia

| Fuente | Uso |
| --- | --- |
| [Stack tecnológico v1.0](Stack_Tecnologico_Invitacion_Boda_Mario_Dorita_v1.0.md) | Base funcional y técnica. Su § 1.1 identifica la entrevista y las aclaraciones posteriores. Su § 2 conserva RF-01–RF-18 y sus estados. |
| [Plan de implementación v1.0](Plan_Implementacion_Boda_Mario_Dorita_v1.0.md) | Orden de las ocho fases, dependencias entre subfases, backlog, criterios de aceptación y aprobaciones. |
| [Decisiones pendientes](decisiones-pendientes.md) y [registro de subfases](registro-subfases.md) | Acuerdos posteriores y evidencia de aprobación de Mario Palma. Los cambios relevantes de arquitectura aprobados se registran mediante un ADR. |

El catálogo se deriva de la entrevista tal como está recogida en el stack. La aclaración posterior del responsable prevalece sobre las respuestas previas en tres puntos explícitos: formulario web y WhatsApp como canales de confirmación, enlaces individuales con pases y exclusión de fotografías. Ante otra contradicción, se registra la diferencia y Mario resuelve el punto antes de aplicarlo. El stack § 13 y el plan v1.0 describen secuencias distintas. El encargo autorizado se rige por la secuencia de subfases del plan y la discrepancia de cronograma queda registrada como DP-15.

## Entregable

Invitación digital para Mario Portillo y Dorita España. Se celebrará la boda el **16 de enero de 2027** y la fecha límite de RSVP es el **5 de enero de 2027**. Se aceptan ediciones web hasta antes del 6 de enero a las 00:00. Cada persona, incluidos los niños, ocupa un pase. Las discrepancias con WhatsApp requieren revisión manual. La referencia horaria es `America/Guatemala`.

- Identidad Champagne Luxury, tipografía editorial, ilustraciones originales, sobre y apertura accesible, portada, detalles y cierre editorial.
- Enlace privado por persona o familia con nombre y número de pases obtenidos del servidor. Los invitados pueden consultar y responder mediante su enlace, sin cuenta.
- Una respuesta vigente por invitación. El formulario acepta asistencia dentro del cupo o rechazo. WhatsApp abre una conversación y el operador registra la respuesta por el mecanismo privado autorizado.
- Cuenta regresiva, calendario, horarios y Maps según datos validados. Lluvia de sobres y agradecimiento con texto aprobado. Música controlada por el usuario con una pista autorizada.
- Operación mínima protegida para gestionar grupos, pases, enlaces, respuestas manuales y reporte. El panel administrativo completo o el acceso directo de los novios dependen del acuerdo comercial.

## Exclusiones y decisiones abiertas

Quedan fuera fotografías de los novios y fotografías de parejas de stock, galería, historia de la pareja, código de vestimenta, colores reservados para invitados, nombres de padres, hospedaje, pagos y transferencias, envíos masivos automáticos, WhatsApp Business API y webhooks, y plataforma SaaS. El [registro de decisiones pendientes](decisiones-pendientes.md) indica las condiciones para habilitar datos, contenido o reglas aún sujetos a confirmación.

El alcance funcional se detalla en el [catálogo RF](requerimientos.md). La [matriz de trazabilidad](trazabilidad.md) indica la subfase responsable y la evidencia esperada por cada requisito. En la subfase 1.2 esos requisitos se documentan. Su implementación y validación funcional corresponden a las subfases del plan.
