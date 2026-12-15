# Operación y capacidad · 8.1

## Opción de coste mínimo

El 15/12/2026 Mario Palma indicó un máximo estimado de 150 invitados. La lista, cantidad de grupos y horario de reparto están pendientes. La propuesta inicial cuesta **US$0 mensuales** si hay capacidad gratuita disponible en ambas cuentas y se usa el subdominio incluido. No se ha comprado ni reservado un dominio.

| Recurso | Referencia pública y supuestos |
| --- | --- |
| [Netlify Free Legacy](https://docs.netlify.com/manage/billing/billing-for-legacy-plans/billing-for-legacy-plans/) | El panel del equipo del 15/12/2026 indica 100 GB de transferencia y 300 minutos de compilación por ciclo, una compilación simultánea y un límite de 500 proyectos. Son cuotas compartidas. |
| [Supabase Free](https://supabase.com/pricing) | Hasta dos proyectos activos, base de 500 MB y 5 GB de salida según el plan. Los dos cupos se usaron para pruebas y producción. Un proyecto gratuito puede pausarse tras una semana de inactividad. |
| [Dominio incluido](https://docs.netlify.com/manage/domains/domains-fundamentals/understand-domains/) | Un nombre disponible bajo netlify.app evita el registro anual de un dominio propio. Mantener HTTPS y un origen estable. |

Escenario de planificación para un mes, con 150 grupos de una persona, diez visitas por grupo, 2 MB y 40 peticiones por visita. Serían 1 500 visitas, 3 GB y 60 000 peticiones. Los 3 GB estimados ocuparían aproximadamente el 3 % de la cuota de transferencia del equipo Free Legacy. La proyección anterior por créditos no aplica a este equipo. Validar por separado el consumo de Functions y compilación en la primera prueba alojada. No incluye otros proyectos, monitorización ni tráfico imprevisto. La medición [7.2](qa/rendimiento.md) cubrió solo la carga inicial. El ensayo SQL fue secuencial y no garantiza latencia ni capacidad ante picos.

Verificar consumo real antes y después de cada tanda. Dar aviso preventivo al 70 % y frenar nuevas entregas al 90 % como propuesta. Varias familias en una red pueden compartir el límite de 30 accesos por minuto. Ante 429, respetar el tiempo indicado y espaciar los intentos. No aumentar límites ni activar pagos automáticamente. Revisar disponibilidad de Supabase antes de distribuir, antes del cierre y antes de la boda, incluido el intervalo de diez días entre corte y evento. Acordar quién puede reactivar el proyecto y comprobar el servicio. No dar por garantizada la continuidad del nivel gratuito.

## Supervisión sin datos de invitados

Tras autorizar el entorno, establecer `MONITOR_ORIGIN` con el origen HTTPS sin rutas y ejecutar `node scripts/monitor.mjs`. La [sonda](../scripts/monitor.mjs) hace una consulta a `/api/health` con límite de diez segundos. Registra solo hora, resultado, código y duración. Sale con error ante redirección, error de red, respuesta incorrecta o ausencia de no-store. Se comprobó localmente con respuesta sintética y origen inválido. No se activó una programación externa.

Propuesta para el responsable de soporte, una comprobación cada 15 minutos durante distribución y cierre, aviso tras dos fallos consecutivos. El endpoint mide disponibilidad HTTP, sin consultar datos de Supabase. Verificar la salud del proyecto por separado. Revisar agregados de 429, 5xx, latencia, consumo y estado de respaldos. Nunca usar enlaces de invitados en la sonda. Verificar acceso, retención y redacción de [logs de plataforma](ruta-privada.md#cdn-y-retención) antes de habilitar tráfico. No exportar rutas privadas, cuerpos, IP, cookies ni archivos de entrega.

## Prueba de humo pendiente en alojamiento

1. Confirmar dominio, certificado, HTTPS y origen de los enlaces. Validar salud y calendario ICS del 16/01/2027 a las 18:00 en Guatemala. Comprobar que la raíz pública invite a abrir el enlace privado y que la pantalla técnica quede solo en local.
2. Con dos grupos sintéticos autorizados, alternar SSR, recarga, GET y HEAD. Comprobar separación, ausencia de caché compartida, noindex, no-referrer, CSP y error uniforme de enlace inválido. Revisar registros sin copiar rutas.
3. Confirmar por web, reintentar, modificar y comprobar una sola respuesta. Validar cupos, corte, rechazo por origen incorrecto y sesión administrativa por evento. Probar los límites en entorno de pruebas. Verificar el destino de WhatsApp por canal privado sin enviar mensajes.
4. Verificar conciliación manual, informe sin enlaces, entrega cifrada, cierre de sesión y revocación del grupo de prueba autorizada. Comparar totales y anotar fecha, entorno, SHA, responsable y resultado. Si falla, detener la salida y seguir [reversión](rollback.md). Sin distribución real durante 8.1.
