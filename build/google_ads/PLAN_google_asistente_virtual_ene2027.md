# Google Ads · Asistente virtual · lanzamiento lunes 4 ene 2027

Primera campaña de Google de la estrategia 2027 (decidido el 23 dic). Prueba de 90 días, aparte del presupuesto de Meta.
Archivos para importar con **Google Ads Editor** en esta misma carpeta (`1_campaigns.csv` … `6_assets.csv`), generados por `scripts/build_google_ads_va.py`. Todo se importa **en pausa**.

## Estructura y presupuesto

| Campaña | Grupos de anuncios | $/día | ≈ $/mes | Puja inicial |
|---|---|---|---|---|
| Orchid · Search · Asistente virtual · Ene 2027 | VA · Contratar · VA · Bilingüe · VA · Ejecutivo remoto | 10 | 305 | Maximizar clics, tope de CPC $8 |
| Orchid · Search · Marca · Ene 2027 | Marca | 2 | 60 | Maximizar clics, tope de CPC $2 |
| **Total** | | **12** | **≈ 365** | |

- Solo red de búsqueda de Google: sin Display, sin socios de búsqueda, sin Performance Max.
- EE. UU., idiomas inglés y español. Asistente virtual de lunes a viernes, 8 am – 7 pm (zona horaria de la cuenta: poner Nueva York al crearla).
- Concordancia de frase y exacta. 40 palabras clave en total (ver `3_keywords.csv`).
- A los 30 citas registradas se pasa a "Maximizar conversiones". Con este presupuesto es probable que no se llegue en 90 días; entonces se sigue con clics y se optimiza a mano.

## Palabras negativas (desde el día 1)

Trabajo y empleo: jobs, job, work from home, remote jobs, salary, pay rate, how to become, become a virtual assistant, course, training, certification, upwork, fiverr, indeed, glassdoor, career, resume, apply, no experience, entry level jobs, free.
Asistentes de software: alexa, siri, google assistant, chatgpt, ai assistant, app, software, android, iphone, samsung, bixby, cortana, chatbot.
Otras: reddit, template. En la campaña de marca también: orchids, orchid care, flower, plant.

**No son negativas a propósito:** "hiring" (quien busca "hiring a virtual assistant" quiere contratar), "part time" (Annette buscaba medio tiempo) y "philippines"/"india" (son compradores que comparan precios offshore). Se revisan en los términos de búsqueda.

## Anuncios (adaptables de búsqueda, uno por grupo)

Títulos (máx. 30 caracteres): Hire a Bilingual VA · Virtual Assistant for Your Biz · Bilingual Virtual Assistants · Remote Executive Assistant · English & Spanish Support · Free 30-Minute Discovery Call · For U.S. Business Owners · We Match the Right Fit · No Need to Pick the Level · Save $40,000 on Your Next Hire · Book Your Free Call Today · Admin, Calls, Email & More · Get Your Time Back · Hiring Help, Not a Job Post · Orchid Virtual Assistants.

Descripciones (máx. 90):
1. Bilingual professionals handle admin, calls and email so you can focus on growth.
2. Tell us what you need. We match the right person and level for your business.
3. Free 30-minute call over Google Meet. No commitment. For U.S. business owners.
4. A service for businesses hiring help, not a job posting. Book your free call today.

Extensiones: textos destacados (English & Spanish · Free Discovery Call · No Commitment · Matched to Your Needs) y fragmento estructurado de Servicios (Admin support, Customer service, Scheduling, Email management, Bookkeeping).

**Promo:** el título "$200 Off Your First Hire" está listo pero **no se usa** hasta que la landing muestre la promo; un anuncio que promete algo que la página no dice baja la calidad y confunde al lead. "Save $40,000 on Your Next Hire" es el mismo dato de los anuncios v2 de Meta; si Josué quiere quitarlo, se borra antes de importar.

## Destino y medición

- URL final: `https://go.orchidpros.com/book-a-call` (la página activa: "A bilingual professional on your team", llamada gratis de 30 min, calendario).
- Sufijo de URL final: `utm_source=google&utm_medium=cpc&utm_campaign=gads_va_ene27&utm_content={adgroupid}&utm_term={keyword}` (marca: `gads_marca_ene27`). Las UTM pasan al calendario y llegan a GHL.
- Conversión principal: **"Cita agendada"**, con la etiqueta de Google en `/book-a-call-thanks`, una vez por sesión, igual que el evento Schedule de Meta.
- Las visitas desde Google entran al píxel de Meta de la landing: se crea en Meta la audiencia "Web · utm_source=google · 30 días" para retargeting.

## Cambios necesarios en la landing (GHL, antes del 4 ene)

1. **Etiqueta de Google** (gtag con el ID AW- de la cuenta) en `/book-a-call` y `/book-a-call-thanks`; en la de gracias, el evento de conversión "Cita agendada".
2. **gclid:** el script de `/book-a-call` solo borra los datos personales, así que el `gclid` se conserva; verificar que la versión publicada siga igual. La página de gracias lo lee de la cookie. Detalle y código en `LANDING_cambios_GHL.md`.
3. **Filtro de empleo:** una línea bajo el título, "For business owners hiring help. Not a job posting." Google no tiene el filtro contratar / trabajar del formulario de Meta.
4. **Promo (opcional):** si se usa en los anuncios, una línea "$200 off your first hire" en la página.

## Lista para el lanzamiento

| # | Qué | Quién | Para cuándo |
|---|---|---|---|
| 1 | Revisar la cuenta existente: facturación activa, zona horaria y recomendaciones automáticas apagadas | Manuel | 30 dic |
| 2 | Crear la conversión "Cita agendada" y copiar el ID AW- y la etiqueta | Manuel | 30 dic |
| 3 | Cambios 1–3 de la landing en GHL y prueba con un TEST (siguiente número libre: 59) | Manuel | 2 ene |
| 4 | Importar los 6 CSV con Google Ads Editor, revisar y publicar en pausa | Manuel | 2 ene |
| 5 | Audiencia de Meta con visitas desde Google | Manuel | 2 ene |
| 6 | Activar las dos campañas | Manuel | lun 4 ene |
| 7 | Revisar términos de búsqueda cada 2–3 días las primeras 2 semanas y sumar negativas | Manuel | ene |
| 8 | Google entra al informe de cada lunes (gasto, clics, citas, leads en GHL con utm_source=google) | Manuel | desde el 11 ene |

## Qué esperar y reglas

- Estimación sin datos propios todavía: con un CPC de $5–12, los ~$305 al mes dan unos 25–60 clics. Si 5–10% agenda, son 1–6 citas al mes. Revisar el CPC real en el Planificador de palabras clave antes de lanzar.
- Si a los 90 días no hay ninguna cita, se apaga. Si da calificados a ≤ $300, sube a $600–900/mes (regla de la estrategia 2027).
- La primera semana coincide con el regreso de vacaciones: no juzgar antes del 18 ene.
