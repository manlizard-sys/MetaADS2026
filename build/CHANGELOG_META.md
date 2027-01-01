# Bitácora de cambios · Meta Ads OrchidPros

Registro de todo lo que se cambió en la cuenta `act_1806647434085082`, en orden cronológico, con el motivo de cada cambio.
Los informes de los lunes leen este archivo para explicar qué se hizo cada semana.
**Regla:** cada vez que se cambia algo en Meta, en el formulario o en el seguimiento, se agrega una línea aquí el mismo día.
Las horas están en hora de Nueva York (zona horaria de la cuenta).

| Fecha | Quién | Qué cambió | Por qué |
|---|---|---|---|
| 2026-09-29 | Equipo Orchid (Ads Manager) | Se crea la campaña "ORCHID - Leads - Hire VA - 2026 OCT - ABO" (objetivo Leads, optimiza por el evento Lead del píxel). Conjunto "US \| 30-65 \| Owners - Legal - Health". Anuncios en video V1–V4 y carruseles C1–C2. | Lanzamiento. |
| 2026-10-01 | Equipo Orchid (Ads Manager) | Se agregan 8 anuncios estáticos (S1–S8). | Más variedad de creativos. |
| 2026-10-06 | Claude | Primer análisis de 30 días, verificación de cuenta y píxel, dashboard publicado. Se crean dos rutinas automáticas: alerta diaria (martes a viernes) e informe semanal (lunes). Solo lectura. | Seguimiento. |
| 2026-10-11 ~23:56 | Equipo Orchid (Ads Manager) | Se pausan todos los videos (incluido V2), los carruseles y S3. Quedan activos solo S1, S6 y S8 (estáticos). | Decisión manual; no quedó registrado el motivo. |
| 2026-10-12 | Claude | Se conecta GHL en modo solo lectura. Hallazgo: de 4 leads que llegaron desde Meta en 30 días, 3 buscaban trabajo; el único que quería contratar vino de V2 y agendó. | Medir la calidad real de los leads. |
| 2026-10-12 | Equipo Orchid (GHL) | Se simplifica el formulario de la landing (go.orchidpros.com/hire). | Facilitar el envío y filtrar a quien busca trabajo. |
| 2026-10-12 | Claude (aprobado por el dueño) | Conjunto de anuncios: Advantage+ Audience **apagado**, edad **30–65** como límite estricto, ubicación solo **"vive en EE. UU."**. Anuncios: **V2 y V1 activados**, **S1 y S6 pausados**; S8 sigue activo. Respaldo: `build/backup-2026-10-12-before-changes.json`. | Meta estaba ampliando la audiencia por su cuenta (gasto en 18–34 años) y llegaban buscadores de empleo. V2 es el único anuncio que trajo un comprador real. |
| 2026-10-12 | — | Se intentó excluir intereses de empleo (Job hunting, Indeed, Virtual assistant…). **Meta ya no lo permite** en los conjuntos de anuncios. | — |
| 2026-10-12 | Equipo Orchid | La app de Meta "Orchid Automation" pasa a modo **Live** (política de privacidad y borrado de datos: orchidpros.com/privacy-policy-2/). | Meta exige modo Live para crear anuncios por API. |
| 2026-10-12 | Claude (aprobado por el dueño) | **Copy v3** publicado en V1, V2 y S8: la primera línea le habla al que contrata ("Law firm owners:", "Business owners:", "Ready to hire your first virtual assistant?"), con precio desde $1,000/mes y sin palabras de empleo. Texto completo: `build/copy_v3.md`. Respaldo: `build/backup-2026-10-12-copy-v2-creatives.json`. | Que Meta (Andromeda) le muestre los anuncios a dueños de negocio y no a quien busca trabajo. |
| 2026-10-14 | Claude (aprobado por el dueño) | **S8 Comparison pausado.** Quedan activos V2 y V1. | Desde el 12 oct: $14.19, 108 impresiones, 0 clics. Además, el 13 oct llegó 1 lead de V2 que buscaba trabajo, pese al copy v3: el creativo (asistente en cámara, "19 jobs" en pantalla) sigue atrayendo candidatos. |
| 2026-10-16 | Claude (aprobado por el dueño) | **Copy v4 creado (pausado):** S9 Attorneys In-Person Cost (ad 120257317009730196) y S10 Interns Turnover (ad 120257317011350196) en el conjunto nacional, formato flexible con 3 imágenes cada uno (creativos de Debi del 15 oct, precio "from $15/hr" aprobado). **Piloto hiperlocal creado (pausado):** conjunto 120257317011450196 "HYPERLOCAL \| Immigration courts NYC-Newark-PHL", pines de 1 milla en 26 Federal Plaza NY, 970 Broad St Newark, 30 N 41st St y 900 Market St Philadelphia; 25–65; intereses Law firm, Lawyer, Bar association; $10/día hasta el 4 nov; con S9 y S10. **Conjunto nacional baja de $38.89 a $28.89/día** (total de la cuenta se mantiene en $38.89). Plan al activar: pausar V1 y no tocar nada 4 días. Script: `scripts/launch_copy_v4.py`. | Probar un mensaje centrado en la firma que contrata y llegar a abogados de inmigración donde trabajan. Meta retiró el interés AILA, se reemplazó por Bar association. |
| 2026-10-16 | Claude (orden del dueño) | **Activados S9 y S10** (nacional y Hyperlocal) y el **conjunto HYPERLOCAL**. **V1 pausado.** Activos: V2, S9, S10 en el nacional ($28.89/día) y S9, S10 en el hiperlocal ($10/día). Total $38.89/día. **Congelado sin cambios hasta el martes 20 oct.** | Dar a los anuncios nuevos presupuesto y fase de aprendizaje limpia. V1 pausado para que no les quite gasto; V2 queda como control. |
| 2026-10-16 | Equipo Orchid (Ads Manager) | Conjunto nacional **pausado**; conjunto HYPERLOCAL sube a **$32/día** (total de la cuenta $32/día). | Concentrar el presupuesto en el piloto de inmigración. |
| 2026-10-16 | Claude (pedido del dueño) | **🔵 S11 Immigration Intake Calls** creado y activado en HYPERLOCAL (ad 120257318010750196). Imagen de S5 (abogada al teléfono) + copy propio para abogados de inmigración (`build/copy_s11.md`). El 🔵 marca que el copy es de Claude, no el entregado por el equipo. | Dos creativos eran pocos para que Meta aprenda; un tercer ángulo (llamadas de intake en español que se pierden) específico para inmigración. |
| 2026-10-16 | Claude (pedido del dueño) | HYPERLOCAL sube de $32 a **$38.89/día** (nacional sigue pausado; total $38.89/día). | Volver al presupuesto diario acordado. |
| 2026-10-17 | Claude (orden del dueño) | **Botón de S9, S10 y 🔵 S11 (hiperlocal) cambiado de BOOK_NOW a BOOK_TRAVEL** (nuevos creativos 1550590523489918, 1647295580254274, 2949298882115084; mismo copy, imágenes y nombres). Respaldo: `build/cta-fix-2026-10-17.json`. Revisión de resultados se mantiene para el miércoles 21. | BOOK_NOW abría el formulario de citas nativo de la página ("Request date & time", hora de Bogotá) en vez de la landing; esas solicitudes no llegan a GHL. BOOK_TRAVEL dice "Book now" y lleva a go.orchidpros.com/hire, igual que V2. Hallazgo adicional: la página tiene categorías Real Estate, Recruiter y Lawyer & Law Firm; se recomendó cambiarlas. |
| 2026-10-17 | Claude (orden del dueño) | **🔵 S11: imagen cambiada** de la de S5 (no aprobada) a los creativos aprobados de Debi still_depending_on_interns 1 y 2 (persona al teléfono), como variaciones. Copy y botón BOOK_TRAVEL iguales. Nuevo creativo 1130272966055849. Respaldo: `build/s11-image-swap-2026-10-17.json`. | Solo se usan los creativos aprobados (carpeta de Drive de Debi). |
| 2026-10-17 | Claude (orden del dueño) | **S10 Hyperlocal: queda solo con still_depending_on_interns 3** (antes 1, 2 y 3), para que no comparta imágenes con 🔵 S11 (interns 1 y 2). S9 sin cambios (attorneys 1–3). Respaldo: `build/s10-image-split-2026-10-17.json`. Nota: 🔵 S11 aparece **pausado** (lo pausó el equipo en Ads Manager). | Que los 3 anuncios del hiperlocal tengan imágenes distintas. |
| 2026-10-19 | Claude (pedido del dueño) | **Banca de 6 anuncios 🔵 H1–H6 creada en PAUSA** en HYPERLOCAL, uno por cada imagen aprobada de Debi, con copy nuevo por imagen (follow-ups, papeleo nocturno, sábados, clientes hispanohablantes, teléfono mientras estás en corte, costo del soporte presencial). Botón BOOK_TRAVEL. No gastan nada. Copy: `build/copy_hyperlocal_bench.md`. Script: `scripts/launch_bench.py`. | Tener creativos listos para rotar sin esperar; más diversidad para Andromeda. |
| 2026-10-19 | Claude (orden del dueño) | **S10 Interns Turnover (hiperlocal) pausado. 🔵 H3 Saturdays Back activado.** Activos en HYPERLOCAL: S9, 🔵 S11, 🔵 H3. Presupuesto sin cambios ($38.89/día). | S10 pasó el criterio de corte: $48.96 sin leads, CPM $95 (el 18 oct gastó $36 con 1 clic). |
| 2026-10-20 | Claude (aprobado por el dueño) | **Pausa automática de fin de semana programada:** todos los viernes 3:46 pm (NY) se pausan los conjuntos activos y los lunes 7:50 am se reactivan solo esos (`scripts/weekend_pause.py`, tareas programadas "Pausa fin de semana Meta Ads" y "Reactivar Meta Ads lunes"). Primera pausa: viernes 23 oct. | Fines de semana con CPM ~$99 y casi sin clics (18 oct: $51.69 por 3 clics); la audiencia profesional no está activa. |
| 2026-10-21 | Claude (aprobado por el dueño) | Saldo pendiente de Meta pagado (la cuenta estuvo sin entregar el 19–20 oct por pago rechazado, $102.28). **HYPERLOCAL sube de $38.89 a $45/día.** | Presupuesto de $1,000/mes con pausa automática de fines de semana (~21.7 días hábiles al mes). |
| 2026-10-23 | Claude (orden del dueño) | **🔵 S11 pausado, 🔵 H5 Phones While In Court activado.** Activos: S9, 🔵 H3, 🔵 H5. Presupuesto $45/día (el dueño decidió que el tope de $1,000/mes rige desde noviembre; octubre cierra por encima). | S11 superó el criterio de corte: desde el 19 oct $73 con CPM $133 y 3 visitas a la landing, 0 leads. |
| 2026-10-23 | Claude (pedido del dueño) | **Formulario instantáneo creado** en la página Orchid Pros: "Orchid · Law firms · Higher intent · Test C · 2026 Nov" (id 2620655611681341), mayor intención, con la pregunta filtro hire/job y el tipo de firma. No está en ningún anuncio todavía. Plan de la prueba A/B/C de noviembre: `build/prueba_ABC_noviembre.md`. | Probar qué destino trae más leads calificados: landing de solo formulario, landing completa o formulario de Meta. |
| 2026-10-23 | Claude (automático, aprobado por el dueño) | Pausa de fin de semana: HYPERLOCAL \| Immigration courts NYC-Newark-PHL pausado (vie 3:47 pm NY). Se reactiva el lunes 26 a las 7:50 am. | Pausa de fin de semana (vie 4 pm – lun 8 am). |
| 2026-10-26 | Claude (automático, aprobado por el dueño) | Fin de la pausa de fin de semana: HYPERLOCAL reactivado (lun 7:54 am NY), $45/día. Gasto sáb–dom: $0; viernes: $36.15; octubre acumulado: $886.56. | Reactivación tras la pausa de fin de semana. |
| 2026-10-26 | Claude (orden del dueño) | **Prueba A/B/C de destino activada** (antes de lo planeado, a pedido del dueño). Conjuntos: TEST A landing solo formulario /hire-form (120257470333040196), TEST B landing completa /hire (120257470336210196), TEST C formulario instantáneo 2620655611681341 (120257470343710196). $15/día c/u, NY-NJ-PA, 30–65, Law firm/Lawyer/Bar association, mismos anuncios S9, 🔵 H3, 🔵 H5. Prueba A/B de Meta (ad study 1157711676609090) separa públicos; termina el 21 nov. C usa botón "Sign up" (Meta no acepta "Book now" con formulario instantáneo). **HYPERLOCAL pausado.** Total $45/día. Landing B corregida y /hire-form creada por el equipo en GHL; lead de prueba de C llegó a GHL con etiqueta fb-instant-form. | Medir qué destino trae más leads calificados por dólar. |
| 2026-10-26 | Claude (orden del dueño) | **Prueba consolidada a B vs C:** TEST A pausado; 🔵 H5 pausado en B y C; B y C a $22.50/día c/u con S9 y 🔵 H3. Total $45/día. La división de público de Meta no se puede editar (A conserva su tercio sin entrega); B y C siguen separados. Sin cambios hasta el viernes 30. | Con $45/día, tres versiones no producen datos. Objetivo de la semana: saber si el formulario instantáneo trae volumen y si sus leads son firmas o candidatos, para elegir el destino de los videos de noviembre. H5 trajo un buscador de empleo. |
| 2026-10-27 | Claude (orden del dueño) | **TEST B y TEST C: ubicaciones solo Feed de Facebook** (fuera Instagram, Reels, anuncio superpuesto en Reels, Stories, columna derecha, Marketplace). Resto de la segmentación y $22.50/día sin cambios. Hasta el viernes 30. | C gastó el 88% ($43) en anuncios superpuestos de Reels con 0 leads; B pagó $18 por 52 impresiones en Reels. Los anuncios son imágenes 4:5 pensadas para el feed. |
| 2026-10-29 | Claude (orden del dueño) | **Todo apagado:** TEST B y TEST C pausados (~2 pm NY). No queda ningún conjunto activo en la cuenta. La prueba B vs C cierra con $0 leads: B $102 / 6 visitas, C $82 / ~14 formularios abiertos. | Decisión del dueño: no seguir gastando hasta la campaña nueva con videos y oferta de menor compromiso (desde el 1 nov). |
| 2026-10-30 | Claude (orden del dueño) | Pausa automática de fin de semana **desactivada** (tareas "Pausa fin de semana Meta Ads" y "Reactivar Meta Ads lunes" en off). Noviembre: campaña continua, $1,000/mes = 20% awareness / 80% lead gen. | La campaña de noviembre corre todos los días. |
| 2026-11-01 | Claude (orden del dueño) | **Campañas de noviembre creadas** ($1,000/mes, del 2 al 30 nov, inicio lun 2 nov 00:00 NY). **Awareness (20%, $6.90/día):** "Orchid · Awareness · Video POV · Nov 2026", ThruPlay, 6 conjuntos de $1.15/día por mercado (Legal, RealEstate, Accounting, Finance, Entrepreneurs, Healthcare), US 25–65, video POV email 9:16 + 1:1 por ubicación (subido una vez por mercado), copy de Claude aprobado, CTA Learn more → orchidpros.com. **Leads (80%, $27.59/día):** "Orchid · Attorneys · Nov 2026", evento Lead del píxel: Warm (web 180D + interacción FB/IG 365D, $8/día) y Prospecting abogados (law + dueños de pymes, US 30–65, $19.59/día). Anuncios A1 → go.orchidpros.com/hire-50off (Get offer) y B1 → go.orchidpros.com/50off-form (Sign up), copies exactos del brief (3 textos + 3 titulares), formato flexible 4:5 + 9:16. IG: orchidpros.staffing. Script: `scripts/launch_nov2026.py`. | Plan de noviembre: awareness multisector para medir qué mercado responde y alimentar retargeting; leads con oferta $0 upfront / 50% off. |
| 2026-11-01 | Claude (orden del dueño) | **Campañas de noviembre ACTIVADAS** (22:10 NY) con inicio lun 2 nov 00:00 NY: 2 campañas, 8 conjuntos, 10 anuncios (en revisión de Meta). Total $34.49/día × 29 = $1,000. Pendiente: audiencia "video 50%" para Warm (Meta exige que el video esté asociado a la página; se reintenta el 2 nov). Queda un conjunto vacío duplicado "AW · Legal" (120257579635360196) en pausa y sin anuncios, de un intento fallido; no gasta. | Lanzamiento de noviembre. |
| 2026-11-01 | Claude (orden del dueño) | **Leads consolidado en un solo conjunto:** Warm pausado; Prospecting abogados sube a **$27.59/día** (todo el presupuesto de leads). Se agrega **V1 · POVEmail · Lead** (video POV, copy de awareness, titular "$0 upfront + 50% off your first month", Get offer → hire-50off) junto a A1 y B1. Awareness sin cambios (6 × $1.15). Total $34.49/día. Revisiones programadas: 2 nov 10 am (arranque) y 16 nov (mercados de awareness + retargeting). | Investigación: con presupuesto chico conviene consolidar (≈50 resultados/semana por conjunto para aprender); la variedad va en los creativos. El público Warm (<2,000 personas) se saturaba con $8/día. |
| 2026-11-02 | Claude (orden del dueño) | **Leads con horario:** nuevo conjunto "Prospecting · Attorneys · 6am-10pm ET · lifetime · Nov26" (120257589638070196), presupuesto total $774.23 hasta el 30 nov (= $800 − $25.77 ya gastados), programación 6:00–22:00 en la hora local de cada persona, todos los días; mismo público y anuncios A1, B1, V1. Conjunto anterior (diario) pausado. Total de la cuenta sigue en ~$1,000/mes. | El 65% del gasto de leads del primer día se fue entre medianoche y 6 am con CPM $172. |
| 2026-11-02 | Equipo Orchid (GHL, vía Claude en Chrome) · verificado por Claude | **Medición corregida:** el formulario de las landings (hire-50off / 50off-form) ahora envía **Lead** al píxel (antes SubmitApplication, por eso la campaña de leads no recibía su evento). **API de Conversiones activa:** workflow "Meta CAPI · Lead calificado" envía **CompleteRegistration** por servidor cuando la respuesta es "I want to hire". Workflow "Meta CAPI · Cita agendada" despublicado (Schedule ya lo envía el calendario; estaba duplicado). Prueba 2 nov 2–3 pm NY: Lead (navegador) + CompleteRegistration (servidor), sin SubmitApplication. Primer lead calificado del mes (2 nov 11:56 NY, Immigration law, cita agendada) vía B1 · GetStartedFree; primer contacto V2 de octubre. | Que Meta optimice con el evento correcto y distinga leads calificados. |
| 2026-11-03 | Claude (orden del dueño) | Conjunto de leads (6am–10pm): **se quita Facebook Reels** de las ubicaciones. Quedan FB feed y Stories, IG feed, Stories y Reels. | 2–3 nov: FB Reels gastó $19.43 (24% del gasto de leads) con CPM $270 y 0 clics; FB feed trajo 5 de 7 clics y el lead calificado. IG feed (CPM $296, 1 clic) se revisa el 9 nov. |
| 2026-11-09 | Claude (orden del dueño) | Conjunto de leads (6am–10pm, 120257589638070196): **solo feed de Facebook** (se quitan IG feed, IG Reels, IG Stories y FB Stories). **Público Advantage+ activado:** intereses Law firm / Lawyer / Bar association y comportamientos Small business owners / Business page admins pasan a sugerencias; se agrega WEB - Visitantes 180D como sugerencia; edad sugerida 30–65 (mínimo fijo 25, el máximo que permite Meta con Advantage+); se mantiene excluido WEB - Leads 180D. Presupuesto sin cambios. Script: scripts/day7_leads_targeting.py. | Día 7 (2–8 nov): FB feed fue la única ubicación con resultados (8 clics, 4 visitas a la landing con $106); IG feed $34 con 0 clics, FB Stories CPM $787. El público manual (intereses Y comportamientos) dejaba el CPM en $110–198 sin bajar. |
| 2026-11-09 | Dueño (Ads Manager) | Conjunto de leads: **A1 · $0Upfront · Black pausado**, **V1 · POVEmail · Lead activado**. Quedan B1 y V1. | A1: $35 con 2 clics y 1 visita en la semana; probar el video en el feed de Facebook junto a B1. |
| 2026-11-13 | Claude (orden del dueño) | **Preparación del lanzamiento del 16 nov, todo en PAUSA:** (1) conjunto **BF · Healthcare · Free month · 6am-10pm · Nov26** (120257780775030196) en la campaña de leads: cargos de consultorio (dentist, PT, chiropractor, practice/office managers, medical director) con Advantage+, edad sugerida 30–65, solo feed de Facebook, presupuesto total $150 del 16 al 30 nov, sin anuncios. (2) Campaña **Orchid · IG Followers · Nov 2026** (120257780775350196, tráfico a perfil de Instagram), conjunto US amplio $2/día (120257780776320196) con el video POV Email. Copies en build/copy_bf_healthcare.md; reparto en build/plan_presupuesto_16nov.md. Script: scripts/prep_bf_healthcare.py. | Reunión del 10 nov: lanzar Black Friday enfocado en salud el 16 nov sin tocar el conjunto de B1 y crecer seguidores de Instagram. |
| 2026-11-13 | Claude (orden del dueño) | 4:00 pm Bogotá: **campaña de leads pausada** (Orchid · Attorneys · Nov 2026, 120257579673320196). Awareness sigue activa; IG Followers sigue en pausa. | Pausa de fin de semana hasta el lanzamiento programado para el domingo 15 a las 11:45 pm. |
| 2026-11-15 | Claude (orden del dueño) | **Todo en PAUSA para el lanzamiento del domingo a medianoche:** (1) **IG Followers** sube a **$3/día**, ubicaciones IG feed + Stories + Reels, 2 anuncios nuevos con los videos de Katheryne ("Does your VA speak Spanish?", 3:4 y 9:16); el anuncio POV queda apagado. (2) Creativos de Black Friday (Debi) subidos: Healthcare y "Companies & Entrepreneurs" en 4:5, 9:16 y 1:1. Creativo de salud listo para el conjunto BF · Healthcare (el anuncio se crea cuando la landing esté publicada). (3) **Campaña nueva "Orchid · Entrepreneurs · BF · Nov 2026"** (120257823104710196): conjunto 120257823105150196 con Entrepreneurship / Small business / dueños de negocio como sugerencia (Advantage+), edad sugerida 30–65, feed de Facebook, 6am–10pm, presupuesto total $120 (16–30 nov), creativo listo con UTM utm_campaign=bf_entrepreneurs_nov26 → go.orchidpros.com/business-free-month. Copies en build/copy_bf_nov16.json. Script: scripts/prep_bf_nov16.py. | Reunión del 10 nov y orden del 15 nov: engagement $3/día y una campaña para emprendedores, que en awareness tienen el alcance que más crece. |
| 2026-11-15 | Claude (orden del dueño) | **Abogados queda en pausa un tiempo** (no se reactiva el lunes). **Salud en campaña propia:** "🟢 Orchid · Healthcare · BF · Nov 2026" (conjunto 120257824793320196, mismo público, presupuesto total $165); el conjunto de salud que estaba dentro de la campaña de abogados queda en pausa como "[NO USAR]". Emprendedores sube a $165. **🟢 en el nombre** de las campañas que corren desde el lunes: Awareness, IG Followers, Healthcare y Entrepreneurs (estas dos se activan solo cuando su landing esté publicada). Landings cortas: cuenta regresiva hasta el 1 dic 11:59 pm ET (igual a los creativos). Script: scripts/split_health_campaign.py. | Separar mercados para leer cada uno por su cuenta y dejar law quieto. |
| 2026-11-15 | Claude (orden del dueño) | **Resto del presupuesto de noviembre a salud y emprendedores:** presupuesto total de 🟢 Healthcare y 🟢 Entrepreneurs en **$171 cada uno** (16–30 nov). Cuenta: $1,000 − $528.73 gastado − awareness $52.50 − IG Followers $45 − retargeting $30 = $343.77. Si no hay retargeting, sus $30 se suman a estos dos. | Abogados en pausa; el foco pasa a salud y emprendedores. |
| 2026-11-15 | Equipo Orchid (GHL y Meta, vía Claude en Chrome) | Publicadas las landings **practices-free-month**, **business-free-month** (evento Lead, páginas de gracias con calendario) y **brief** (funnel aparte, evento Subscribe, correo de bienvenida "Newsletter · Bienvenida"). Campos nuevos Practice type / Business type / Newsletter business type; etiquetas por workflow. Creado el público **VIDEO - Engaged Awareness Nov26 - 60D** (120257825633920196, espectadores comprometidos: Meta ya no ofrece "50%"). Pendiente: el workflow "01 - Lead nuevo" no incluía los formularios BF (prompt en build/prompts/chrome_prueba_bf_16nov.md) y prueba de medición. | Lanzamiento BF del 16 nov. |
| 2026-11-16 | Claude (orden del dueño, lanzamiento 2 am) | **Medición verificada antes de prender:** pruebas TEST 47 (salud), 48 (emprendedores) y 49 (newsletter) llegaron a GHL con etiqueta y utm_content; el píxel registró Lead ×2, CompleteRegistration ×2 (servidor, API de Conversiones) y Subscribe ×1. **Activadas:** 🟢 Healthcare BF (anuncio 120257827374510196), 🟢 Entrepreneurs BF (anuncio 120257827375630196), 🟢 Retargeting video BF (campaña nueva, público VIDEO - Engaged Awareness Nov26 - 60D, $30 total, utm_campaign=bf_retargeting_nov26), 🟢 IG Followers ($3/día, 2 videos nuevos; el POV queda apagado). **Awareness:** AW · Legal en pausa; Meta no acepta $0.70/día, así que los otros 5 quedan en $1.00/día y salud y emprendedores bajan a $159.75 de presupuesto total cada una para que noviembre cierre en ~$998. Abogados sigue en pausa. Script: scripts/launch_bf_nov16.py. | Lanzamiento Black Friday. |
| 2026-11-17 | Claude (revisión pedida por el dueño) | **Primer lead de salud resultó falso** (10:13 am, anuncio BF · Healthcare): clic real desde Facebook en computador, pero email con dominio inexistente (@proton.com), nombre duplicado, primeras opciones en todo, formulario enviado en ~44 s, cita para el mismo día. Meta recibió Lead y CompleteRegistration de ese contacto. Reportes: ghl.py excluye etiquetas spam / lead-falso. Propuesto (build/prompts/chrome_calidad_leads.md): CAPI de lead calificado disparado por etapa del pipeline tras la llamada, validación de email y campo obligatorio con nombre del negocio. Campañas en Meta sin cambios. | Proteger la señal de optimización de Meta y el tiempo de ventas. |
| 2026-11-18 | Claude (orden del dueño) | **Prueba A/B de landings en GHL (no en Meta):** salud y emprendedores tendrán en la misma URL la versión corta (A, formulario arriba) y la larga (B, estilo abogados: método de selección, tabla, testimonios, garantía), 50/50. B con cuenta regresiva fija al 1 dic y, en salud, HIPAA + apoyo de RR. HH. B marca la URL con lp_variant=long para que GHL registre la variante; ghl.py la lee. Anuncios en Meta sin cambios (no se reinicia el aprendizaje). Prompt: build/prompts/chrome_ab_landings.md. | Saber qué landing convierte mejor sin partir el poco presupuesto en Meta. |

