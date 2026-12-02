Hoy lanzamos en Meta una campaña de leads con un formulario instantáneo nuevo. Necesito que esos leads lleguen a GHL (sub-cuenta Orchid, Location r5demglXbNG9LoCszFIw) con sus respuestas y que disparen el seguimiento. No cambies campañas en Meta, ni páginas, calendarios o dominios.

Formulario nuevo: "Orchid · Broad · Higher intent · Dic 2026" (id 1368968231894154), página Orchid Pros.
Preguntas: hire_or_job ("Are you hiring or looking for a job?"), business_type ("What type of business do you run?"), start_timing ("When would you like help to start?"), nombre, email y teléfono.

1. CONEXIÓN. GHL → Settings → Integrations → Facebook/Instagram. Verifica que la página Orchid Pros esté conectada. Si hay una sección de "Lead Forms" / "Form field mapping", busca el formulario nuevo (si no aparece, usa "Refresh" o "Sync"). Mapea:
   - full_name → Nombre; email → Email; phone_number → Teléfono.
   - hire_or_job → campo personalizado "Hiring or job seeking".
   - business_type → campo personalizado "Business type". Si las opciones no coinciden, créalo como campo de texto nuevo, "FB business type".
   - start_timing → crea un campo de texto "Start timing" y mapéalo.
   Guarda.

2. WORKFLOW. Automation → Workflows → "01 - Lead nuevo". Revisa el disparador "Facebook Lead Form Submitted". Si filtra por formulario, añade "Orchid · Broad · Higher intent · Dic 2026", o quita el filtro para que acepte todos los formularios de la página. Dentro del workflow, en este orden:
   - Etiqueta "fb-instant-form" y "leads-dic26".
   - Condición "Hiring or job seeking" contiene "job" → etiqueta "job-seeker" y termina (sin SMS ni tarea de ventas).
   - Si no: etiqueta según business_type ("v-healthcare", "v-real-estate", "v-accounting", "v-finance", "v-otros").
   - Si la respuesta tiene "Canada" o el teléfono tiene un código de área canadiense, etiqueta "canada" (si no es fácil, sáltalo).
   - SMS y email inmediatos con el enlace https://go.orchidpros.com/book-a-call y una tarea para ventas: "Llamar hoy".
   Guarda y publica.

3. PRUEBA. Abre https://developers.facebook.com/tools/lead-ads-testing. Elige la página Orchid Pros y el formulario "Orchid · Broad · Higher intent · Dic 2026". Si ya hay un lead de prueba, bórralo ("Delete lead"). Crea uno nuevo ("Create lead"). Luego revisa en GHL Contacts que entró en menos de 2 minutos, con las etiquetas fb-instant-form y leads-dic26 y las respuestas en los campos. Después de verificar, borra ese contacto de prueba.

AL TERMINAR dime:
- si el formulario estaba mapeado o tuviste que mapearlo;
- qué cambiaste en el workflow;
- si el lead de prueba llegó (con una captura del contacto);
- cualquier error.
