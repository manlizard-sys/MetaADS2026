Necesito dejar lista la cuenta de Google Ads de Orchid y crear la primera campaña de búsqueda (asistente virtual), que arranca el lunes 4 de enero de 2027. Hazlo por partes, en orden. Avísame al terminar cada parte y detente si algo no coincide con lo que digo aquí.

CUENTA
- Google Ads: 905-201-2044 · Orchid Marketing Lab, con el perfil marketing@orchidpros.com (logo de Orchid arriba a la derecha). Si estás en otro perfil o en otra cuenta, detente y avísame.
- La cuenta está en inglés: los menús van como se ven en pantalla.

TEXTOS Y CÓDIGOS (abre el enlace, pulsa "Raw" y usa los bloques A–S tal cual, sin cambiar palabras)
https://github.com/manlizard-sys/metaads2026/blob/claude/admiring-franklin-wrfknt/build/google_ads/COPIAR_PEGAR_google_ads.txt
Guía con más detalle, si algo no queda claro:
https://github.com/manlizard-sys/metaads2026/blob/claude/admiring-franklin-wrfknt/build/google_ads/Guia_Google_Ads_Orchid_ene2027.html

REGLAS
- No cambies la zona horaria, la moneda, la facturación ni los medios de pago. En facturación solo mira.
- No aceptes ni apliques ninguna recomendación de Google, salvo apagar "Auto-apply" (Parte 1).
- Nada de Performance Max, Display, socios de búsqueda, concordancia amplia, AI Max ni recursos creados automáticamente.
- Presupuestos exactos: $10/día Asistente virtual y $2/día Marca. Ni un dólar más.
- Las campañas no pueden empezar a gastar antes del 4 de enero de 2027. Si no puedes poner esa fecha de inicio, déjalas en pausa y avísame.
- No toques Meta ni otras páginas de GHL fuera de /book-a-call y /book-a-call-thanks.
- Si Google pide verificación en dos pasos, un código por SMS o datos de pago, detente y avísame: eso lo hago yo.
- No escribas en ningún lado contraseñas ni códigos de verificación.

PARTE 1 · Preparar la cuenta
1. Si arriba aparece el aviso "Improve account security", ábrelo y dime qué tareas pide. No las completes: las hago yo.
2. Billing → Summary: dime si hay un medio de pago activo y si hay pagos rechazados. No cambies nada.
3. Admin → Account settings → Auto-tagging: marca "Tag the URL that people click through from my ad" y guarda.
4. Campaigns → Recommendations → Auto-apply (arriba a la derecha): desmarca todo y guarda.
5. Confirma que la zona horaria dice (GMT-05:00) Eastern Time.

PARTE 2 · Conversión "Cita agendada"
1. Goals → Conversions → Summary → + Create conversion action → Website → escribe go.orchidpros.com → Scan.
2. "Add a conversion action manually":
   - Goal and action optimization: Book appointment
   - Conversion name: Cita agendada
   - Value: Don't use a value
   - Count: One
   - Click-through conversion window: 30 days. Lo demás, como viene.
3. Done → Save and continue → "Use Google tag manually" / "Install the tag yourself".
4. En el Event snippet copia la línea 'send_to': 'AW-.../...'. Muéstramela: el ID AW- es lo que va antes de la barra y la ETIQUETA lo que va después.
5. Goals → Summary: si hay otra conversión marcada como Primary, dime cuál es. No la cambies sin preguntarme.

PARTE 3 · GHL: códigos en las páginas
Cuenta de GHL: Orchid. Sites → Funnels → "Orchid · Agendar".
1. Toma los bloques P y Q del archivo y reemplaza AW-XXXXXXXXXX por el ID de la Parte 2 y ETIQUETA por la etiqueta. Revisa que no quede ningún XXXXXXXXXX ni "ETIQUETA".
2. Paso /book-a-call → Edit → clic en el elemento Custom Code → Open Code Editor:
   a. Pega el bloque P al principio del código, antes de todo lo demás. No borres ni cambies nada del código que ya está.
   b. Haz el cambio del bloque R: busca la frase exacta y reemplázala. Si la frase no está, no la agregues en otro lugar: avísame.
   c. Save → Publish. Si el primer clic en Publish solo abre el panel de SEO, dale Publish otra vez hasta ver "Page published successfully".
