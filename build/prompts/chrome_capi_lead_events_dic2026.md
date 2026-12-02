GHL de Orchid (Location r5demglXbNG9LoCszFIw) y Meta Events Manager. Objetivo: que Meta reciba la etapa del CRM de cada lead del formulario instantáneo (Conversion Leads). No toques campañas, anuncios ni formularios de Meta, ni el workflow "Meta CAPI · Lead calificado" que ya existe (se queda igual). Detente si algo cuesta dinero o no coincide.

PARTE A · ¿Dónde guarda GHL el Lead ID de Facebook?
1. GHL → Contacts → busca un contacto que haya entrado por el formulario instantáneo (etiqueta fb-instant-form; si no hay uno real, usa la Lead Ads Testing Tool para crear un lead de prueba en el formulario "Orchid · Broad · Higher intent · Dic 2026" y bórralo al final).
2. Dime en qué campo aparece el Lead ID de Facebook (por ejemplo "Facebook Lead ID", contact.lead_id o en la actividad del contacto) y su clave de merge ({{contact.xxx}}).

PARTE B · Workflow nuevo "Meta CAPI · Etapas CRM (Lead Event)"
1. Automation → Workflows → Create → From scratch. Nombre: "Meta CAPI · Etapas CRM (Lead Event)".
2. Disparador: "Pipeline stage changed", pipeline VENTAS - ORCHID. Filtro: etapa es una de: Llamada Agendada, Asistida, Calificado (llamada), Cliente Ganado. Si el disparador solo acepta una etapa, crea 4 disparadores, uno por etapa.
3. Filtro global: solo contactos con la etiqueta fb-instant-form. Si no se puede en el disparador, pon al inicio un If/else "Tags includes fb-instant-form" y termina si no la tiene.
4. Acción: Meta conversion API → conexión Integration (la misma que usa "Meta CAPI · Lead calificado") → Event type = Lead Event → Dataset 2271987886986577 → moneda USD, sin valor.
   - Stage Name: si acepta valores dinámicos, usa el nombre de la etapa de la oportunidad ({{opportunity.pipeline_stage}} o el equivalente que ofrezca el selector). Si no acepta, haz un If/else por etapa con 4 acciones, cada una con el Stage Name escrito igual que la etapa: "Llamada Agendada", "Asistida", "Calificado (llamada)", "Cliente Ganado".
   - Custom mapping: "Facebook Lead ID for lead events" = el campo que encontraste en la Parte A.
5. Guarda y publica.

PARTE C · Meta Events Manager (business.facebook.com/events_manager)
1. Abre el dataset/píxel 2271987886986577 → Overview. Dime si aparecen eventos de "CRM" o "Lead" en las últimas horas.
2. Busca la opción para configurar la integración CRM / "Conversion leads" ("Set up CRM integration" o "Connect a CRM"; a veces está en Settings del dataset o en "Data sources → Add events → From a CRM"). Si pide elegir un CRM, busca "LeadConnector" o "HighLevel". Si no está, elige "Other / Conversions API". Asocia la página Orchid Pros (1132642053254708). Si te pide mapear etapas, usa las 4 de arriba, en este orden del embudo: Llamada Agendada → Asistida → Calificado (llamada) → Cliente Ganado.
3. NO cambies la optimización de ninguna campaña.

PARTE D · Prueba
- Si en la Parte A creaste un lead de prueba, crea su oportunidad (o usa la que creó el workflow 01), muévela a "Llamada Agendada" y revisa en el historial del workflow nuevo que la acción salió en verde. Luego vuelve a moverla a "Nuevo Lead", borra el contacto y el lead de prueba.

AL TERMINAR dime:
- el campo del Lead ID;
- cómo quedó el Stage Name (dinámico o con 4 ramas);
- si la acción de prueba salió en verde y el mensaje exacto de la respuesta;
- lo que viste en Events Manager (eventos CRM y si la integración quedó conectada, con captura).