## 2026-11-18 · Landings largas (diseño del equipo) para A/B
- build/landings/long_designs/{healthcare,entrepreneurs}: fecha límite cambiada de Nov 27 a Dec 1, 2026 11:59 PM ET (contador, barra, términos, FAQ). Claims HIPAA sin cambios (confirmados por el cliente).
- Script marcador lp_variant=long agregado al bloque 1. Versión liviana block1_widget_light.html + images/ como respaldo si GHL rechaza el tamaño.
- build/prompts/chrome_ab_landings.md reescrito para usar estos diseños.

## 2026-11-19 · Leads BF pasan a optimizar por visitas a la landing (aprobado por Manuel: "Hazlo")
- Motivo: CPM de $161–229 optimizando por Lead sin historial (9 Lead en 30 días); CTR bueno (2.2–2.7%).
- Nuevos conjuntos (ACTIVOS, $9/día c/u, fin Nov 30 23:59 ET, ubicaciones Advantage+, sin horario):
  - Healthcare: adset 120257891824390196 · ad 120257891832480196 · creative 1130627023197364
  - Entrepreneurs: adset 120257891833940196 · ad 120257891834940196 · creative 1693504285739531
- Creativo: 4x5 en feeds, 9x16 en stories/reels; primera variante de copy; mismo UTM.
- Pausados: 120257824793320196 (HC 6am-10pm) y 120257823105150196 (ENT 6am-10pm).
- Script: scripts/lpv_switch_nov19.py. Estado: build/nov2026.json → build.lpv19.

