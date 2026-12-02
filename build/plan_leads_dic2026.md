# Plan · Campaña de leads broad con formulario instantáneo · Diciembre 2026

Estado: BORRADOR PARA APROBAR. No hay nada publicado en Meta.

## 1. Creativos (Higgsfield + composición, ya listos)

Solo se corrigió lo que prometía algo que no existe. Cada corrección se pegó sobre el archivo original, así que el resto del diseño es idéntico pixel a pixel.

| Creativo | Cambio | Destino |
|---|---|---|
| 40k_less | Ninguno (ya decía "Book a free call") | Leads |
| save_40k | Botón "See how much you'd save →" → "Book a free call →" (no hay calculadora) | Leads |
| get_help | Subtítulo "…in a few minutes" → "…on a free 30-minute call."; botón "Take the free assessment →" → "Book a free call →" (no hay evaluación) | Leads |
| new_year_resolution | Etiqueta "FREE ASSESMENT" (con error) → "FREE 30-MIN CALL"; botón → "Book a free call →" | Awareness/engagement |
| gift_time | Etiqueta "GIFT CARD" → "HOLIDAY 2026"; botón "Send a gift card →" → "Tag them below →" (no existe la tarjeta regalo) | Awareness/engagement |
| reloj_arena | Ninguno | Awareness/engagement |

- Versiones 9:16 (1080x1920) de los 3 morados, para Stories y Reels: el creativo 4:5 centrado sobre un fondo desenfocado del mismo diseño. El "expand" de Higgsfield duplicaba el logo y los regalos, así que lo descarté.
- Archivos en `build/creatives/dec2026/fixed/`. Originales intactos en `build/creatives/dec2026/`.
- Pendiente de Orchid: confirmar "~20 days" en save_40k. Si no es real, lo cambio a "Weeks" antes de publicar.

## 2. Qué dice la literatura (resumen aplicado)

1. **Formulario de "Mayor intención"** (pantalla de revisión antes de enviar). Baja el volumen, pero sube la calidad, que es nuestro problema.
2. **1–3 preguntas de selección múltiple**, y solo preguntas que ventas usaría. Si son abiertas o hay muchas, se abandona el formulario.
3. **Medir por costo por lead calificado**, no por costo por lead.
4. **Velocidad de contacto**: el lead de formulario se enfría en minutos. SMS y correo automáticos en menos de 5 minutos, y llamada el mismo día.
5. **Devolverle a Meta qué leads sirven** (Conversions API para CRM con el lead_id) y, con volumen, optimizar por "Conversion Leads". Los proveedores dicen hasta ~21% menos costo por lead de calidad, pero necesita 3–4 semanas de datos.
6. **Excluir Audience Network**. Es la fuente típica de leads basura.
7. **Un formulario publicado no se edita**: se duplica.

Lo que nos pasó a nosotros (Test C, octubre): $82 y 0 leads, y el 88% del gasto se fue a anuncios superpuestos de Reels. Lección: controlar ubicaciones desde el día 1.

Fuentes: wevion.ai, leadsync.me, olbuz.com, tofuads.com, zephraai.com, keepersdigital.com, convs.io, adseditor.app, la documentación de Meta Conversion Leads, zapier.com y make.com (enlaces en CHANGELOG al publicar).

## 3. Estructura

**Campaña** "Orchid · Leads · Dic 2026 · Broad IF". Objetivo Leads, ubicación de conversión Formulario instantáneo, meta Maximizar leads. Pasa a Conversion Leads cuando GHL devuelva eventos (sección 5).

**Un solo conjunto broad.** Con $30/día, partir en 5 conjuntos deja a cada uno con ~5 leads/mes, y ninguno sale de aprendizaje. Lo que define el vertical es el anuncio: con la segmentación abierta, Meta busca a la persona según el creativo y el copy.

- País: **EE. UU. + Canadá sin Quebec** (confirmado). El anuncio de healthcare dice "U.S. practices" para filtrar solo (HIPAA es de EE. UU.). Los leads canadienses (+1 con código de área de Canadá) se etiquetan "canada" en GHL.
- Edad: público Advantage+ con edad mínima 30, sin intereses.
- Exclusiones: leads y clientes actuales (público personalizado GHL).
- Ubicaciones: Feed de Facebook e Instagram, Stories, Reels (con la versión 9:16). **Fuera:** Audience Network, anuncios superpuestos en Reels, columna derecha, Messenger.
- Presupuesto: **$55/día del 3 al 20 dic, pausa del 21 dic al 1 ene, ~$47/día en enero.** Ver sección 9.
- Botón: "Sign up" ("Book now" no se acepta con formulario instantáneo; lo vimos en octubre).

**5 anuncios, uno por vertical.** Cada uno lleva los 3 creativos morados (formato flexible, Meta elige la imagen) y el copy de su vertical:

