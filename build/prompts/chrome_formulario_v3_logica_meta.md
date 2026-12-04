Trabaja en Meta Ads Manager / Meta Business Suite (cuenta publicitaria act_1806647434085082, página Orchid Pros 1132642053254708) y luego en GHL (Location r5demglXbNG9LoCszFIw). Objetivo: un formulario instantáneo nuevo en el que quien busca empleo salga del formulario SIN dejar sus datos (no se vuelve lead) y vaya a la página de empleo de Orchid. No cambies campañas, conjuntos ni anuncios: yo cambio el formulario en los anuncios después. Detente y avísame si algo cuesta dinero o no coincide.

PARTE A · Crear el formulario v3 en Meta
1. Business Suite → Todas las herramientas → Formularios instantáneos (o Ads Manager → crear formulario desde la biblioteca de formularios de la página Orchid Pros).
2. Busca "Orchid · Business owners · Higher intent · Dic 2026 v2" (id 1821060702339467) → Duplicar. Nombre del nuevo: "Orchid · Business owners · Higher intent · Dic 2026 v3 (logic)".
3. Tipo: Mayor intención (Higher intent), igual que el v2.
4. Intro: igual que el v2 (título "For business owners hiring help" y sus 4 viñetas).
5. Preguntas, en este orden. La pregunta 1 debe ir ANTES de los datos de contacto (nombre, email, teléfono):
   - P1 "Are you a business owner hiring help, or looking for a job?" → "I want to hire." / "I'm looking for a job."
   - P2 tipo de negocio y P3 "When would you like help to start?" (igual que el v2).
   - P4 "Business name or website" (texto corto).
   - Nombre completo, email, teléfono.
   Si el editor no deja poner P1 antes de los datos de contacto, detente y dime qué opciones ofrece.
6. Activa "Lógica condicional" (Conditional logic):
   - P1 = "I want to hire." → continúa con P2.
   - P1 = "I'm looking for a job." → va directo al final "Not a lead / No es un lead" (crea un segundo final si hace falta).
7. Final para leads (el que ya tenía el v2), sin cambios salvo la URL:
   - Título "Thanks! Pick a time for your free call".
   - Texto "Choose a 30-minute slot that works for you. If you'd rather wait, our team will reach out within one business day."
   - Botón "Pick a time" → https://go.orchidpros.com/book-a-call?utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_if_v3&utm_content=instant_form_thanks
8. Final para quien busca empleo:
   - Título "This form is for businesses hiring help"
   - Texto "Thanks for your interest in Orchid! We hire bilingual remote professionals based in Colombia. If that's you, see our open roles."
   - Botón "View open roles" → https://orchidpros.com/work-with-us/
   - Si Meta ofrece marcar ese final como "no es un lead" o "no enviar", márcalo. Copia textualmente cualquier aviso que muestre sobre si esas respuestas se guardan o cuentan como lead.
9. Privacidad: https://orchidpros.com/privacy-policy-2/ (igual que el v2).
10. Vista previa:
    - Recorre el camino "I'm looking for a job." y confirma que NO pide nombre, email ni teléfono y que termina en el final de empleo. Haz una captura.
    - Recorre el camino "I want to hire." y confirma que llega al final de agendar. Haz una captura.
11. Publica/guarda el formulario. NO lo asignes a ningún anuncio. Dime su ID.

PARTE B · GHL
1. Settings → Integrations → Facebook/Instagram → Lead Forms / Form field mapping. Sincroniza y busca "… Dic 2026 v3 (logic)".
2. Mapéalo igual que el v2: hire_or_job → "Hiring or job seeking"; business_type → "FB business type"; start_timing → "Start timing"; business_name → "Business name"; nombre, email y teléfono a los campos estándar. Guarda.
3. Workflow "01 - Lead nuevo - Respuesta inmediata": si el disparador filtra por formulario, añade el v3. No cambies nada más.
4. NO crees lead de prueba (el testing tool rellena todo y ensucia los datos); yo lo verifico con el primer lead real.

AL TERMINAR dime:
- el ID del formulario v3;
- si la lógica quedó (con las 2 capturas de la vista previa) y el aviso exacto de Meta sobre el final de "no lead";
- si el mapeo en GHL quedó y si tocaste el disparador del workflow 01;
- cualquier error.