## 2026-11-19 · Audiencia fija y presupuesto (aprobado por Manuel)
- Presupuesto mensual sube de $1,000 a $1,300.
- Conjuntos LPV: Advantage+ audience OFF, edad 30–65, EE. UU., excluye WEB - Leads 180D.
  - Healthcare: industria "Healthcare and Medical Services" Y (Small business owners O Business page admins O cargos de consultorio) → ~300–350 mil.
  - Entrepreneurs: Small business owners O Business page admins → ~10–12 millones.
- Presupuesto diario: $9 → $20 por conjunto hasta Nov 30. Script: scripts/upd_audience_nov19.py.

## 2026-11-19 · Landing corto al 100%
- Manuel pide que los anuncios lleven solo al landing corto (el largo no es claro). Prueba A/B en GHL activa (verificado: practices-free-month y business-free-month sirven la larga ~50%). Prompt: build/prompts/chrome_quitar_landing_largo.md. Los anuncios no cambian (ya apuntan a esas URLs).
- Actualización: Manuel decide mantener la prueba A/B 50/50 en GHL. El prompt chrome_quitar_landing_largo.md NO se usa.

## 2026-11-19 · Limpieza de audiencias ampliadas por Manuel (aprobado)
- Healthcare LPV: quitado Small business owners / Small and medium enterprises del grupo de salud → ~263–310 mil.
- Entrepreneurs LPV: quitados intereses Insurance, Business, Small business, Entrepreneurship → ~34–40 millones.
- Script: scripts/fix_audience_nov19b.py.
- Nuevos creativos de Debi 'Same work. 60% less.' (4x5, 9x16, 1x1) guardados en build/creatives/same_work/ — pendiente decidir uso.

