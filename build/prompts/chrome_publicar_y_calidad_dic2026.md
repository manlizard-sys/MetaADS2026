Sigo con GHL de Orchid (Location r5demglXbNG9LoCszFIw). Tengo dos tareas, en orden. No toques Meta Ads, el formulario de Meta, ni el mapeo de Facebook que hiciste hoy. Detente y avísame si algo cuesta dinero o no coincide.

TAREA 1 · PUBLICAR book-a-call (sí, tienes mi aprobación para publicar)
1. Funnel "Orchid · Agendar" (id gfbzmigM9DwADDDHbf0G): publica las páginas Agendar (book-a-call) y Gracias (book-a-call-thanks) con los cambios que dejaste en borrador hoy.
2. En book-a-call-thanks, busca en el código el evento de Meta "Schedule" con content_name "Newsletter discovery call". Cámbialo SOLO a content_name "Discovery call" (el resto del evento igual) y vuelve a publicar.
3. Verifica en una ventana de incógnito:
   - https://go.orchidpros.com/book-a-call : sin "Black Friday", "$0 down", "50%" ni contador; el título de la pestaña es "Book a Free Call | Orchid"; el calendario carga.
   - Agrega a la URL ?utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_if y confirma que el iframe del calendario recibe esas UTM (míralo en el código o el src del iframe).
   - https://go.orchidpros.com/book-a-call-thanks : sin Black Friday.
   NO hagas una cita de prueba.

TAREA 2 · QUE META APRENDA QUÉ LEADS SIRVEN (lead calificado lo decide ventas, no el formulario)
1. Opportunities → Pipelines: dime qué pipeline usa el workflow "01 - Lead nuevo - Respuesta inmediata" al crear la oportunidad, y sus etapas con los nombres exactos.
2. Si no hay una etapa que signifique "llamada hecha y es un cliente potencial real", crea "Calificado (llamada)" justo después de la etapa de cita agendada.
3. Automation → Workflows → "Meta CAPI · Lead calificado":
   - Dime cuál es el disparador actual y qué evento envía (nombre del evento, píxel/dataset).
   - Cambia el disparador a "Pipeline Stage Changed" → ese pipeline → etapa "Calificado (llamada)". Quita el disparador de "Hiring or job seeking" si existe.
   - Abre la acción de Meta/Facebook Conversions API y dime qué opciones ofrece: ¿deja elegir "action source" (system_generated / CRM)?, ¿deja enviar el "Lead ID" de Facebook o solo email/teléfono?, ¿existe alguna opción "Conversion Leads" o "CRM integration"? Solo dímelo, no cambies el evento ni el token.
   - Guarda y publica.
4. Si el pipeline tiene una etapa de "Cita agendada" o "Booked", dime si existe un workflow que mueva la oportunidad a esa etapa cuando el contacto agenda en el calendario jgKkDzsDyVnOGqkIMxaT. No lo crees; solo dime.

AL TERMINAR dime:
- si las 2 páginas quedaron publicadas y limpias, y si las UTM llegan al calendario;
- las etapas del pipeline y cuál dispara el CAPI;
- qué opciones tiene la acción de Conversions API (las 3 preguntas);
- si hay automatización para mover a "cita agendada".
