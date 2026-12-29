// Builds the 2027 Meta + Google Ads strategy deck (PowerPoint) from the Claude Doc "Estrategia Meta + Google Ads 2027 · Orchid". Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Estrategia_Meta_Google_Ads_2027_Orchid.pptx";
const IMG = "/home/user/MetaADS2026/build/reports/previews/2026-12-14/";
const SIZE = {
  "Six-figure-Foto": [640, 1302], "Six-figure-Texto": [640, 1262], "Contadores-Entry-Foto": [640, 1302], "Contadores-Intermedio-Foto": [640, 1262],
  "Contadores-Avanzado-Foto": [640, 1262], "Contadores-Save-30-000": [640, 1262], "Contadores-Carrusel-niveles": [640, 988],
  "v2-Realtors-40k-less": [640, 1302], "v2-Entrepreneurs-get-help": [640, 1302], "v2-Finance-save-40k": [640, 1302],
  "Hanukkah-A-8-tasks": [640, 1302], "Hanukkah-B-Take-all-eight": [640, 1262], "v2-Accounting-save-40k": [640, 1302],
};
const LP = "/home/user/MetaADS2026/build/reports/previews/2026-12-14/lp_book-a-call.png";

const THEME = {
  name: "Orchid",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1F1235", lt1: "FFFFFF", dk2: "3B1C78", lt2: "F3F0FA",
    accent1: "F6C343", accent2: "3B1C78", accent3: "8B6FD1", accent4: "2E8B5E", accent5: "C8463A", accent6: "6B6680",
    hlink: "3B1C78", folHlink: "8B6FD1",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Estrategia Meta + Google Ads 2027 · Orchid";
pres.author = "Orchid";
const C = pres.SchemeColor;

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "DARK_TITLE",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 8.8, h: 1.1, fontSize: 44, bold: true, color: C.background1, align: "left", valign: "bottom", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.8, w: 8.8, h: 1.2, fontSize: 18, color: C.accent1, align: "left", valign: "top", margin: 0 }, text: "" } },
  ],
});
const FOOT = { text: "Orchid · Estrategia Meta + Google Ads 2027", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.75, fontSize: 30, bold: true, color: C.text2, align: "left", valign: "middle", margin: 0 }, text: "" } },
    { text: FOOT },
  ],
  slideNumber: { x: 9.1, y: 5.25, w: 0.4, h: 0.25, fontSize: 9, color: C.accent6, align: "right" },
});
pres.defineSlideMaster({
  title: "DARK_CONTENT",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9, h: 0.75, fontSize: 30, bold: true, color: C.background1, align: "left", valign: "middle", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.1, y: 5.25, w: 0.4, h: 0.25, fontSize: 9, color: C.accent1, align: "right" },
});

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, ...o });
function card(s, x, y, w, h, name, fill = C.background2) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.12, objectName: name });
}
function dot(s, x, y, label, name, fill = C.accent1, color = C.text2, d = 0.42) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: name });
  T(s, label, { x, y, w: d, h: d, fontSize: 14, bold: true, color, align: "center", valign: "middle", objectName: name + " label" });
}
function capture(s, file, x, y, h, name) {
  const [pw, ph] = SIZE[file];
  const w = h * pw / ph;
  s.addImage({ path: IMG + file + ".png", x, y, w, h, objectName: name, altText: name,
    shadow: { type: "outer", color: "1F1235", opacity: 0.18, blur: 6, offset: 2, angle: 90 } });
  return w;
}
let S = 0;
const slide = (master, section) => pres.addSlide({ masterName: master, sectionTitle: section });

const tbl = (rows, opt, hl = {}) => rows.map((r, i) => r.map((c, j) => ({
  text: c, options: {
    bold: i === 0 || hl[`${i}`] === "bold", color: i === 0 ? HEX.lt1 : (hl[`${i},${j}`] || HEX.dk1),
    fill: { color: i === 0 ? HEX.dk2 : (i % 2 ? HEX.lt1 : HEX.lt2) }, align: j ? "right" : "left", valign: "middle", ...opt,
  },
})));