## 2026-11-19 · CTA "Book now", copy para Andromeda y anuncio "Same work. 60% less." (aprobado)
- CTA "Book now" (API BOOK_TRAVEL; BOOK_NOW lo rechaza Meta en anuncios de leads con asset feed) en los 2 BF LPV, 2 SameWork y RT.
- Copy nuevo en build/copy_nov19.json: audiencia nombrada en las primeras palabras, un ángulo por anuncio, oferta + fecha (Dec 1).
- Anuncios SameWork nuevos: HC 120257894647570196, ENT 120257894651480196 (4x5 feeds, 9x16 stories/reels).
- BF LPV y RT: creativo cambiado (mismo nombre de anuncio → mismo utm_content).
- Sin cambio: awareness (LEARN_MORE) y seguidores IG (VIEW_INSTAGRAM_PROFILE).
- Script: scripts/content_nov19c.py.

## 2026-11-19 · Awareness con "Book now" (aprobado)
- 5 anuncios V1 · POVEmail: CTA LEARN_MORE → Book now (BOOK_TRAVEL). Descripción cambiada (decía "law firms and real estate teams" en todas las verticales) → "Vetted, bilingual professionals from Colombia, working your U.S. hours."
- Mismos videos, copy, UTM y nombres. Script: scripts/awareness_booknow_nov19.py.
- Video nuevo de Drive (1-WD2ZAWx3CO7gqfEL2mJUmWUEWOJ2m-3): sin acceso desde la cuenta conectada; pendiente.

