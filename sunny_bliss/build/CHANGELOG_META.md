# Bitácora de cambios · Meta Ads Sunny Bliss

Registro de todo lo que se cambia en la cuenta de Sunny Bliss (ID pendiente de confirmar), en orden cronológico, con el motivo de cada cambio.
Los informes semanales leen este archivo para explicar qué se hizo cada semana.
**Regla:** cada vez que se cambia algo en Meta, en el formulario o en el seguimiento, se agrega una línea aquí el mismo día.
Las horas están en la zona horaria de la cuenta.

| Fecha | Quién | Qué cambió | Por qué |
|---|---|---|---|
| 2026-10-30 | Claude | Se crea la carpeta `sunny_bliss/` con los scripts de lectura reutilizados de Orchid (IDs en `scripts/config.py`). No se tocó la cuenta. | Onboarding. |
| 2026-10-30 | Claude | Auditoría de 30 días (30 sep – 29 oct), solo lectura. IDs confirmados: cuenta act_406803358900425, página 115885981512163, Instagram 17841463167723871, píxel de landing 1576525677606884. Dashboard, Excel técnico y capturas de anuncios. No se cambió nada en Meta. | Onboarding. |
| 2026-10-30 11:40 | Claude (orden del dueño) | **Todas las campañas activas pausadas** a nivel campaña: "HVAC Landing – 2026-10-08 – EN + ES – CBO" ($60/día, ya sin conjuntos activos), "SB – Plumbing Leads – Instant Form – Sep 24" ($30/día) y "Sunny Bliss – Tech Hiring – HVAC & Plumbing – Aug 2026" ($40/día). La cuenta queda sin gasto. Respaldo: `build/backup-2026-10-30-before-pause-all.json`. Script: `scripts/pause_all.py`. | Preparar la nueva campaña hiperlocal (18 ZIP en Coral Gables, Miami Beach, Miami Shores, Pinecrest, South Miami, Cutler Bay, Key Biscayne y Palmetto Bay). |
| 2026-11-06 | Claude (orden del usuario: "empecemos") | **Creadas en PAUSA, sin gasto:** "SB · Awareness · Top-rated · Nov 2026" (alcance, $12/día, 21 ZIP, 30-65, anuncios A1 Vecinos y A2 Reseñas en video, con creativos nuevos hechos desde los posts originales, sin el botón de formulario) y "SB · Leads · Nov 2026" (ABO: Prospecting $40/día con L1 Tank Flush $149, L2 0% 60 meses ES y EN, L3 AC de 25 años, L5 Instalación $5,800 ES; Retargeting $8/día con visitantes web 180d y seguidores FB/IG 365d, 2 anuncios de financiamiento). Excluye a quienes enviaron formulario en 90d. Total $60/día (ritmo de $1,800/mes). IDs en `build/ids.json`. Script: `scripts/launch_nov2026.py`. Las campañas de hiring no se tocaron. | Plan de dos semanas para juntar datos (`build/concepts_nov2026.md`). Se activan solo con la orden del usuario y cuando el formulario llegue a GHL. |
| 2026-11-06 | Claude (orden del usuario) | **Lanzamiento v2 creado en PAUSA, sin gasto.** "SB · Leads · Nov 2026 v2": un conjunto amplio en los 21 ZIP, 25+, Advantage+ audience, $53/día, con 8 anuncios (mantenimiento $129, plan Silver 50%, A/C desde $5,800 con 0% por 60 meses y Tank Flush $149, cada uno en EN y ES), cada uno con su propio formulario Higher Intent (8 formularios nuevos). "SB · Awareness · Reviews · Nov 2026 v2": alcance, $13/día, 4 anuncios (4.9 estrellas y 1,000+ reseñas, EN y ES). Total $66/día (≈ $2,000/mes). Se **archivaron** "SB · Awareness · Top-rated · Nov 2026" y "SB · Leads · Nov 2026", que nunca corrieron. IDs en `build/ids.json` (launch_v2). Script: `scripts/launch_v2.py`. Plan y aumento semanal: `build/plan_v2_andromeda.md`. Hiring no se tocó. | Orden del usuario: 80% leads con 4 anuncios de prueba EN+ES, 20% awareness con creativos nuevos, $2,000/mes subiendo $50 por semana hasta $3,000. |
| 2026-11-06 | Claude | Diagnóstico: la página no tiene ninguna app suscrita a los leads (`subscribed_apps` vacío). Esta es la causa de que los leads del formulario no lleguen a GHL. No se cambió nada. | Conexión del formulario con GHL. |
| 2026-11-07 | Claude (orden del usuario: "hazlo tú") | **Seguimiento UTM en el lanzamiento v2, todo sigue en PAUSA.** Leads: 8 formularios nuevos iguales a los anteriores más parámetros de seguimiento (utm_source=facebook, utm_medium=paid_social, utm_campaign=sb_leads_nov2026_v2, utm_content=oferta_idioma), con creativos nuevos en los mismos 8 anuncios; los 8 formularios anteriores quedaron archivados (nunca recibieron leads). Awareness: creativos nuevos con url_tags (utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}) en los mismos 4 anuncios. IDs en `build/ids.json`. Script: `scripts/utm_v2.py`. | Que GHL y la web sepan qué campaña y anuncio trajo cada lead o visita. |
| 2026-11-07 | Claude (error de Meta que mostró el usuario, #1870194) | En los dos conjuntos v2 (leads y awareness) se quitó el tipo de ubicación "personas que viven en", que Meta eliminó. Ahora usan la opción por defecto, "personas que viven o estuvieron hace poco en el lugar", con los mismos 21 ZIP. `config.zip_geo()` corregido. Todo sigue en PAUSA. | Meta no deja publicar un conjunto con esa opción. |
| 2026-11-07 | Claude | **Corrección:** el diagnóstico del 2026-11-06 ("la página no tiene ninguna app suscrita a los leads") no es válido. La consulta a `subscribed_apps` devolvió un error de permiso y el script lo mostró como lista vacía. La causa de que los leads no lleguen a GHL sigue sin confirmar. | Registro fiel. |
| 2026-11-07 ~19:28 | Usuario, en Ads Manager | Activó "SB · Leads · Nov 2026 v2" (conjunto activo, $53/día) con 4 anuncios: TU EN, TU ES, FL EN y FL ES. SI y AC quedan en pausa. Activó la campaña "SB · Awareness · Reviews · Nov 2026 v2"; su conjunto sigue en pausa porque Ads Manager validó un borrador anterior a la corrección de ubicación. | Lanzamiento. |
| 2026-11-09 | Usuario (GHL) | Facebook reconectado en GHL y formularios v2 mapeados. Verificado: los 2 leads v2 (7 nov) entraron a GHL el 9 nov a las 13:09 (hora de Miami) con source Facebook, respuestas del formulario (Meta Need, Meta Homeowner, Meta Timing) y UTM (utm_source, utm_medium, utm_campaign, utm_content). Pendiente: el workflow no está poniendo etiquetas ni el campo Ad Name, y los 19 leads de octubre (formularios viejos) siguen fuera de GHL. No se cambió nada en Meta. | Conexión del formulario con GHL. |
| 2026-11-09 | Claude (orden del usuario: "sí, de una") | **Formularios cortos y 8 anuncios activos.** Con los formularios Higher Intent (7 preguntas y pantalla de revisión) solo 2 de 56 clics enviaron el formulario. Se crearon 8 formularios normales de 5 campos (qué necesita, si es dueño, ZIP, nombre, teléfono) con los mismos UTM y la misma pantalla de gracias, y se pusieron en los mismos 8 anuncios con creativos nuevos. Se archivaron los formularios de 7 campos. Se **activaron** los anuncios Plan Silver (EN y ES) y A/C desde $5,800 (EN y ES). Los 8 anuncios vuelven a revisión de Meta. Presupuesto sin cambios ($53/día leads). Script: `scripts/forms_v3.py`. | Bajar el costo por lead y dar más variedad de ofertas a Andromeda. |
| 2026-11-11 | Claude (orden del usuario, licencia EC13011359 enviada) | **Lanzamiento eléctrico activo.** 4 anuncios nuevos en el conjunto de leads v2 (mismo presupuesto, $53/día): cargador para auto eléctrico $200 de descuento y cambio de panel $500 de descuento, cada uno en EN y ES, con el ahorro del paquete EV + panel ($750) como gancho secundario y "Lic. EC13011359" en la imagen y en la descripción. Cada anuncio tiene su formulario corto (5 campos) con UTM (ev_en, ev_es, pn_en, pn_es). Creativos con el logo grande en franja superior. Script: `scripts/launch_electrical.py`. Los anuncios pasan por revisión de Meta antes de entregar. | Promo de lanzamiento del servicio eléctrico. |
| 2026-11-11 | Claude (orden del usuario: "más grande el logo") | Los 4 anuncios eléctricos pasan a imágenes con el logo más grande (franja de 170 px, logo de 136 px de alto). Creativos nuevos con el mismo texto, formulario y licencia, en los mismos anuncios; siguen activos y vuelven a revisión de Meta. Script: `scripts/elec_logo_swap.py`. | Reconocimiento de marca en Meta junto a la campaña de awareness. |
| 2026-11-11 | Claude (orden del usuario: "dale, de una") | **Campaña aparte para el lanzamiento eléctrico.** "SB · Electrical Launch · Nov 2026" (leads): presupuesto total de $500 hasta el 25 nov 23:59 (hora de Miami), los mismos 21 ZIP, 25+, Advantage+ audience, con los 4 anuncios eléctricos (mismos creativos con logo grande y mismos formularios). Esos 4 anuncios se **pausaron** en la campaña de servicios, que vuelve a 8 anuncios con sus $53/día. Se hizo el mismo día en que ese conjunto ya se había reiniciado, para no sumar otro reinicio. Script: `scripts/electrical_campaign.py`. | Medir la demanda eléctrica aparte sin quitarle presupuesto a servicios. |
| 2026-11-12 | Usuario (GHL, con Claude en Chrome) | Verificado: los formularios cortos y eléctricos ya están mapeados y el workflow pone las etiquetas. Leads nuevos entraron solos a GHL con source Facebook, etiqueta (meta-fl-es, meta-ev-es), Meta Need y UTM. Dan (Plan Silver) ya está en GHL. El lead de prueba del formulario Silver también entró con su etiqueta. No se cambió nada en Meta. | Conexión del formulario con GHL. |
| 2026-11-12 | Claude (orden del usuario: "créalos y publicamos ya") | **Anuncios de calidad del aire (IAQ), activos.** 2 anuncios nuevos (EN y ES) en el conjunto de servicios, con el mismo presupuesto ($53/día): prueba de aire, luces UV, filtros HEPA o de media, deshumidificadores y limpieza de ductos, más la visita de servicio de $49 de la web. Licencia CAC1823405 y técnicos NATE. Sin promesas de salud. Formatos con el logo grande y los colores oficiales del manual. Formularios cortos con UTM (iaq_en 2432388560901375, iaq_es 1104070482397724). El conjunto de servicios pasa a 10 anuncios y vuelve a revisión, lo que reinicia su aprendizaje (el último cambio fue el 11 nov). Script: `scripts/launch_iaq.py`. | Pedido de Mehdi: anunciar IAQ. |
| 2026-11-13 | Usuario (GHL, con Claude en Chrome) | Formularios IAQ mapeados y sumados al workflow. Verificado con un lead de prueba (IAQ · EN): llegó a GHL con source Facebook, etiqueta meta-iaq-en, teléfono, ZIP, Meta Need, Meta Homeowner, UTM y su oportunidad. No se cambió nada en Meta. | Conexión del formulario con GHL. |
| 2026-11-16 | Claude (orden del usuario: adelantar la tanda de creativos) | **Ubicaciones:** en los conjuntos de servicios y del lanzamiento eléctrico se quitaron Audience Network, los anuncios sobre Reels de Facebook (overlay) y video in-stream ($151 gastados ahí desde el 10 nov, 0 leads; en servicios 53 de 77 clics venían del overlay). Quedan feeds, Stories y Reels de Facebook e Instagram, Marketplace y Search. **Creativos:** los 8 anuncios de servicios (mantenimiento $129, plan Silver, A/C desde $5,800, Tank Flush; EN y ES) pasan al formato oficial del manual (colores KickCharge, franja con logo grande), con "For Miami-Dade homeowners / Para dueños de casa en Miami-Dade" en la imagen y en el texto, y licencia visible (CAC1823405 A/C, CFC1433145 plomería). Mismos anuncios y mismos formularios cortos (GHL ya mapeado). Vuelven a revisión de Meta; reinicia el aprendizaje. Presupuestos sin cambios. Script: `scripts/batch_v3.py`. | CPL de servicios subió a ~$100 y llevaba 4 días sin leads. |
| 2026-11-16 | Claude (pedido del usuario) | Los 2 anuncios de Tank Flush (EN y ES) cambian a una imagen con la foto reencuadrada: la franja muestra las manos trabajando en el calentador y el logo de la camisa, no la cara cortada. Mismo texto y formulario; vuelven a revisión. Script: `scripts/fl_photo_fix.py`. | Corrección visual. |
| 2026-11-16 | Claude (orden del usuario: "sí, dale") | Meta **rechazó** "AC · New AC from $5,800 · 0% for 60 months · EN" por la política de prácticas discriminatorias (crédito): el 0% de interés con aprobación de crédito exige la categoría especial financiera, que no permite segmentar por ZIP ni por edad. Se **quitó el financiamiento** de los 2 anuncios de A/C (EN y ES): imagen nueva ("Cotización gratis · precio fijo"), texto nuevo y **2 formularios nuevos** sin la línea de financiamiento (ac_en 1493888025954886, ac_es 1765234894582754; mismo UTM). El financiamiento se ofrece en la llamada. Vuelven a revisión. Pendiente: mapear esos 2 formularios en GHL. Script: `scripts/ac_no_financing.py`. | Anuncio rechazado. |
| 2026-11-16 | Usuario (GHL, con Claude en Chrome) + Claude (verificación) | Formularios A/C v4 sin financiamiento mapeados y sumados a los triggers "FB · AC · EN/ES" del workflow (publicado). Verificado por API en los contactos de prueba Test 9 a 12: etiqueta meta-ac-en / meta-ac-es, ZIP, Meta Need, Meta Homeowner y UTM guardados. Los 2 anuncios de A/C sin financiamiento quedaron **aprobados y activos** en Meta. Pendiente: borrar en GHL los contactos de prueba (Test 9 a 12, Test GHL IAQ y los vacíos). | Conexión del formulario con GHL. |
| 2026-11-16 | Usuario (GHL y Meta Lead Ads Testing Tool, con Claude en Chrome) | Limpieza: se borraron 9 contactos de prueba en GHL (50 → 41; se pueden restaurar durante 60 días) y los leads de prueba de AC v4 e IAQ en la herramienta de pruebas de Meta. Verificado por API: los 8 leads reales de noviembre siguen en GHL. Quedan 6 contactos sin origen ni teléfono creados del 10 al 13 nov (rc11, kill, tom, architecture, jessica, rehan) para revisar a mano, y el lead de prueba del formulario Silver EN v3 en Meta (no llega a GHL). | Limpieza de datos. |

## 2026-11-16 · Slack alert test
- Test lead sent through the API to the IAQ EN form (2432388560901375) to test the new GHL to Slack alert. It reached GHL with the tag meta-iaq-en. Delete the test contact in GHL and the test lead in Meta afterwards. No changes to campaigns, ad sets or ads.

## 2026-11-19 · Budget ramp, week 1 (approved by the user)
- Services leads ad set (120254888157690640): $53 to $56/day.
- Awareness ad set (120254888158030640): $13 to $14/day.
- Total services $66 to $70/day (80/20). Hiring unchanged. Increase under 20%, so no learning reset.
- Weekly reminder created (Thursdays 8:41 ET) to propose +$4/day up to ~$99/day ($3,000/month).

## 2026-11-20 · v5 forms created (stage 1)
- 12 new forms "SB · {FL,EV,PN,TU,IAQ,SI} · {EN,ES} · Nov 2026 v5 · 239" (scripts/forms_v5.py): no intro screen, 4 fields (homeowner, ZIP, name, phone), call button 305-239-4987, same UTMs. Not attached to any ad yet, so no change to delivery or learning. Next: GHL maps them (Claude in Chrome), then stage 2 swaps the ads.
- v5 images rendered in build/ads/v5 (Call 305-239-4987, Book now).

## 2026-11-20 · v5 forms connected to GHL (done by the user with Claude in Chrome)
No old form or trigger was deleted or changed.
- Field mapping (12 v5 forms): own → Meta Homeowner, zip_code → Postal Code, full_name → Full Name, phone_number → Phone, utm_campaign → Meta UTM Campaign, utm_content → Meta UTM Content. Meta Need not mapped (v5 forms have no "need" question).
- Workflow "Meta Lead Form · Nov 2026 v2" (53192f4a-d3a8-422b-96e4-18de1f9984c1): 12 triggers "FB · {FL,EV,PN,TU,IAQ,SI} · {EN,ES} · v5" added. Saved and published.
- Routing works by trigger name ("Workflow trigger is ..."), not by form name or UTM:
  - "Idioma EN / ES": EN branch lists the EN triggers (6 EN v5 added as OR); ES is the default branch.
  - "Servicio EN" / "Servicio ES": v5 triggers added as OR in the TU, SI, FL, EV and IAQ branches; PN goes to the default (None) branch; AC branches untouched (no AC v5 form).
  - Rule for any new form: add its trigger as OR in "Idioma EN / ES" (EN only) and in "Servicio EN/ES" (except PN, which falls to default).
- Lead flow: opportunity → internal SMS and email to the team → urgent SMS → TEMP Mehdi → language → renter check (Meta Homeowner) → lead SMS → service → tag meta-<offer>-<lang> → email info@ → Slack #lead-follow-up-csr.
- Test (Lead Ads Testing Tool): FL EN v5 and EV ES v5 created the contact, the tag, the New Lead opportunity, the right route and UTMs (sb_leads_nov2026_v2, fl_en / ev_es). Email and Slack show "Executed" in GHL logs. Test contacts deleted.
- Open: phone field and lead SMS not verified (Meta dummy phone is not saved as a number; SMS also blocked until LC Phone + A2P 10DLC). Confirm with the first real v5 lead. The 2 test leads remain in Meta's Testing Tool (1 per form); delete them before testing those forms again.
- Meta page apps: OzziOS (1497784867870945) and Zapier (234230510040096) fail the leadgen webhook (installing admin is no longer a page admin). LeadConnector (390181264778064) works.
- Next (needs the user's OK): stage 2, swap the ads to the v5 forms and images, CTA "Book now", pause the new-AC pair.

## 2026-11-20 · Stage 2: ads moved to v5 (approved by the user)
- 12 ads (same ad IDs) now use the v5 forms and the v5 images (Call 305-239-4987): TU, SI, FL, IAQ (services ad set) and EV, PN (electrical launch), EN + ES. Copy kept; message ends with "Call 305-239-4987 or tap Book now." / "Llama al 305-239-4987 o toca Reserva ya." Script: scripts/forms_v5.py --swap.
- CTA: BOOK_TRAVEL (shown as "Book now"). BOOK_NOW is rejected by Meta with lead forms (error 1856030).
- Paused: new-AC pair (AC EN, AC ES): lowest CTR and no leads.
- FL ES and SI EN were already paused (since 2026-11-16 18:33 ET, not by this project); they stay paused with the v5 creative until the user decides.
- All 12 ads went to review. Learning resets for 3 to 5 days.

## 2026-11-20 · FL ES and SI EN reactivated (approved by the user)
- Ads 120254888161610640 (FL ES) and 120254888159470640 (SI EN) back to ACTIVE with their v5 creative. They had been paused since 2026-11-16 18:33 ET outside this project.

## 2026-11-20 · 8 new concept ads (approved by the user: "Publica así")
- Script: scripts/c6_publish.py. Images: build/ads/c6 (4:5 in feeds, 9:16 in Stories/Reels via placement asset customization). v5 forms (305-239-4987), CTA BOOK_TRAVEL ("Book now"). All ACTIVE, in review.
- Services ad set: IG · FL · Cold shower again? EN (120255131518390640) / ES (120255131520050640); TG · FL · Hosting Thanksgiving? EN (120255131529170640) / ES (120255131532160640); TG · TU · Full house for Thanksgiving? EN (120255131534800640) / ES (120255131539490640).
- Electrical launch ad set: IG · EV · Charge it at home EN (120255131521860640) / ES (120255131524570640).
- The 4 Thanksgiving (TG) ads get paused on Nov 26 at night (reminder scheduled).
- Videos from the page left out: "No hot water" overflows the screen and the AC "I need help era" reel reads as off-message (user feedback).

## 2026-11-22 · Test leads cleanup
- Deleted test lead 1134064429268241 (IAQ EN, "TEST Slack Alert", created by this project via API).
- The other 5 test leads (SI EN v3, AC EN v4, AC ES v4, FL EN v5, EV ES v5) can only be deleted by the user who created them in the Lead Ads Testing Tool (Meta error #110).
- Daily lead check routine (trig_01VdH8F1AwNPVSBqbpdaqL42) deleted on 2026-11-21 (GHL received every real lead for days; Slack alerts cover it now).

## 2026-11-25 · Nearby-ZIP test campaign (approved by Mehdi, relayed by the user)
- New campaign "SB · ZIP Test · Nearby ZIPs · Nov 2026" (scripts/zip_test.py), ad set "ZIP Test · 8 nearby ZIPs · 25+ · EN+ES · $10/day", ends 2026-12-09 23:59.
- ZIPs: 33154 Surfside/Bal Harbour, 33137 Upper East Side, 33129 The Roads/Brickell, 33165 Westchester, 33175 West Kendall, 33183 Kendall Lakes, 33177 South Miami Heights, 33161 North Miami. Mehdi's 21 ZIPs untouched.
- Same setup as the main leads ad set (25+, Advantage+ audience, past leads excluded, same placements). 6 ads reusing current creatives and v5 forms: flush v5 EN/ES, iguana flush EN/ES, AC tune-up v5 EN/ES. GHL receives them through the existing v5 triggers.
- Budget: services total goes from $70 to $80/day (~$2,430/month), under the $3,000 cap.
- Success check on Dec 10: CPL and lead quality vs the 21 ZIPs.

## 2026-11-25 · EV ads moved into the services ad set (approved by the user)
- Electrical launch campaign ends tonight (final: $493, 5 leads, CPL $99; 0 leads Nov 21-25).
- Services ad set: EV EN (120254964371220640) and EV ES (120254964379790640), paused since Nov 11, now use the v5 creatives and are ACTIVE; new ads IG · EV · Charge it at home EN and IG · EV · Cárgalo en casa ES (iguana creatives). Script: scripts/ev_to_services.py.
- Panel ads stay paused (no leads since Nov 11); back with the January "insurance-ready" promo.
- Budget unchanged ($56/day leads).

## 2026-11-26 · Budget ramp, week 2 (approved by the user)
- Leads ad set: $56 to $59/day. Awareness: $14 to $15/day. Services total $70 to $74/day (80/20). With the ZIP test ($10/day): $84/day, ~$2,550/month. Week Nov 19-25: services $436, 11 leads, CPL $40.

## 2026-11-26 · Thanksgiving ads paused (approved by the user on Nov 20)
- TG · FL EN/ES and TG · TU EN/ES set to PAUSED at 9:30 pm ET.
- Results (Nov 20-26): $116, 7 leads, CPL ~$17. Best: TG · FL ES ("¿Visita en Thanksgiving?") $97, 5 leads. Concept "full house / guests" to reuse for the Christmas promo.

## 2026-12-01 · IAQ ES v5 form not reaching GHL; daily check back
- 6 real leads from "SB · IAQ · ES · Nov 2026 v5 · 239" (Nov 29-30) never reached GHL (no Slack/email alerts). Other v5 forms OK. Likely the GHL trigger "FB · IAQ · ES · v5" or its field mapping. Fix prompt and an import CSV (scratchpad only, personal data) given to the user.
- Daily Meta vs GHL check recreated (trig_01AQGrJtHJQEbefr3bsf6sHc, 7:47 am ET).

## 2026-12-02 · Guest-Ready holiday ads published (approved by the user; prices approved by Mehdi Dec 1)
- Services ad set: GR · Guest-Ready Package $229 · EN (120255311692810640) and GR · Paquete Visitas $229 · ES (120255311694300640). $229 (reg. $596): tank water heater flush + main line drain cleaning through an accessible clean-out; tankless +$100; extra charges may apply. v5 water heater flush forms (GHL tag meta-fl-*). Placement customization 4:5 / 9:16. Script: scripts/gr_publish.py.
- To pause on Dec 24 at night (reminder scheduled).

## 2026-12-02 · Root cause: Facebook → GHL connection lost (fixed by the user with Claude in Chrome)
- Cause: in the permissions Manuel's Facebook account gives LeadConnector, the page "Sunny Bliss Plumbing & Air" was left unselected (likely a Facebook reconnect from another GHL sub-account on Dec 1 with "only current pages"). All forms of the page stopped reaching GHL; the IAQ ES trigger was never the problem.
- Fix: reconnected Facebook with Manuel's account (page admin), added the Sunny Bliss page and business without removing other clients; "Access leads for your Pages" active; page re-linked in GHL. Mapping, workflow and v5 triggers checked OK. Test lead on FL EN v5 created the contact, tag, email and Slack alert.
- Lost leads Dec 1-2 (2 real ones): imported by CSV instead of GHL "Sync Leads" (which would fire SMS/email/Slack for old leads).
- Rule: whenever Facebook is reconnected from another GHL sub-account, keep every client's page selected.
- Out of scope, still open: Social Planner expired connection, Instagram permissions for Sunny Bliss, OzziOS and Zapier (234230510040096) webhooks failing on the page.

## 2026-12-03 · Services ad set trimmed to 8 ads (approved by the user)
- Reason: ~18 active ads for $59/day; Meta put almost all spend on IAQ ES and the new Guest-Ready ads got $4 in their first day.
- Paused: IAQ EN, SI EN, SI ES (back in January with the New Year Silver promo), IG FL EN, IG FL ES, EV EN, EV ES, IG EV ES.
- Active: GR EN/ES, IG EV EN, FL EN/ES, IAQ ES, TU EN/ES. Pausing ads does not reset the ad set learning.

## 2026-12-03 · Budget ramp, week 3 (approved by the user)
- Leads ad set: $59 to $62/day. Awareness: $15 to $16/day. Services total $74 to $78/day (80/20). With the ZIP test ($10/day, ends Dec 9): $88/day, ~$2,680/month. Week Nov 26-Dec 2: services $456, 17 leads, CPL $27.

## 2026-12-07 · Facebook → GHL connection lost again (Dec 5) and reconnected (user with Claude in Chrome)
- Same cause as Dec 2: LeadConnector page access on Manuel's Facebook account was "current Pages only" with 3 other clients' pages; Sunny Bliss unselected. 7 real leads (Dec 2-7) did not reach GHL; import CSV given to the user (scratchpad only).
- Fix: GHL → Integrations → Facebook → Reconnect with "Opt in to all current and future Pages" (future reconnects start from all pages). "Sync Leads" not run.
- Pending: confirm Sunny Bliss linked for lead sync, test lead, find which other GHL sub-account reconnects with "current Pages only" (likely Hard Shell Exteriors or Home Service Hero).

## 2026-12-09 · Facebook → GHL connection working again
- Test lead (TU EN v5) reached GHL in ~20 s at 9:35 am ET after the reconnect done in GHL (Facebook integration, page selection/permissions). Test lead deleted in Meta.
- 11 real leads from Dec 1-9 never reached GHL (Meta does not resend them): import CSV given to the user (scratchpad only). Supersedes the Dec 2 and Dec 7 CSVs.

## 2026-12-10 · Budget ramp week 4 + nearby ZIPs kept (approved by the user; ZIPs approved by Mehdi)
- Leads ad set: $62 to $66/day. Awareness stays $16/day. Services total $78 to $82/day. Week Dec 3-9: services $433, 12 leads, CPL $36.
- ZIP test result (Nov 25-Dec 9): $147, 5 leads, CPL $29 (main campaign $958, 33 leads, CPL $29); CPM $69 vs $82; 3 of 5 homeowners.
- ZIP test ad set extended to 2027-01-31 at $10/day (main campaign untouched, no learning reset).
- Total spend $92/day (~$2,800/month), under the $3,000 cap.

## 2026-12-13 · Refresh v6 published (approved by the user)
- Services ad set, 4 new ads next to the current ones (frequency 2.9 MTD): IAQ6 EN (120255519280740640), IAQ6 ES (120255519282940640), GR6 EN (120255519284410640), GR6 ES (120255519292010640). All say "Homeowners only / Solo dueños de casa" in image and copy. v5 forms (IAQ, water heater flush). Placement customization 4:5 / 9:16. Script: scripts/v6_publish.py. Images also in Drive folder "Sunny Bliss · New ads Dec 2026 (refresh v6)".
- Review in 5-7 days: pause whichever version (old vs v6) performs worse. GR6 to be paused with GR on Dec 24.

## 2026-12-17 · Budget ramp week 5, final (approved by the user)
- Leads ad set: $66 to $69/day. Awareness: $16 to $17/day. ZIP test stays $10/day. Total $96/day (~$2,920/month): the $3,000 cap is reached, the weekly ramp ends. Week Dec 10-16: services $492, 27 leads, CPL $18; ZIP test $84, 1 lead.
- 2026-12-18: weekly budget routine (trig_01XN6EM9t9hZCh5NMWFbVFuh) deleted at the user's request; cap reached.

## 2026-12-19 · Old versions paused after v6 test (approved by the user)
- Paused GR ES (120255311694300640), GR EN (120255311692810640), IAQ ES old (120254991063870640). Dec 13-19: GR6 ES $366, 23 leads, CPL $16 (11 owners); IAQ6 ES $34, 4 leads; old versions got almost no delivery. v6 EN ads stay active (EN + ES rule).

## 2026-12-24 (9:30 pm ET) · Guest-Ready ended
- Paused GR6 EN (120255519284410640) and GR6 ES (120255519292010640), as approved when they were published on Dec 13. GR EN/ES (v1) were already paused on Dec 19. All 4 Guest-Ready ads verified PAUSED.
- Lifetime results, all 4 ads: $835 spend, 38 leads, CPL $22. 19 homeowners, 19 renters (50%). GR6 ES carried it: $591, 29 leads, CPL $20.

## 2026-12-25 · Drain promo $149 published (approved by the user)
- 4 new ads in the leads ad set (120254888157690640), v5 plumbing form (fl), homeowners only, placement customization 4:5 / 9:16. Script scripts/dr_publish.py, images build/ads/dr (real Slack photos).
  - DR149A · trench · EN 120255718557730640 / ES 120255718558980640
  - DR149B · clogged · EN 120255718560600640 / ES 120255718562340640
- Budget unchanged ($69/day leads ad set). Offer runs Dec 26 to Jan 2; auto-pause reminder for Jan 2 23:59 ET (trig_01SifgapsKm8zTMAUTwQoKNV).

## 2026-12-29 (evening ET) · Silver Plan New Year ads created, PAUSED (approved by the user)
- 4 ads in the leads ad set (120254888157690640), v5 Silver form (si), homeowners only, $150/yr (reg. $300), "January only". Logo and badge placed above the photo so no faces are covered. Script scripts/si_publish.py, images build/ads/si (real Slack photos).
  - SI7A · tech + customer · EN 120255782474900640 / ES 120255782475650640
  - SI7B · brazing · EN 120255782476310640 / ES 120255782477670640
- Budget unchanged ($69/day). Activation reminder Jan 1 00:05 ET (trig_01NUqXZDAPUqVrFpD4Z76X8k); pause reminder Jan 31 23:59 ET (trig_01T6Jp9HyYEDnomTurdTgFAX).

## 2026-12-30 · Retargeting launched, awareness cut, IAQ6 ES pause scheduled (approved by the user)
- Why: Dec 16-29, 6 of 10 leads were renters; IAQ6 ES 22 of 30 (owner CPL ~$56) vs tune-up ads ~$11 per owner lead.
- New campaign "SB · Retargeting · Dec 2026" (120255789709730640), $20/day, Florida 25+, Advantage audience off, Lead Form Submitted 90d excluded. Script scripts/rt_publish.py, images build/ads/rt.
  - RT A · Jake's Electric customers, $8/day (120255789710520640): jk ads EN 120255789717630640 / ES 120255789724910640, v5 tune-up form (Jake's leads arrive in GHL as "tune-up").
  - RT B · SB customers (PCust) + website visitors 180d, $12/day (120255789725580640): sb ads EN 120255789730570640 / ES 120255789734560640, v5 panel form.
- Awareness ad set $17 to $7/day. Total stays $96/day max ($69 leads + $7 awareness + $20 retargeting); ZIP test already paused since Dec 22.
- IAQ6 ES (120255519282940640) to be paused on Jan 1 with the Silver activation (trig_01NUqXZDAPUqVrFpD4Z76X8k).

## 2027-01-01 (12:05 am ET) · Silver New Year ads live, IAQ6 ES paused (approved by the user on Dec 30)
- SI7A EN/ES and SI7B EN/ES set ACTIVE; review passed, effective_status ACTIVE. Pause reminder Jan 31 23:59 ET.
- IAQ6 ES (120255519282940640) PAUSED (73% renters Dec 16-29). Budgets unchanged: leads $69, awareness $7, retargeting $20.