const tb = (rows, hl = {}) => rows.map((r, i) => r.map((c, j) => ({
  text: c, options: {
    bold: i === 0, color: i === 0 ? HEX.lt1 : (hl[`${i},${j}`] || HEX.dk1),
    fill: { color: i === 0 ? HEX.dk2 : (i % 2 ? HEX.lt1 : HEX.lt2) }, align: j ? "right" : "left", valign: "middle",
  },
})));
const TBL = { fontFace: THEME.bodyFontFace, border: { type: "none" }, margin: [0, 0.08, 0, 0.08] };
const left = (rows, cols) => rows.map(r => r.map((c, j) => (cols.includes(j) ? { ...c, options: { ...c.options, align: "left" } } : c)));

const P = (head, body, hs = 12.5) => [{ text: head, options: { bold: true, color: HEX.dk2, fontSize: hs, breakLine: true } }, { text: body, options: { breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 5 } }];
const note = (sl, text, y = 4.7, h = 0.45) => T(sl, text, { x: 0.5, y, w: 9, h, fontSize: 10, italic: true, color: C.accent6, valign: "top", objectName: "Note" });
function cards(sl, items, { cols = 3, y = 1.15, h = 1.6, gap = 0.2, hs = 13.5, bs = 10.5, numbered = false } = {}) {
  const w = (9 - gap * (cols - 1)) / cols;
  items.forEach(([head, body], i) => {
    const x = 0.5 + (i % cols) * (w + gap), yy = y + Math.floor(i / cols) * (h + gap);
    card(sl, x, yy, w, h, `Card ${i + 1}`);
    let tx = x + 0.2;
    if (numbered) { dot(sl, x + 0.18, yy + 0.18, String(i + 1), `Card dot ${i + 1}`, C.text2, C.background1, 0.36); tx = x + 0.68; }
    T(sl, head, { x: tx, y: yy + 0.15, w: w - (tx - x) - 0.15, h: 0.42, fontSize: hs, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "middle", objectName: `Card head ${i + 1}` });
    T(sl, body, { x: x + 0.2, y: yy + 0.62, w: w - 0.35, h: h - 0.72, fontSize: bs, color: C.text1, valign: "top", objectName: `Card body ${i + 1}` });
  });
}