3. Paso /book-a-call-thanks → lo mismo, pegando el bloque Q al principio. Save → Publish.
4. Dime si en alguna de las dos páginas el código ya tenía una etiqueta de Google (googletagmanager.com/gtag). Si la tenía, no pegues otra: avísame.

PARTE 4 · Prueba TEST 59
1. Abre en una ventana de incógnito la URL del bloque S.
2. Con Google Tag Assistant (tagassistant.google.com), confirma que la etiqueta AW- carga en /book-a-call.
3. Agenda una cita con los datos del bloque S (TEST 59) en cualquier horario disponible.
4. En /book-a-call-thanks, confirma en Tag Assistant que el evento "conversion" se envía una sola vez.
5. En GHL → Contacts, busca TEST 59 y dime si tiene utm_source = google. Después cancela esa cita en el calendario. No borres el contacto.

PARTE 5 · Campaña "Asistente virtual"
1. + Create → Campaign → "Create a campaign without guidance" → Search. Si pide un resultado, "Website visits" con la URL del bloque C.
2. Nombre: bloque A.
3. Bidding: "What do you want to focus on?" → Clicks → marca "Set a maximum cost per click bid limit" → $8.
4. Networks: desmarca "Search Network partners" y "Display Network".
5. Locations: United States. En Location options: "Presence: People in or regularly in your included locations".
6. Languages: English y Spanish.
7. AI Max, Broad match y Automatically created assets: apagados.
8. More settings:
   - Start date: 4 de enero de 2027, sin fecha de fin.
   - Ad schedule: Monday a Friday, 8:00 AM – 7:00 PM.
   - Campaign URL options → Final URL suffix: bloque D.
9. Tres grupos de anuncios, con las palabras clave tal cual (las comillas son frase y los corchetes, exacta):
   - "VA · Contratar": bloque F1
   - "VA · Bilingüe": bloque F2
   - "VA · Ejecutivo remoto": bloque F3
10. Un anuncio adaptable en cada grupo:
   - Final URL: bloque C.
   - Display path: según el bloque L.
   - Títulos: los 15 del bloque J.
   - Descripciones: las 4 del bloque K.
   - No fijes ("pin") ningún título. No agregues el título "$200 Off Your First Hire".
11. Assets: Callouts del bloque N. Structured snippet con el encabezado "Services" y los valores del bloque O.
    - Business name: Orchid. Business logo: gads_logo_orchid_1200x1200.png.
    - Images (Image assets): en el grupo "VA · Contratar" las dos fotos gads_photo_entry_*, en "VA · Bilingüe" las gads_photo_inter_* y en "VA · Ejecutivo remoto" las gads_photo_adv_* (cada una en 1200x1200 y 1200x628). Si Google solo deja ponerlas a nivel de campaña, sube las 6 ahí.
    - Descárgalas de https://github.com/manlizard-sys/metaads2026/tree/claude/admiring-franklin-wrfknt/build/google_ads/imagenes (abre cada archivo y usa "Download"). No recortes ni edites las imágenes en Google; si Google pide recortar, acepta el recorte centrado.
    - Sin sitelinks ni llamadas.
12. Budget: $10 diarios. Antes de publicar, muéstrame el resumen de la campaña (fecha de inicio, presupuesto, redes, ubicación, idiomas) y espera mi OK.
13. Después de publicar: campaña → Audiences, keywords and content → Search keywords → Negative keywords → + → agrega a ESTA campaña la lista del bloque H, una palabra por línea.

PARTE 6 · Campaña "Marca"
Igual que la Parte 5, con estos cambios:
- Nombre: bloque B.
- Tope de CPC: $2.
- Sin horario: todos los días, todo el día.
- Final URL suffix: bloque E.
- Un solo grupo "Marca" con las palabras clave del bloque G.
- Anuncio: títulos del bloque M, descripciones del bloque K, Display path "free" / "call".
- Presupuesto: $2 diarios.
- Negativas: bloque I.
Antes de publicar, muéstrame el resumen y espera mi OK.

AL TERMINAR, dime:
- La línea send_to.
- El resultado de la prueba TEST 59.
- El estado de las dos campañas y de sus anuncios (Pending / Eligible / Disapproved, y el motivo si alguno sale rechazado).
- Cualquier cosa que Google haya activado por defecto y que no hayas podido apagar.
