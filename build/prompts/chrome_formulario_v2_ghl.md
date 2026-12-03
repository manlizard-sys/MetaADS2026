GHL de Orchid (Location r5demglXbNG9LoCszFIw). Hay un formulario instantáneo nuevo en Meta que debe entrar a GHL igual que el de ayer. No toques Meta Ads ni las páginas.

Formulario nuevo: "Orchid · Business owners · Higher intent · Dic 2026 v2" (id 1821060702339467), página Orchid Pros.
Preguntas: hire_or_job (mismas opciones "I want to hire." / "I'm looking for a job."), business_type, start_timing, business_name ("Business name or website", texto), nombre, email, teléfono.

1. Settings → Custom Fields: crea el campo de texto de una línea "Business name" (carpeta OrchidAds).
2. Settings → Integrations → Facebook Form Fields Mapping: busca el formulario nuevo (Refresh/Sync si no aparece) y mapea igual que "Orchid · Broad · Higher intent · Dic 2026":
   - hire_or_job → Hiring or job seeking
   - business_type → FB business type
   - start_timing → Start timing
   - business_name → Business name
   - nombre, email y teléfono → estándar
   Guarda.
3. Workflow "01 - Lead nuevo - Respuesta inmediata" → disparador FB Lead Form: agrega el formulario v2, junto a los que ya están. No cambies nada más (la rama "Dic 2026" funciona porque start_timing viene lleno). Guarda y publica.
4. Prueba con la Lead Ads Testing Tool (developers.facebook.com/tools/lead-ads-testing): formulario v2 → Create lead. Revisa que el contacto entre con las etiquetas fb-instant-form y leads-dic26, y con los 4 campos llenos. Después borra el contacto de prueba y el lead de prueba.

AL TERMINAR dime si quedó mapeado, si el lead de prueba llegó con los 4 campos (captura) y cualquier error.