// ---------- 1. Title ----------
pres.addSection({ title: "Resumen" });
let s = slide("DARK_TITLE", "Resumen");
s.addText("Estrategia 2027", { placeholder: "title" });
s.addText([
  { text: "Meta + Google Ads · Orchid", options: { breakLine: true } },
  { text: "Para revisar con Katheryne, Andrea y Josué · 16 dic 2026", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Resumen ----------
s = slide("CONTENT", "Resumen");
s.addText("Resumen", { placeholder: "title" });
[["$2,200", "Meta al mes", "Desde febrero · $400 de awareness · enero $1,500"], ["$300–500", "Google Ads al mes", "Aparte de Meta · desde el 4 ene"], ["64", "Clientes en 2027", "~5 nuevos al mes · 4–6 calificados de Meta"]]
  .forEach(([big, label, sub], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.15, 2.86, 2.05, `Stat card ${i + 1}`);
    T(s, big, { x: x + 0.25, y: 1.3, w: 2.4, h: 0.9, fontSize: 40, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1}` });
    T(s, label, { x: x + 0.25, y: 2.25, w: 2.4, h: 0.35, fontSize: 15, bold: true, color: C.text1, objectName: `Stat label ${i + 1}` });
    T(s, sub, { x: x + 0.25, y: 2.6, w: 2.4, h: 0.5, fontSize: 11, color: C.accent6, objectName: `Stat note ${i + 1}` });
  });
T(s, [
  { text: "En 2027 Meta deja de optimizar por \"lead de formulario\" y pasa a optimizar por lead calificado: ", options: { bold: true } },
  { text: "menos conjuntos, más presupuesto por conjunto y la etapa de GHL devuelta a Meta. Meta crea la demanda y Google la captura. La pauta sola no llega a 5 clientes al mes: el resto sale de llamadas, newsletter y referidos. Condición previa: registrar A2P y marcar las etapas en GHL." },
], { x: 0.5, y: 3.45, w: 9, h: 1.5, fontSize: 12.5, color: C.text1, valign: "top", objectName: "Summary" });

// ---------- 3. 2026 ----------
pres.addSection({ title: "2026" });
s = slide("CONTENT", "2026");
s.addText("Lo que aprendimos", { placeholder: "title" });
s.addTable(left(tb([
  ["Lead", "Anuncio", "Negocio", "Señales", "Estado al 22 dic"],
  ["Annette", "v2 · Realtors · 40k_less", "Agencia de demos en tienda, Brooklyn", "Web real, \"próximos 30 días\", agendó sola", "Propuesta enviada; faltan firma y SOPs"],
  ["Mario", "Contadores · Entry · Foto", "Preparador de impuestos, Atlanta", "Registrado ante el IRS, \"próximos 30 días\", agendó solo", "Canceló el 21 dic; reagendar en enero"],
  ["GameOn! Fitness", "Six figure · Foto", "Gimnasio, Baltimore", "Correo de empresa, \"próximos 30 días\"", "Se le ofreció Orchid Hunt; en GHL, no calificado"],
  ["Eric", "v2 · Finance · save_40k", "Salud, Florida", "Sin nombre de negocio, Yahoo", "Habló con Andrea; en espera"],
  ["Steve", "v2 · Realtors", "Contabilidad, Carolina del Sur", "Agendó solo, \"1–3 meses\", Gmail", "No se presentó; descartado"],
  ["Sabita, Garry, Paul, Imran, Ashley", "v2 Finance / Entrepreneurs", "Nombre propio, chiste o insulto", "Sin web; 4 de 5 de Canadá", "Descartados"],
  ["Charlene", "Hanukkah A", "Ministerio de danza", "Sin web, no contesta", "Descartada"],
], { "1,4": HEX.accent4, "2,4": HEX.accent4, "6,4": HEX.accent5, "7,4": HEX.accent5, "5,4": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.05, w: 9, colW: [1.45, 1.75, 1.95, 2.1, 1.75], rowH: 0.42, fontSize: 9.5, ...TBL, objectName: "Leads 2026 table" });
note(s, "Los que avanzaron tienen un negocio real y verificable y querían empezar en los próximos 30 días. Los descartados no dieron web ni un negocio real, y casi todos venían de Canadá.", 4.6, 0.5);

s = slide("CONTENT", "2026");
s.addText("Qué no funcionó", { placeholder: "title" });
cards(s, [
  ["Demasiados conjuntos", "Con 4–5 conjuntos de $25–35/día ninguno salió de aprendizaje. Contadores gastaba ~$15 de $25/día."],
  ["CPM de $150–270 en v2", "La audiencia era de 8.5–10 millones: el freno fue la subasta de diciembre, no la falta de gente."],
  ["Intereses contables", "AICPA, NAEA y Accounting Today ya no existen. \"Tax preparation\" trajo consumidores y 57% del gasto en Canadá."],
  ["Buscadores de empleo", "La semana del 30 nov, 7 de 9 leads buscaban trabajo. El filtro del formulario v3 los bajó a 0."],
  ["Señales rotas", "El evento de cita del pixel cuenta 19 por 1 real, los SMS de GHL fallan sin A2P y las etapas no se marcan a tiempo."],
], { cols: 3, h: 1.75 });

// ---------- 5. Lead efectivo ----------
pres.addSection({ title: "Meta" });
s = slide("CONTENT", "Meta");
s.addText("El lead que sirve", { placeholder: "title" });
s.addTable(left(tb([
  ["Señal", "Lead efectivo", "Lead malo", "Cómo se filtra"],
  ["Negocio", "Nombre real con web", "Su nombre, chiste o vacío", "El formulario v4 pide la web (obligatoria)"],
  ["Correo", "Dominio de la empresa", "Gmail genérico, a veces falso", "Se acepta Gmail, pero puntúa menos"],
  ["Plazo", "Próximos 30 días", "1–3 meses o \"solo mirando\"", "Más de 3 meses va a correo, no a llamada"],
  ["Intención", "Contratar", "Buscar trabajo", "Pregunta contratar / trabajar"],
  ["Teléfono", "Válido, de EE. UU.", "Inválido", "Verificación por SMS de Meta, ya activa"],
  ["Siguiente paso", "Agenda solo", "No agenda", "El formulario termina en el calendario"],
]), [1, 2, 3]),
{ x: 0.5, y: 1.1, w: 9, colW: [1.35, 1.95, 2.3, 3.4], rowH: 0.38, fontSize: 10.5, ...TBL, objectName: "Signals table" });
card(s, 0.5, 3.95, 9, 0.95, "Score card");
T(s, [
  { text: "Puntuación en GHL: ", options: { bold: true, color: HEX.dk2 } },
  { text: "web real +2 · correo de empresa +1 · \"próximos 30 días\" +2 · agendó +2. Con 5 o más puntos pasa a Calificado y Andrea llama el mismo día; con menos, entra a la secuencia de correo." },
], { x: 0.7, y: 4.02, w: 8.6, h: 0.8, fontSize: 11.5, color: C.text1, valign: "middle", objectName: "Score text" });
s.addNotes("Perfil: dueño de negocio pequeño de EE. UU. (2–20 empleados) que quiere contratar en los próximos 30 días y tiene web o correo de empresa.");

// ---------- 6. Estructura ----------
s = slide("CONTENT", "Meta");
s.addText("Estructura Meta", { placeholder: "title" });
s.addTable(left(tb([
  ["Campaña", "Conjunto", "Audiencia", "$/día", "$/mes"],
  ["Leads (v4)", "Dueños + cargos", "Owner, founder, CEO, office manager · EE. UU. · 30–64", "$30", "$910"],
  ["Leads (v4)", "Rotativo por temporada", "Contadores (ene–abr), salud y bienes raíces (may–ago), servicios (sep–nov)", "$22", "$670"],
  ["Retargeting", "Visitas y leads abiertos", "Web, video, formulario sin enviar, IG/FB y lectores del newsletter", "$7", "$220"],
  ["Awareness", "Testimonios y posts", "Lo deciden Katheryne y Majo", "$13", "$400"],
  ["Total", "", "", "$72", "$2,200"],
], {}), [1, 2]).map((r, i) => i === 5 ? r.map(c => ({ ...c, options: { ...c.options, bold: true } })) : r),
{ x: 0.5, y: 1.1, w: 5.9, colW: [1.05, 1.3, 2.35, 0.55, 0.65], rowH: 0.45, fontSize: 9.5, ...TBL, objectName: "Structure table" });
card(s, 6.6, 1.1, 2.9, 3.8, "Rules card");
T(s, [
  ...P("Reglas", "", 13),
  { text: "Sin Advantage+.", options: { bullet: true, breakLine: true } },
  { text: "Canadá fuera en 2027 (22 dic).", options: { bullet: true, breakLine: true } },
  { text: "Awareness sin el botón \"Promocionar\".", options: { bullet: true, breakLine: true } },
  { text: "Excluir clientes, leads de 180 días y buscadores de empleo.", options: { bullet: true, breakLine: true } },
  { text: "Un solo formulario por campaña.", options: { bullet: true, breakLine: true } },
  { text: "Optimizar por Leads en Q1; desde abril, por Cita.", options: { bullet: true, breakLine: true } },
  { text: "Pausa del 21 dic al 1 ene.", options: { bullet: true } },
], { x: 6.75, y: 1.2, w: 2.65, h: 3.6, fontSize: 10.5, color: C.text1, valign: "top", paraSpaceAfter: 3, objectName: "Rules text" });
note(s, "$2,200 desde febrero si se aprueba; en enero sigue en $1,500 con awareness ($7/día) e interacción ($5/día) siempre activas. Máximo tres conjuntos de leads a la vez, para salir de aprendizaje.", 4.3, 0.5);

// ---------- 7. Contadores ----------
s = slide("CONTENT", "Meta");
s.addText("Plan de contadores", { placeholder: "title" });
cards(s, [
  ["Solo EE. UU.", "Ya aplicado el 17 dic: el 61% del gasto se iba a Canadá."],
  ["Formulario propio", "¿Dueño o socio? ¿Cuántas declaraciones? ¿Qué software? Y un paso de confirmación antes de enviar."],
  ["Temporada de impuestos", "Más capacidad para la temporada sin contratar en EE. UU., en vez de la tarifa por hora."],
  ["Google para contadores", "Solo si se reparte o sube el presupuesto de Google: hoy arranca con asistente virtual."],
  ["Audiencia del IRS", "Prueba con el directorio público de preparadores. Meta empareja pocos; se prueba antes de contar con ella."],
  ["Regla de corte", "Si gasta $300 en enero sin un calificado, se apaga y los contadores quedan solo en Google."],
], { cols: 3, h: 1.6, numbered: true, hs: 12.5 });
note(s, "Enero a marzo. Ya hubo un primer lead real (Mario, preparador de impuestos en Atlanta) tras el cambio a solo EE. UU.", 4.75, 0.4);

// ---------- 8. Creativos ----------
s = slide("CONTENT", "Meta");
s.addText("Creativos", { placeholder: "title" });
s.addTable(left(tb([
  ["Ángulo", "Base en 2026", "Para quién", "Nota"],
  ["Ahorro por cargo", "v2 · Realtors trajo los 2 leads que agendaron solos", "Dueños + cargos", "Versiones por industria"],
  ["Six figure", "Six figure · Foto trajo GameOn", "Dueños + cargos", "Cifras reales, sin inventar"],
  ["Tarifa por hora", "Niveles de $13.70 / $20 / $25.60", "Contadores, comercio", "Siempre \"no es oferta laboral\""],
  ["Temporada de impuestos", "Nuevo", "Contadores (ene–abr)", "Sin prometer certificaciones"],
  ["Testimonios en video", "Carrusel tipo mosaico, ~5 videos (Katheryne)", "Retargeting", "Solo clientes reales con permiso"],
  ["Proceso en 3 pasos", "Nuevo", "Retargeting", "Llamada, selección, arranque"],
]), [1, 2, 3]),
{ x: 0.5, y: 1.1, w: 9, colW: [1.8, 3.2, 1.75, 2.25], rowH: 0.4, fontSize: 10.5, ...TBL, objectName: "Creatives table" });
note(s, "3–4 anuncios vivos por conjunto; se cambia uno cada 2 semanas. Reglas de copy: \"HIPAA-trained\", nunca \"HIPAA-compliant\"; sin atributos personales ni religión; ahorros exactos; fotos de IA sin nombre ni testimonio.", 4.1, 0.7);

// ---------- 9. Señales ----------
s = slide("CONTENT", "Meta");
s.addText("Señales de calidad", { placeholder: "title" });
cards(s, [
  ["Formulario v4", "Pide la web de la empresa y el número de empleados."],
  ["A2P", "Hoy fallan todos los SMS automáticos de GHL."],
  ["Llamar en 1 hora", "A todo lead con 5+ puntos, con precios por nivel el mismo día."],
  ["Etapas en GHL", "Contactado, Calificado, Cita, Propuesta y Cliente, en el día."],
  ["Conversion Leads", "GHL manda a Meta la Cita y luego el Calificado."],
  ["Pixel", "Un solo evento de cita, en la página de gracias."],
  ["UTMs", "El mismo estándar en Meta y en Google."],
  ["Bio de Instagram", "Que lleve a book-a-call, no a la landing vieja."],
], { cols: 4, h: 1.55, hs: 12, bs: 10, numbered: true });
note(s, "Meta solo traerá más leads como Annette si sabe cuáles fueron buenos: esto se arregla en enero, antes de subir presupuesto.", 4.6, 0.45);

// ---------- 10. Google ----------
pres.addSection({ title: "Google Ads" });
s = slide("CONTENT", "Google Ads");
s.addText("Meta y Google", { placeholder: "title" });
s.addTable(left(tb([
  ["", "Meta", "Google Ads"],
  ["Rol", "Que nos conozcan y llenen el formulario", "Capturar a quien ya busca contratar"],
  ["Destino", "Formulario instantáneo v4", "book-a-call con promo $200; luego assessment"],
  ["Conversión", "Lead calificado (GHL)", "Cita agendada + calificado de GHL"],
  ["Presupuesto", "$1,500 ene · $2,200 desde feb", "$300–500/mes, prueba de 90 días"],
]), [1, 2]),
{ x: 0.5, y: 1.1, w: 5.0, colW: [1.1, 1.95, 1.95], rowH: 0.55, fontSize: 10.5, ...TBL, objectName: "Meta Google table" });
card(s, 5.75, 1.1, 3.75, 3.8, "Google campaigns card");
T(s, [
  ...P("Solo Search, 3 campañas", "Una sin marca a la vez, más la de marca.", 13),
  ...P("1 · Asistente virtual (desde el 4 ene)", "\"virtual assistant for small business\", \"personal assistant\"", 11.5),
  ...P("2 · Contadores", "Solo si sube el presupuesto; mientras, en Meta", 11.5),
  ...P("3 · Marca", "\"orchid pros\" con unos $2/día (~$60/mes)", 11.5),
], { x: 5.95, y: 1.2, w: 3.4, h: 3.6, fontSize: 10.5, color: C.text1, valign: "top", objectName: "Google campaigns text" });
note(s, "Meta presenta a Orchid y Google cierra la búsqueda que viene después.", 4.15, 0.4);

s = slide("CONTENT", "Google Ads");
s.addText("Reglas de Google", { placeholder: "title" });
cards(s, [
  ["Palabras negativas", "Desde el día 1: jobs, salary, work from home, free, course, Upwork, Fiverr, alexa, siri. \"hiring\" no."],
  ["Solo EE. UU.", "Horario laboral, de lunes a viernes. Concordancia de frase y exacta."],
  ["Pujas", "Manuales, o Maximizar conversiones con tope de CPA tras 30 conversiones."],
  ["Retargeting en Meta", "Quien hizo clic en Google sigue viendo a Orchid en Meta, que es más barato."],
  ["Volumen esperado", "Con un CPC de $5–12, unos 30–70 clics al mes. Alcanza para ver si salen citas."],
  ["Antes de lanzar", "Revisar los CPC estimados en Keyword Planner: aún no hay datos propios."],
], { cols: 3, h: 1.65 });

// ---------- Embudo ----------
s = slide("CONTENT", "Google Ads");
s.addText("Embudo y ofertas", { placeholder: "title" });
cards(s, [
  ["Assessment por industria", "Diagnóstico, liderazgo, caos administrativo y roles. Dice si contratar ya y qué nivel. Katheryne pasa el cuestionario."],
  ["Promo", "Aprobada: $200 off en la primera contratación. Se evalúa $500–1,000 y un pool mensual. Sin coaching."],
  ["Find the right fit", "No tienes que escoger el nivel: te decimos cuál necesitas, sin pagar de más."],
  ["Testimonios de mujeres", "La doctora y Diana. El contrato ya autoriza usar su imagen y video."],
  ["Audiencia del newsletter", "Quienes abren los correos, a Meta como audiencia. Andrea llama a los que más abren."],
  ["Industrias", "Attorneys baja. Suben construcción, salud, contadores, marketing y servicios."],
], { cols: 3, h: 1.6, hs: 12.5 });
note(s, "Acordado en la reunión del 22 dic. Los anuncios usan solo la promo aprobada.", 4.75, 0.4);

// ---------- 12. Calendario ----------
pres.addSection({ title: "Calendario" });
s = slide("CONTENT", "Calendario");
s.addText("Calendario 2027", { placeholder: "title" });
[["Q1 · ene–mar", "Arreglar señales", ["Formulario v4 y A2P", "Pixel y etapas en GHL", "Meta: dueños y contadores", "Google: Search inicial"], "SMS de GHL sin fallos"],
 ["Q2 · abr–jun", "Optimizar calidad", ["Conversion Leads (evento Cita)", "Rotativo: salud y bienes raíces", "Testimonios en video"], "≤ $300 por calificado"],
 ["Q3 · jul–sep", "Escalar", ["Subir el ganador 20%/semana", "Rotativo: comercio", "Decidir reparto Meta / Google"], "Reparto decidido"],
 ["Q4 · oct–dic", "Cerrar el año", ["Mantener ganadores", "Rotativo: comercio", "Plan y presupuesto 2028", "Pausa 21 dic – 1 ene"], "Informe anual"]]
  .forEach(([q, focus, items, gate], i) => {
    const x = 0.5 + i * 2.3, main = i === 0;
    card(s, x, 1.1, 2.15, 3.55, `Quarter ${i + 1}`, main ? HEX.dk2 : C.background2);
    const ink = main ? HEX.lt1 : HEX.dk1, head = main ? HEX.accent1 : HEX.dk2;
    T(s, q, { x: x + 0.18, y: 1.22, w: 1.85, h: 0.3, fontSize: 10.5, color: main ? HEX.accent1 : HEX.accent6, objectName: `Quarter label ${i + 1}` });
    T(s, focus, { x: x + 0.18, y: 1.5, w: 1.85, h: 0.45, fontSize: 15, bold: true, color: main ? HEX.lt1 : HEX.dk2, fontFace: THEME.headFontFace, objectName: `Quarter focus ${i + 1}` });
    T(s, items.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < items.length - 1 } })),
      { x: x + 0.18, y: 2.05, w: 1.85, h: 1.75, fontSize: 10.5, color: ink, valign: "top", paraSpaceAfter: 3, objectName: `Quarter items ${i + 1}` });
    T(s, [{ text: i === 3 ? "Cierra con" : "Pasa si", options: { color: main ? HEX.accent1 : HEX.accent6, fontSize: 9.5, breakLine: true } }, { text: gate, options: { bold: true, color: head } }],
      { x: x + 0.18, y: 3.9, w: 1.85, h: 0.65, fontSize: 11, valign: "top", objectName: `Quarter gate ${i + 1}` });
  });
note(s, "El primer trimestre se gasta en arreglar las señales: no se sube presupuesto hasta que A2P y las etapas de GHL funcionen.", 4.8, 0.35);

// ---------- 13. Métricas ----------
pres.addSection({ title: "Reglas" });
s = slide("CONTENT", "Reglas");
s.addText("Métricas", { placeholder: "title" });
s.addTable(left(tb([
  ["Métrica", "Meta 2027", "Dónde se mide"],
  ["Calificados al mes (Meta)", "4–6", "GHL, etapa Calificado"],
  ["Costo por calificado", "≤ $300", "Gasto ÷ calificados"],
  ["Costo por llamada realizada", "≤ $500", "GHL, citas con asistencia"],
  ["Asistencia a la cita", "≥ 70%", "Calendario de GHL"],
  ["Propuestas al mes", "2–3", "GHL, etapa Propuesta"],
  ["Buscadores de empleo", "< 15%", "Respuesta del formulario"],
]), [2]),
{ x: 0.5, y: 1.1, w: 5.0, colW: [2.2, 1.0, 1.8], rowH: 0.42, fontSize: 11, ...TBL, objectName: "Metrics table" });
card(s, 5.75, 1.1, 3.75, 3.8, "Decision rules card");
T(s, [
  ...P("Reglas de decisión", "", 13),
  { text: "Pausar un anuncio que gaste $600 sin un calificado.", options: { bullet: true, breakLine: true } },
  { text: "No tocar un conjunto en sus primeros 7 días ni con menos de $150.", options: { bullet: true, breakLine: true } },
  { text: "Subir presupuesto 20% por semana como máximo, solo bajo $300 por calificado.", options: { bullet: true, breakLine: true } },
  { text: "A los 90 días: si Google da calificados a ≤ $300, sube a $600–900/mes; sin citas, se apaga.", options: { bullet: true, breakLine: true } },
  { text: "Informe de cada lunes con cada lead y su anuncio.", options: { bullet: true } },
], { x: 5.95, y: 1.2, w: 3.4, h: 3.6, fontSize: 10.5, color: C.text1, valign: "top", paraSpaceAfter: 4, objectName: "Decision rules text" });
note(s, "La métrica principal es el costo por lead calificado; el costo por lead de formulario solo sirve para detectar problemas.", 4.2, 0.5);

// ---------- 14. Responsables ----------
s = slide("CONTENT", "Reglas");
s.addText("Responsables", { placeholder: "title" });
cards(s, [
  ["Katheryne", "Aprueba presupuesto, decide awareness con Majo y pasa el cuestionario del assessment.\n\nEnero."],
  ["Majo", "Elige con Katheryne los posts y testimonios de awareness ($400/mes).\n\nFebrero."],
  ["Andrea", "Llama en 1 hora a leads de 5+ puntos, marca etapas, llama a lectores del newsletter y consigue testimonios.\n\nEnero."],
  ["Josué", "Llamadas, precios, propuestas y etapas. Aprueba la promo con Andrea.\n\nEnero."],
  ["Manuel", "Meta, Google (4 ene), formulario v4, landing, audiencia de Mailchimp, pixel e informe.\n\nDesde ya."],
], { cols: 5, gap: 0.15, h: 3.3, hs: 14, bs: 10.5 });

// ---------- 15. Decisiones ----------
pres.addSection({ title: "Decisiones" });
s = slide("CONTENT", "Decisiones");
s.addText("Decisiones pendientes", { placeholder: "title" });
const dec = [
  ["✓", "Google Ads: $300–500/mes aparte de Meta, desde el 4 ene", true],
  ["✓", "Primera campaña de Google: asistente virtual", true],
  ["✓", "Canadá fuera en 2027", true],
  ["✓", "Meta a $2,200/mes desde febrero, con $400 de awareness (falta aprobación final)", true],
  ["?", "¿Cuánto es la promo? Hoy $200; ¿se sube a $500–1,000?"],
  ["?", "¿Quién registra A2P y para cuándo?"],
  ["?", "¿Andrea puede llamar en menos de 1 hora y marcar etapas a diario?"],
  ["?", "¿Cuánto vale un cliente cerrado? Fija el tope por calificado (hoy $300)."],
];
dec.forEach(([m, t, done], i) => {
  const y = 1.05 + i * 0.49;
  dot(s, 0.6, y + 0.04, m, `Decision dot ${i + 1}`, done ? C.accent4 : C.accent1, done ? C.background1 : C.text2, 0.38);
  T(s, t, { x: 1.15, y, w: 8.3, h: 0.46, fontSize: 13, color: done ? HEX.accent4 : HEX.dk1, bold: !!done, valign: "middle", objectName: `Decision ${i + 1}` });
});

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