| Anuncio | Ángulo |
|---|---|
| Entrepreneurs | Dejar de hacer todo uno mismo |
| Realtors | Más tiempo para mostrar casas y cerrar |
| Healthcare | Recepción bilingüe y HIPAA-trained |
| Finance | Más tiempo con clientes y menos admin |
| Accounting | Ayuda antes de la temporada de impuestos |

## 4. Formulario instantáneo (mismas preguntas del landing)

"Orchid · Broad · Higher intent · Dic 2026", tipo **Mayor intención**.

- **Intro:** "Book a free 30-minute call". Viñetas:
  - Bilingual professionals who work your U.S. hours.
  - Selected by people, not AI.
  - Ongoing HR support from Orchid.
  - Free replacement if it's not the right fit.
- **P1 (filtro, igual al landing):** "Are you hiring or looking for a job?" → "I want to hire." / "I'm looking for a job."
- **P2 (tipo de negocio):** opciones del landing más los verticales nuevos:
  - Healthcare practice (medical, dental, therapy, chiro)
  - Real estate or mortgage
  - Accounting, bookkeeping or tax
  - Finance or insurance
  - Home services or construction
  - E-commerce
  - Professional services (legal, consulting, agency)
  - Other
- **P3 (recomendada, no está en el landing):** "When would you like help to start?" → "In the next 30 days" / "In 1–3 months" / "Just exploring". Sirve para que ventas priorice. La quito si prefieres el espejo exacto del landing.
- **Contacto (precargado):** nombre, email, teléfono.
- **Privacidad:** https://orchidpros.com/privacy-policy-2/
- **Pantalla final:** "Thanks! Pick a time for your call". Botón a `https://go.orchidpros.com/book-a-call?utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_if&utm_content={{ad.name}}`.
- **Quien elige "I'm looking for a job":** llega igual a GHL, pero con la etiqueta job-seeker, y sale de ventas y de la señal a Meta.

## 5. Tracking

1. **Formulario → GHL** (integración ya probada en octubre): llega con la etiqueta fb-instant-form. Se añade una etiqueta por vertical, según la P2 o el nombre del anuncio. Dispara el workflow "01 - Lead nuevo".
2. **Contacto rápido:** SMS y correo automáticos en menos de 5 minutos, con el enlace para agendar. Tarea para ventas el mismo día.
3. **UTM** en la pantalla final: así el píxel atribuye la cita en book-a-call a esta campaña y a ese anuncio.
4. **Señal de calidad de vuelta a Meta:** prompt `build/prompts/chrome_calidad_leads.md`, pendiente de correr. Envía "Lead calificado" y "Llamada agendada" por CAPI con el lead_id, solo cuando ventas lo confirma. Cuando haya ~20 calificados, se cambia la meta a Conversion Leads.
5. **Informe semanal:** costo por lead, costo por lead calificado (empleador + vertical objetivo + timing ≤3 meses) y costo por llamada agendada.

## 6. Awareness y engagement

- **Creativos:** gift_time, reloj_arena y new_year_resolution.
- **Campaña:** reutilizar la de awareness/IG que ya corre (~$3/día). Subirla a $5/día con estos 3 creativos y apagar los de Black Friday que queden.
- **Objetivo:** engagement en Facebook e Instagram, para crear públicos de gente que interactuó. Sirven para retargeting en enero.

## 7. Reglas

- **Pausar un anuncio** si gasta $60 con 0 leads.
- **Pausar la campaña** si a los 7 días el costo por lead calificado pasa de $150.
- **Escalar +20% cada 3 días** si el lead calificado cuesta menos de $80.
- **No tocar nada** las primeras 72 h, salvo errores.

## 8. Pendiente de Orchid antes de publicar

1. ~~Presupuesto~~ → definido: $1,800 en diciembre.
2. ¿"~20 days" es real?
3. ~~Canadá~~ → sí, sin Quebec.
4. ¿P3 (timing) sí o no?

## 9. Presupuesto: diciembre $1,800 (lo no gastado pasa a enero) + enero $1,000

| Periodo | Leads | Awareness | Total |
|---|---|---|---|
| 1–2 dic (real) | — | ~$3/día | ~$6 |
| 3–20 dic | $55/día | $6/día | ~$1,100 |
| 21 dic–1 ene | **pausada** | $6/día | ~$70 |
| **Gasto diciembre** | | | **~$1,170** |
| **Pasa a enero** | | | **~$630** |
| **Enero** ($1,000 + $630) | ~$47/día | ~$6/día | **~$1,630** |

Por qué:
- Se lanza ahora para llegar a enero con la campaña optimizada y el flujo de GHL y de ventas probado.
- Se pausa en feriados, cuando la intención B2B cae y los CPM suben.
- Enero mantiene casi el mismo ritmo diario: Meta no tiene que reaprender y aprovechamos el pico de "New Year".
- Reactivar el 2 de enero a $47/día, el mismo conjunto: no se duplica, para no perder el aprendizaje.
- Pausa de hasta ~12 días: Meta conserva el aprendizaje si no se edita el conjunto.