## 2026-11-19 · Video de Andrea y Josué ("video web 2")
- Awareness: anuncio nuevo "V2 · Founders · {vertical} · Nov19" en los 5 conjuntos (16:9 feeds, 9:16 con bandas violeta en stories/reels), CTA Book now. Videos Meta 1664172378481741 (16:9) y 1495797685701551 (9:16). Script: scripts/awareness_video_nov19.py.
- Landings largos: el espacio de video del hero tenía un ID de YouTube de relleno (video musical de My Chemical Romance). Diseños actualizados para reproducir el MP4; parche para GHL en build/landings/long_designs/video_patch.html; prompt build/prompts/chrome_video_landings_largos.md.
- Ojo: el video dice "save 40–50%"; el anuncio Same work y el landing largo dicen "60% less".
- 2026-11-19: Chrome subió el video a GHL (https://files.leadconnectorhq.com/file/6aff3dfcff777b8c6ebdbe51/video-web-2-web720.mp4) y aplicó el parche en ambas variantes largas. Source del repo actualizado con esa URL y '90 seconds' → '1 minute' (pendiente en GHL: build/prompts/chrome_video_90s.md).
- 2026-11-19: Manuel decide mantener ambos mensajes de ahorro (40–50% en el video de fundadores, 60% en Same work y landing largo): mensajes distintos según el mercado.
- 2026-11-19: Chrome confirmó '1 minute' en GHL (ambas variantes largas). Nota para prompts: el editor de Custom Code de GHL no tiene búsqueda (Ctrl+F escribe 'f'); indicar número de línea o texto vecino.
- 2026-11-19: Autoplay silenciado del video (hecho por Chrome en GHL) copiado de la página en vivo a build/landings/long_designs/video_autoplay_patch.html e integrado al final del bloque 1 de los 4 archivos (probado: arranca muted al 50% visible). El source ya no depende de parches de GHL. Nota: la variante A de emprendedores tiene slug /practices-free-month-page-678510.
- 2026-11-20: Foto nueva de Andrea (recortada 4:5 desde foto con Josué) en el source de las landings largas; parche GHL andrea_photo_patch.html; prompt build/prompts/chrome_foto_andrea.md.
- 2026-11-20: Cambio: foto de Josué y Andrea juntos (josue_andrea_4x5.jpg), etiqueta 'Josué & Andrea, Co-Founders'.

## 2026-11-19 · Retargeting a alcance (aprobado)
- Nuevo conjunto 120257905094360196 "RT · Video engaged 60D · Reach · Nov19": optimización REACH, $11.50 total (mínimo de Meta) hasta Nov 30, sin horario, FB+IG feeds, solo la audiencia de video (6.7–7.8 mil; sin expansión de audiencia). Anuncio 120257905094730196 (mismo nombre/UTM, Book now).
- Pausado el anterior 120257827382480196 (le quedaban $10.68). Meta no permite tope de frecuencia en campañas de Leads.
- Script: scripts/rt_reach_nov19.py.
- 2026-11-20: scripts/followers.py (historial diario de seguidores IG/FB con META_INSIGHTS_TOKEN, solo lectura); se llama desde track_new_ads.py si la variable existe.

## 2026-11-20 · Ubicaciones y edad en conjuntos LPV (aprobado)
- Motivo: 48 visitas, 0 leads; ~70% del gasto en Reels/Reels overlay y ~35–40% en 65+.
- Ubicaciones: FB feed, FB stories, FB Reels, IG feed, IG stories, IG Reels. Fuera: Reels overlay, Marketplace, búsqueda, Audience Network.
- Edad máxima 64 (mínima sigue en 35). Audiencia, anuncios y presupuesto sin cambios. Script: scripts/placements_nov20.py.
- Plan: si en 2 días no hay leads, revisar landing y formulario.

## 2026-11-22 · Revisión de 2 días
- 176 visitas a la landing desde el 19, 0 envíos (GHL forms/submissions: el último real fue el falso del 17). Landings cargan (~7–8 s en emulación de celular), píxel PageView y Turnstile OK, sin errores JS.
- Formulario: corta a 1.5–1.8 pantallas en celular; larga a 27–37 pantallas (los botones llevan ahí).
- Prompt de prueba de punta a punta: build/prompts/chrome_prueba_formularios_test50.md (TEST 50 y 51).

## 2026-11-23 · Prueba E2E del formulario (Claude de Chrome) y limpieza
- Formulario OK de punta a punta en ambas landings (TEST 50 salud/larga, TEST 51 emprendedores/corta). 0 envíos reales desde el 17 → problema de tráfico/oferta, no técnico.
- Hallazgo: el Lead del píxel se pierde por la redirección a gracias (explica ~9 Lead en 30 días). Arreglo: Lead en páginas de gracias.
- Hallazgo: "Meta CAPI · Lead calificado" corre con cualquier envío (también pruebas).
- TEST 50/51: etiquetas test + lead-falso, sacados del workflow "01 - Lead nuevo", oportunidades en abandoned (vía API).
- Prompt de arreglos: build/prompts/chrome_arreglos_formulario.md (Lead en gracias, quitar Lead del formulario, parche de la larga form_ux_patch.html, placeholder de nombre).
- 2026-11-23: Chrome aplicó Lead en gracias (1 PageView + 1 Lead verificados), Lead del formulario en None, placeholder 'full name', parche v1 (la barra no se ocultaba). Parche v2 basado en scroll probado (se oculta del primer menú al botón; texto del botón violeta). Prompt: build/prompts/chrome_parche_mbar_v2.md.
- 2026-11-25: HIPAA al frente en salud (reunión 24 nov): título de la corta actualizado en short/healthcare/block1.html; parche hero_hipaa_patch.html para la larga (probado en vivo). Prompt: build/prompts/chrome_hipaa_al_frente.md.
- 2026-11-25: Chrome publicó HIPAA al frente en salud (corta: título; larga: hero_hipaa_patch + nuevo hstrip_mobile_patch). Ambos parches y form_ux_patch v2 integrados al final del bloque 1 en el source de la larga de salud. Nota: considerar <meta name="color-scheme" content="only light"> por modo oscuro forzado en Android.
- 2026-11-26: Página de agendar para el newsletter (diseño del equipo) adaptada: calendario de GHL en lugar del formulario, prefill desde el enlace de Mailchimp, datos personales borrados de la URL antes de cargar el píxel. build/landings/newsletter_book/book_a_call.html; prompt build/prompts/chrome_pagina_agendar_newsletter.md.

## 2026-11-26 · Página de agendar del newsletter publicada (Claude de Chrome)
- https://go.orchidpros.com/book-a-call · funnel "Orchid · Agendar" (sin píxel en Tracking Code). Calendario "Orchid - Discovery Call" (739uffEjsGH7PH0Zaovn) con formulario nuevo "Orchid · Booking (Discovery Call)": Full Name (query key first_name), Phone, Email.
- Copia sin píxel creada: "Orchid - Discovery Call (Newsletter)" jgKkDzsDyVnOGqkIMxaT (no conectada).
- Hallazgo: el calendario original tiene el píxel de Meta y el iframe manda la URL con nombre/email/teléfono a Meta (también en gracias de Black Friday).
- Prueba TEST 52: cita del 8 dic cancelada y contacto etiquetado test + lead-falso (vía API).
- Enlace Mailchimp: https://go.orchidpros.com/book-a-call?utm_source=newsletter&utm_medium=email&utm_campaign=nl-black-friday-2026-11-27&first_name=*|URL:FNAME|*&email=*|URL:EMAIL|*&phone=*|URL:PHONE|*
- 2026-11-26: Opción B elegida: la página del newsletter usará el calendario copia sin píxel (jgKkDzsDyVnOGqkIMxaT). Source actualizado; pendiente que Manuel agregue ese calendario al workflow '02 - Cita agendada' y luego Chrome pega el código (build/prompts/chrome_calendario_newsletter_swap.md). El calendario original sigue con píxel (riesgo de PII en gracias de BF).
- 2026-11-26: Decisión de Manuel: quitado el Meta pixel ID (2271987886986577) del calendario original 'Orchid - Discovery Call' (739uffEjsGH7PH0Zaovn) vía API. Verificado: el widget ya no carga connect.facebook.net (0 peticiones). El Lead de los ads sigue saliendo desde las páginas de gracias.
- 2026-11-26: Rediseño de correos automáticos: plantilla base con estilo Orchid (build/emails/cita_confirmada.html + preview). Prompt de inventario: build/prompts/chrome_inventario_emails.md.
- 2026-11-26: Rediseño de 10 correos automáticos (brief de Claude de Chrome): build/emails/orchid/ generado con scripts/build_emails.py, guía ghl-cheatsheet.md, prompt build/prompts/chrome_pegar_emails.md.
- 2026-11-26: Rediseño de 10 correos automáticos (brief de Claude de Chrome): build/emails/orchid/ generado con scripts/build_emails.py, guía ghl-cheatsheet.md, prompt build/prompts/chrome_pegar_emails.md.
- 2026-11-26: Decisiones: dirección legal siempre P.O. Box 463, Rutherford, NJ 07070; se mantiene el doble correo al descartar (04 + 08); la URL de empleo se toma de orchidpros.com.
- 2026-11-26: Correos v2 (tras publicar en GHL): etiqueta del encabezado y botones con bgcolor en td (los editores de GHL borran fondos de span), URL de empleo como constante, 08 con variante para el calendario Newsletter, cheatsheet reescrito con los dos métodos de publicación. ID del calendario Newsletter confirmado por API: jgKkDzsDyVnOGqkIMxaT (I mayúscula).
- 2026-11-26: Correos v2 publicados en GHL por Claude de Chrome (10 correos, ambos calendarios, 5 plantillas, 3 workflows). Pruebas 07 y 02 OK en Gmail. Reporte en build/emails/orchid/_publicado_v2/REPORTE.md; cheatsheet con el paso de reescribir asunto y pre-header.
- 2026-11-26: Correos v3 (aprobado): botones violeta/blanco y etiqueta amarilla con borde (sin relleno) por contraste en modo oscuro de Gmail. Republicado en GHL el 26 nov (confirmado por Manuel).

## 2026-12-02 · Fin de Black Friday
- Las 7 páginas (salud y emprendedores corta/larga, book-a-call, gracias, brief) seguían con la oferta vencida. Parche temporal build/landings/post_bf_patch.html (oculta oferta y cuenta regresiva, "Book a Free Call"), probado en vivo con Playwright. Prompt: build/prompts/chrome_quitar_black_friday.md (incluye SEO y correo 05 sin oferta).
- Token de Meta sin acceso a la cuenta desde el 1 dic (usuario HL_Insights, error #200): no se pudo pausar ni editar anuncios. Los anuncios BF siguen activos; Manuel debe pausarlos a mano.
- Tarea diaria del tablero desactivada el 1 dic, como estaba previsto.

## 2026-12-02 · Lanzamiento leads broad + engagement (aprobado por el dueño: "publica")
- **Leads:** 🟢 Orchid · Leads · Broad IF · Dic 2026 (120258101697370196).
  - Conjunto Broad · US + CA sin Quebec · 30-65 · sin intereses, Advantage+ off, excluye WEB - Leads 180D. $55/día. Termina el 21 dic 00:00 ET; se reactiva el 2 ene a ~$47/día.
  - Ubicaciones: feed, stories y reels de FB/IG. Sin Audience Network ni superpuestos.
  - Formulario de mayor intención 1368968231894154: hire/job, tipo de negocio, timing, nombre, email, teléfono. La pantalla final va a book-a-call con UTM.
  - 5 anuncios por vertical (Entrepreneurs, Realtors, Healthcare, Finance, Accounting), cada uno con los 3 morados en 4:5 y 9:16, botón Sign up.
- **Engagement:** 🟢 Orchid · Engagement · Holiday · Dic 2026 (120258101700770196). $6/día con gift_time, reloj_arena y new_year_resolution (creativos corregidos con Higgsfield).
- Las campañas Nov (awareness, IG, retargeting) las pausó otra persona hoy a las 9:43 ET; no se tocaron.
- Lead de prueba TEST 58 creado en Meta. No se pudo verificar que llegue a GHL (al token le falta leads_retrieval): el prompt build/prompts/chrome_formulario_dic2026_ghl.md mapea el formulario y prueba.
- Script: scripts/launch_leads_dic2026.py · IDs: build/leads-dic2026.json.
- **Corrección (mismo día):** los 5 anuncios de leads salieron SIN imagen. Meta descarta `asset_feed_spec` con optimización DEGREES_OF_FREEDOM cuando el CTA es un formulario. Se pausó el conjunto ($0 gastado) y se rehizo como 15 anuncios (5 verticales × 3 creativos), cada uno con personalización por ubicación: 4:5 en el feed, 9:16 en stories y reels, y CTA SIGN_UP al formulario dentro de `asset_feed_spec.call_to_actions`. Se verificó con las vistas previas de Meta (build/creatives/dec2026/preview_meta_leads.png) y se reactivó. El botón se ve como "I'm interested".
- **Reducción a 5 anuncios (pedido del dueño):** uno por vertical. Entrepreneurs→get_help, Realtors→40k_less, Healthcare→40k_less, Finance→save_40k, Accounting→save_40k. Los otros 10 quedan pausados, sin borrar. Motivo: a $55/día, 15 anuncios dispersan el aprendizaje (Meta recomienda 3–6 por conjunto).
- **GHL (Chrome, 2 dic):** formulario Dic 2026 mapeado (campos FB business type y Start timing). Workflow "01 - Lead nuevo" con rama Dic 2026: tags, job-seeker → fin, SMS + email + tarea "Llamar hoy" y tags por vertical. Prueba OK. Las páginas book-a-call y thanks quedaron limpias en BORRADOR; se publican con build/prompts/chrome_publicar_y_calidad_dic2026.md. GA4 bloqueado: ninguna cuenta tiene acceso a G-YN9ZXD0YBK.
- **GHL (Chrome, sesión 2):**
  - book-a-call y thanks publicadas sin Black Friday; el evento Schedule ahora usa content_name "Discovery call"; las UTM pasan al calendario.
  - Pipeline VENTAS - ORCHID con la etapa nueva "Calificado (llamada)", después de Asistida.
  - El workflow "Meta CAPI · Lead calificado" ahora se dispara solo con esa etapa y sigue enviando CompleteRegistration (Funnel Event).
  - GHL tiene "Lead Event" con Stage Name y Lead ID (equivale a la integración CRM de Conversion Leads). Prompt siguiente: build/prompts/chrome_capi_lead_events_dic2026.md.
  - Nota: la verificación disparó 1 Schedule falso en el píxel (visita a thanks).

## 2026-12-03 · Leads v1 pausado
- Conjunto Broad pausado (aprobado por el dueño). En ~18 h: $36.24, 573 impresiones, 5 leads en GHL, los 5 "I'm looking for a job.". Plan v2 para aprobar: build/plan_leads_v2_dic2026.md (formulario anti buscadores de empleo, copy "not a job post", segmentación por dueños y cargos con alcance de 11–13 M).
- **Leads v2 activo (aprobado por el dueño):**
  - Conjunto 120258106837030196 "v2 · Dueños + cargos", $55/día hasta el 21 dic, en la misma campaña.
  - Segmentación: comportamientos Small business owners y Business page admins, o 13 cargos (Owner, CEO, Founder, Practice Manager, Realtor, Broker, CPA, Financial adviser, Dentist…). Alcance de 11–13 M.
  - Formulario v2 1821060702339467: intro "This is not a job application", P1 con las mismas opciones de GHL, P4 obligatoria "Business name or website".
  - 5 anuncios con copy "(not a job post)" y cierre "This ad is for employers".
  - El conjunto v1 sigue pausado. Vista previa: build/creatives/dec2026/preview_meta_leads_v2.png.
- **CAPI de etapas CRM (3 dic):** workflow GHL "Meta CAPI · Etapas CRM (Lead Event)" (b4b6ebef-9801-4b6a-a3a0-90a1698a785c) PUBLICADO.
  - Disparadores: 4 etapas de VENTAS - ORCHID (Llamada Agendada, Asistida, Calificado (llamada), Cliente Ganado), solo leads con la etiqueta fb-instant-form.
  - Envía un Lead Event al dataset 2271987886986577 con Stage Name {{opportunity.stage_name}} y Lead ID {{contact.facebookLeadId}}.
  - El token lo pegó el dueño a mano.
  - La integración "Meta Ads Data Advisor" (LeadConnector) NO se aceptó, para evitar duplicados.
  - Falta verificarlo con el primer lead real. Duda abierta: si el workflow 02, que CREA la oportunidad en Llamada Agendada, dispara "stage changed".

## 2026-12-03 · Prueba Hanukkah (activa)
- Conjunto 120258123342200196 "Hanukkah · Zonas + dueños/cargos · US + CA · Form v2" en la campaña Leads Dic 2026. $15/día, hasta el 13 dic 00:00 ET.
- Segmentación: 53 códigos postales/FSA (build/geo_hanukkah2026.json: Brooklyn, Five Towns, Monsey, Lakewood, Teaneck/Passaic, Boca, Aventura, LA, Chicago, Baltimore, Toronto/Thornhill, Vaughan) + dueños/cargos de la v2, 30-65, excluye leads 180D. Alcance estimado 137-161 mil. Sin segmentación por religión (política de Meta).
- Formulario v2 (filtra a quien busca empleo). UTM utm_campaign=leads_dic26_hanukkah.
- Anuncios: A · 8 tasks (8nights_1), B · Take all eight (8nights_2), C · Carrusel (ambos). 4:5 en feed; 9:16 hechos con Higgsfield (gpt_image_2_6) en stories y reels. Vistas previas revisadas.
- Claim "Verified + NDA" confirmado por Manuel (3 dic).

## 2026-12-03 · Revisión de coherencia creativo/copy
- Interacción: los 3 anuncios tenían títulos heredados ("Black Friday at Orchid | $0 Down…" y "Ethical Outsourcing for Law Firms & Real Estate"). Se crearon creativos nuevos con título propio:
  - new_year_resolution: "Book a free 30-minute call", botón "Book now".
  - reloj_arena y gift_time: "Get a few hours back every week".
  - Mismo ad id; los likes previos quedan en las publicaciones viejas.
- Facebook volvió a leer book-a-call; su título ahora es "Book a Free Call | Orchid".
- Pendiente para la revisión del 4 dic: añadir "✓ About 60% less than a U.S. hire" a los 4 anuncios de la v2 con imágenes de $40k. Claim "Verified U.S. experience" (40k_less) confirmado por Manuel (3 dic).

## 2026-12-03 · v2: copy alineado con las imágenes de $40k (hecho hoy, no mañana)
- Healthcare y Realtors (40k_less): se añadieron "✓ Verified U.S. experience" y "✓ About 60% less than a U.S. hire".
- Finance y Accounting (save_40k): se añadió "✓ About 60% less than a U.S. hire".
- Creativos nuevos en los mismos ads (ids viejos en old_creative_id). Vistas previas de feed y stories revisadas.

## 2026-12-04 · Formulario v3 con lógica en los 8 anuncios
- Formulario v3 2199090954333696: si la persona elige "I'm looking for a job.", el formulario se cierra en un final de no lead → orchidpros.com/work-with-us (Meta no envía sus datos).
- Probado por Manuel en Instagram (video). El camino de empleo salta directo, sin pedir datos. El camino de contratar llega a GHL con los campos y etiquetas correctos (contacto Test 58).
- Los 8 anuncios (5 v2 + 3 Hanukkah) pasaron al v3 por API: mismo copy, mismas imágenes 4:5/9:16, mismas etiquetas de URL. Vistas previas revisadas: build/creatives/preview_form_v3_{1,2}.png.
- Hallazgos de la prueba:
  - Las UTM del botón "Pick a time" las reemplaza Meta por las url_tags del anuncio (utm_campaign = la del anuncio, no leads_dic26_if_v3).
  - Si el lead usa otro email en el calendario, GHL crea un contacto duplicado sin etiquetas.
- Limpieza en GHL hecha y verificada por API: cita del 9 dic cancelada; 2 contactos Test 58 borrados, con su oportunidad y sus tareas.

## 2026-12-05 · Ajuste de presupuesto
- v2: anuncio Healthcare PAUSADO. Gastó $100.73 de los $125.86 del conjunto y solo trajo un lead que busca empleo.
- v2: presupuesto de $55 a $35/día. Hanukkah: de $15 a $35/día, hasta el 12 dic.
- Calificación de Andrea por llamada: Alex (Fathers Families In Transition, Hanukkah B) es BUENO; Dick (negocio "H", v2 Entrepreneurs, form v3) es FALSO.
| 2026-12-10 | Claude (estructura aprobada por Héctor) | **Contadores, estructura final creada (conjunto 120258209063660196 sigue PAUSADO).** 🟣 en el conjunto y en sus anuncios. Nuevos anuncios, todos con formulario v3 (2199090954333696) y utm_campaign=leads_dic26_contadores: Entry · Foto 120258233455600196, Intermedio · Foto 120258233455790196, Avanzado · Foto 120258233456130196, Save $30,000+ 120258233456520196, Carrusel niveles 120258233457010196 (los 5 en revisión de Meta). **Pausados:** "Only accountants" (Save $40,000) 120258209067320196 y "Under $7/hr" 120258213242110196. Presupuesto de Contadores **$25/día**. Vistas previas Feed y Stories en `build/creatives/previews_10dic/`. Copies: `build/creatives/tiers/COPIES.md`. Script: `scripts/launch_contadores_tiers.py`. **Pendiente:** `launch_contadores_sixfigure.py --activate` (Contadores y Six figure activos, v2 a 35–64, pausar v2 Accounting). | Tarifas de bookkeeper confirmadas como todo incluido; "Under $7/hr" tenía la tarifa incorrecta y "Save $40,000" se reemplaza por "Save $30,000+". |
| 2026-12-10 | Claude (OK del dueño tras ver las vistas previas) | **Activación:** conjunto Contadores 120258209063660196 **ACTIVO** ($25/día; los 5 anuncios nuevos aprobados por Meta y activos). Conjunto Six figure **ACTIVO** ($35/día, arranca el 13 dic). Conjunto v2 pasa a edad **35–64**. Anuncio **v2 Accounting 120258106839740196 pausado**. Hanukkah sin cambios ($35/día hasta el 12 dic). Script: `scripts/launch_contadores_sixfigure.py --activate`. | Estructura final aprobada: Contadores tiene su propio conjunto, así que v2 Accounting sobra; v2 alineado a 35–64 como los demás conjuntos. |
| 2026-12-10 | Claude (OK de Héctor) | **UTM estándar:** `utm_source=facebook&utm_medium=paid_social` en todo anuncio nuevo (`scripts/launch_leads_dic2026.py` corregido). Los anuncios v2 activos siguen con meta / paid y **no se tocan**; en el reporte, `meta/paid` cuenta como `facebook/paid_social`. | En Meta los url_tags están en el creativo: cambiarlos obliga a crear un creativo nuevo, lo que reinicia el aprendizaje y borra likes y comentarios. Los leads del formulario instantáneo llegan a GHL sin pasar por la UTM, así que solo afecta el clic de "Pick a time". |
| 2026-12-13 | Héctor | **Sin cambios por decisión de Héctor** ("deja así"): v2, Contadores y Six figure siguen como están hasta la pausa del 21 dic; Hanukkah termina el 13 dic. No usar Advantage+. | Desde el 9 dic: ~$275 gastados, 2 leads (no contestaron) y ningún lead nuevo. v2 y Hanukkah casi no entregan (CPM de $150–200); Contadores lleva ~$82 sin leads. |
| 2026-12-14 | Claude (pedido de Héctor) | **Contadores 120258209063660196: segmentación cambiada a solo el interés "Accounting"** (antes: interés "Tax preparation" OR 9 cargos de contador). Sigue en EE. UU. + Canadá sin QC, 35–64, sin Advantage+, $25/día, mismos 5 anuncios. Audiencia estimada de 16–18.8 M. Respaldo: `build/contadores_targeting_antes_14dic.json`. Antes, la cuenta estuvo bloqueada por un pago pendiente (~$325), que Héctor pagó el 14 dic. | Más del 99% de la audiencia anterior venía de "Tax preparation" (consumidores); los cargos sumaban solo 17–20 mil. Meta eliminó los intereses profesionales (AICPA, Accounting Today, NAEA). |

## 2026-12-17 · Contadores solo EE. UU.
- Conjunto 🟣 Contadores (120258209063660196): países US+CA (sin QC) → solo US. Motivo: 61% del gasto 14–17 dic se fue a Canadá ($40.81 de $66.86), 24 clics y 0 leads.
- Interés "Accounting", edad 35–64, presupuesto $25/día y exclusiones sin cambios. Aprobado por Manuel.
- Respaldo de la segmentación anterior: build/contadores_targeting_antes_17dic.json

## 2026-12-22 · Interacción en pausa hasta el 2 ene (aprobado por el dueño: "Pausar interacción")
- Campaña 🟢 Orchid · Engagement · Holiday · Dic 2026 (120258101700770196): ACTIVE → PAUSED.
- Motivo: el equipo está en pausa del 21 dic al 1 ene y la campaña de leads ya se apagó. Gastaba ~$6.5/día en reacciones (CTR 0.49%) sin aportar leads.
- Para reactivar el 2 ene: poner status ACTIVE en la misma campaña (o decidir si se reemplaza en el plan 2027).

## 2026-12-30 · Enero 2027 configurado (aprobado por Manuel: "si")
Todo solo EE. UU., sin Advantage+, presupuesto por conjunto. Script: `scripts/launch_ene2027.py`.
- **🟢 Awareness · Siempre activa · 2027** (120258525005550196): conjunto AW 25-65 $7/día desde el 1 ene 00:00 ET. 5 posts de IG: Small firm, Delegate darling, Every place is an office, Quick intro, Monday 9am.
- **🟢 Interacción · Siempre activa · 2027** (120258525007480196): conjunto INT 30-65 $5/día desde el 1 ene. Robot representative, Flexible schedule, Great hire, Less overwhelm (IG) y New Year resolution. Omitidos: "Documentary overseas" y "Trust small things" (Meta no deja promocionar reels con música con derechos).
- **🟢 Retargeting · Siempre activa · 2027** (120258525011430196): conjunto RT $7/día desde el 1 ene. Video 60D + FB 365D + IG 365D + Web 180D, excluye WEB - Leads 180D. Anuncios con los creativos de diciembre (Six figure Foto, get_help, Finance save_40k).
- **🟢 Leads · Ene 2027** (120258525011840196), desde el 4 ene:
  - Entrepreneurs (120258525011880196) $20/día, 35-64: público v2 "Dueños + cargos" + Attorney, Attorney at Law, Lawyer, Chiropractor/Owner, General contractor, Independent Insurance Agent. 5 anuncios: get_help, Realtors 40k_less, Finance save_40k, Six figure Foto y Texto.
  - 🟣 Contadores (120258525012960196) $12/día, interés Accounting, hasta el 15 abr. 5 anuncios: Entry, Intermedio, Avanzado, Save $30,000+, Carrusel.
- Los anuncios de leads y retargeting reutilizan el creativo de diciembre (mismo post, likes y formulario).
- Sin cambios: Interacción Holiday (pausada) y Leads Broad IF Dic 2026 (terminó el 21 dic).

## 2026-12-30 · Creativos New Year (aprobado por Manuel)
- 3 creativos nuevos (Higgsfield, editados a partir de los de mejor desempeño en diciembre), en feed 4:5 y 9:16: `build/creatives/newyear2027/`.
- Entrepreneurs: NY27 "New year, smarter hire" (Save $40,000), "Resolution #1: finally get help" y "Your 2027 resolution: a better hire" ($40,000 less, con texto general para dueños). Pausados los navideños: Finance save_40k, get_help y Realtors 40k_less.
- Retargeting: NY27 Save $40,000 y Finally get help; pausados sus navideños.
- Interacción: pausado "Less overwhelm" (gorro de Santa).
- Mismo formulario (2199090954333696) y textos de diciembre; en get_help se quitó "Canadian time zones". Script: `scripts/launch_newyear_ene2027.py`.

## 2026-12-30 · Revisión de coherencia creativo/copy (pedido de Manuel)
- Revisados todos los anuncios activos de enero (Entrepreneurs, Retargeting, Contadores; awareness e interacción usan el texto del propio post).
- Corregido "$40,000 less" NY27: título → "A hire that costs $40,000 less" (igual a la imagen); descripción de realtors → "Free 30-min call · No commitment". Nuevo ad 120258526242760196, pausado 120258525346720196.
- Corregido "New year, smarter hire" NY27: el texto era para asesores financieros; ahora repite la tabla de la imagen (costo, tiempo, reemplazo, idioma). ENT 120258526244660196 y RT 120258526245470196; pausados 120258525344450196 y 120258525344890196.
- Sin cambios: get_help NY27, Six figure (Foto/Texto) y los 5 de Contadores (tarifas, BLS y "Only for accountants & tax preparers" coinciden con la imagen). Script: `scripts/fix_newyear_copy.py`.

## 2027-01-01 · Ajuste de presupuesto (aprobado por Manuel: "Si porfa")
- Retargeting (120258525011480196): $7 → $3/día. En las primeras ~10 h gastó $5.94 en 71 personas (CPM $73), un público caliente muy pequeño.
- Awareness (120258525005730196): $7 → $11/día. CPM $0.89; hace crecer el público de retargeting.
- Total diario sin cambio ($19 en siempre activas).
