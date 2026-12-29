// Builds the January 2027 execution plan deck (warm-up Jan 1, launch Jan 4); header copied from the strategy deck (PowerPoint) from the Claude Doc "Estrategia Meta + Google Ads 2027 · Orchid". Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Plan_ejecucion_enero_2027_Orchid.pptx";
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
pres.title = "Plan de ejecución enero 2027 · Orchid";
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
const FOOT = { text: "Orchid · Plan de ejecución · enero 2027", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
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


const GA = "/home/user/MetaADS2026/build/google_ads/";
// ---------- 1. Title ----------
pres.addSection({ title: "Resumen" });
let s = slide("DARK_TITLE", "Resumen");
s.addText("Plan de enero", { placeholder: "title" });
s.addText([
  { text: "Calentamiento desde el viernes 1 · lanzamiento el lunes 4 de enero", options: { breakLine: true } },
  { text: "Meta + Google Ads · Orchid · para aprobar en la reunión", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Enero en una mirada ----------
s = slide("CONTENT", "Resumen");
s.addText("Enero en una mirada", { placeholder: "title" });
[["$1,500", "Meta en enero", "$36 calentamiento + $1,400 leads y retargeting"], ["≈ $340", "Google Ads en enero", "Asistente virtual $10/día + marca $2/día"], ["2–4", "Calificados esperados", "Estimación de Meta; Google suma 1–6 citas"]].forEach(([n, l, d], i) => {
  const x = 0.5 + i * 3.05;
  card(s, x, 1.2, 2.85, 2.1, `Stat ${i + 1}`);
  T(s, n, { x: x + 0.2, y: 1.35, w: 2.5, h: 0.8, fontSize: 38, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1} n` });
  T(s, l, { x: x + 0.2, y: 2.15, w: 2.5, h: 0.4, fontSize: 14, bold: true, color: C.text1, objectName: `Stat ${i + 1} l` });
  T(s, d, { x: x + 0.2, y: 2.55, w: 2.5, h: 0.65, fontSize: 11, color: C.accent6, objectName: `Stat ${i + 1} d` });
});
T(s, [
  { text: "Objetivo de enero: ", options: { bold: true, color: HEX.dk2 } },
  { text: "relanzar sin perder lo aprendido en diciembre, encender Google y arreglar las señales (formulario v4, etapas en GHL, llamada en menos de 1 hora) antes de subir a $2,200 en febrero." },
], { x: 0.5, y: 3.6, w: 9, h: 0.9, fontSize: 13, color: C.text1, valign: "top", objectName: "Goal" });
note(s, "Las cifras de calificados son una estimación: enero arranca con la gente volviendo de vacaciones.", 4.7, 0.4);

// ---------- 3. Calendario ----------
pres.addSection({ title: "Calendario" });
s = slide("CONTENT", "Calendario");
s.addText("Calendario de enero", { placeholder: "title" });
const cal = [
  ["Vie 1 – Dom 3", "Calentamiento", "Interacción y retargeting encendidos. Sin campaña de leads."],
  ["Lun 4", "Lanzamiento", "Leads de Meta y las dos campañas de Google."],
  ["4 – 9", "Seguimiento diario", "Gasto, entrega, leads y llamadas. Sin cambios salvo errores."],
  ["Lun 11", "Primer informe", "Semana del 4 al 10, con Google incluido."],
  ["Lun 18", "Primera lectura", "Qué conjunto y qué palabras funcionan. Primeros ajustes."],
  ["Dom 31", "Cierre", "Informe del mes y decisión de febrero ($2,200)."],
];
cal.forEach(([d, h, b], i) => {
  const x = 0.5 + i * 1.53;
  dot(s, x + 0.5, 1.25, String(i + 1), `Cal dot ${i + 1}`, i === 1 ? C.accent1 : C.text2, i === 1 ? C.text2 : C.background1, 0.42);
  if (i < cal.length - 1) s.addShape(pres.shapes.LINE, { x: x + 0.95, y: 1.46, w: 1.06, h: 0, line: { color: HEX.accent3, width: 1.5 }, objectName: `Cal line ${i + 1}` });
  T(s, d, { x, y: 1.8, w: 1.45, h: 0.35, fontSize: 13, bold: true, color: C.text2, align: "center", objectName: `Cal date ${i + 1}` });
  T(s, h, { x, y: 2.15, w: 1.45, h: 0.35, fontSize: 12, bold: true, color: C.text1, align: "center", objectName: `Cal head ${i + 1}` });
  T(s, b, { x: x + 0.03, y: 2.5, w: 1.4, h: 1.5, fontSize: 10.5, color: C.accent6, align: "center", valign: "top", objectName: `Cal body ${i + 1}` });
});
note(s, "Google no se juzga antes del 18 ene: la primera semana coincide con el regreso de vacaciones.", 4.4, 0.4);

// ---------- 4. Calentamiento ----------
s = slide("CONTENT", "Calendario");
s.addText("Calentamiento: viernes 1 a domingo 3", { placeholder: "title" });
s.addTable(left(tb([
  ["Qué se enciende", "Para qué", "$/día", "3 días"],
  ["Interacción (videos y posts)", "Volver a calentar a las audiencias de IG y FB tras 10 días apagado", "$5", "$15"],
  ["Retargeting", "Visitas a la web, videos, interacción en IG/FB y lectores del newsletter → agendar llamada", "$7", "$21"],
  ["Total", "", "$12", "$36"],
], { "3,0": HEX.dk2 }), [0, 1]), { x: 0.5, y: 1.15, w: 9, colW: [2.4, 4.6, 0.9, 1.1], rowH: 0.5, fontSize: 12, ...TBL });
cards(s, [
  ["Por qué no leads el 1", "Feriado: poca gente revisa el correo y Meta gastaría en el peor día. Los leads salen el lunes, con Andrea disponible."],
  ["Audiencia del newsletter", "Se sube la lista de quienes abrieron los correos de Mailchimp como audiencia de Meta para el retargeting."],
  ["Interacción se apaga el 4", "Desde febrero la reemplaza awareness ($400/mes) con los posts que elijan Katheryne y Majo."],
], { y: 3.35, h: 1.4, bs: 10.5, hs: 13 });

// ---------- 5. Meta ----------
pres.addSection({ title: "Meta" });
s = slide("CONTENT", "Meta");
s.addText("Meta desde el lunes 4", { placeholder: "title" });
s.addTable(left(tb([
  ["Conjunto", "Público", "$/día", "4–31 ene"],
  ["Leads · Dueños", "Owner, founder, CEO, office manager · EE. UU. · 30–64", "$25", "$700"],
  ["Leads · Contadores", "Accounting y preparadores de impuestos · EE. UU. (temporada ene–abr)", "$18", "$504"],
  ["Retargeting", "Web, video, formulario sin enviar, IG/FB y newsletter", "$7", "$196"],
  ["Total", "", "$50", "$1,400"],
], { "4,0": HEX.dk2 }), [0, 1]), { x: 0.5, y: 1.15, w: 9, colW: [2.0, 5.0, 0.9, 1.1], rowH: 0.46, fontSize: 12, ...TBL });
T(s, [
  { text: "Reglas", options: { bold: true, color: HEX.dk2, breakLine: true } },
  { text: "Formulario v4 (si no está listo el viernes, sale con el v3). Sin Advantage+. Solo EE. UU., Canadá fuera. Máximo 3 conjuntos de leads.", options: { bullet: true, breakLine: true } },
  { text: "Sin cambios los primeros 7 días salvo errores. Contadores se apaga si gasta $300 sin un calificado.", options: { bullet: true, breakLine: true } },
  { text: "Calentamiento $36 + $1,400 = $1,436; quedan ~$64 de margen dentro de los $1,500.", options: { bullet: true } },
], { x: 0.5, y: 3.6, w: 9, h: 1.4, fontSize: 12, color: C.text1, valign: "top", objectName: "Meta rules" });

// ---------- 6. Google ----------
pres.addSection({ title: "Google" });
s = slide("CONTENT", "Google");
s.addText("Google Ads desde el lunes 4", { placeholder: "title" });
s.addImage({ path: GA + "Anuncio_Google_celular.png", x: 5.55, y: 1.1, w: 3.95, h: 3.95 * 0.805, objectName: "Ad preview", altText: "Vista previa del anuncio de Google",
  sizing: { type: "contain", w: 3.95, h: 3.95 * 0.805 } });
T(s, [
  ...P("Asistente virtual · $10/día", "3 grupos: contratar, bilingüe y ejecutivo remoto. Lunes a viernes, 8 am – 7 pm. 16 frases clave (en frase y exacta) y 37 negativas."),
  ...P("Marca · $2/día", "\"orchid pros\" y variantes, para que nadie más aparezca cuando buscan a Orchid."),
  ...P("Destino y medición", "book-a-call (llamada gratis de 30 min). Conversión \"Cita agendada\". Prueba TEST 59 hecha el 27 dic: llegó a GHL con utm_source = google."),
  ...P("Anuncios", "Texto + foto pequeña + logo. \"$200 off\" listo pero apagado hasta que la página lo muestre."),
], { x: 0.5, y: 1.1, w: 4.85, h: 3.9, fontSize: 11, color: C.text1, valign: "top", objectName: "Google text" });

// ---------- 7. Checklist ----------
pres.addSection({ title: "Antes del lunes" });
s = slide("CONTENT", "Antes del lunes");
s.addText("Qué tiene que estar listo y quién", { placeholder: "title" });
s.addTable(left(tb([
  ["Qué", "Quién", "Para"],
  ["Conversión de Google y códigos en GHL", "Manuel", "31 dic"],
  ["Audiencia del newsletter en Meta", "Manuel", "31 dic"],
  ["Encender interacción y retargeting", "Manuel", "vie 1"],
  ["Crear las 2 campañas de Google (inicio el 4) y revisar que estén aprobadas", "Manuel", "sáb 2"],
  ["Leads de Meta con fechas nuevas y formulario v4, en pausa hasta el lunes", "Manuel", "sáb 2"],
  ["Aprobar presupuesto, textos y fotos de Google", "Katheryne", "hoy"],
  ["Llamar en menos de 1 hora y marcar etapas en GHL a diario", "Andrea", "desde el 4"],
  ["Monto de la promo y quién registra A2P", "Josué + Andrea", "esta semana"],
]), [0, 1, 2]), { x: 0.5, y: 1.1, w: 9, colW: [6.2, 1.6, 1.2], rowH: 0.42, fontSize: 11.5, ...TBL });

// ---------- 8. Métricas ----------
s = slide("CONTENT", "Antes del lunes");
s.addText("Cómo medimos enero", { placeholder: "title" });
s.addTable(left(tb([
  ["Métrica", "Meta de enero", "Dónde se ve"],
  ["Costo por lead calificado", "≤ $300", "Gasto ÷ calificados en GHL"],
  ["Calificados de Meta", "2–4", "Etapa \"Calificado (llamada)\""],
  ["Citas desde Google", "1–6", "Conversión \"Cita agendada\" + GHL"],
  ["Primera llamada", "< 1 hora", "Hora del lead vs. primera llamada"],
  ["Leads que buscan empleo", "0", "Respuesta del formulario v4"],
]), [0, 1, 2]), { x: 0.5, y: 1.1, w: 9, colW: [3.2, 2.0, 3.8], rowH: 0.45, fontSize: 12, ...TBL });
note(s, "Informe cada lunes desde el 11 ene. Si un calificado cuesta menos de $300, se sube hasta 20% por semana; si no, se ajusta antes de subir.", 4.05, 0.6);

// ---------- 9. Decisiones ----------
pres.addSection({ title: "Decisiones" });
s = slide("CONTENT", "Decisiones");
s.addText("Para decidir hoy", { placeholder: "title" });
const dec = [
  "¿Se aprueba el reparto de enero: $36 de calentamiento y $50/día desde el 4?",
  "¿Se aprueban los textos y las fotos de Google, incluido \"Save $40,000 on Your Next Hire\"?",
  "¿Las piezas de awareness que pidieron arrancan en enero (restando a leads) o en febrero?",
  "¿Cuánto es la promo? Hoy $200 off; si cambia, cambian los anuncios y la página.",
  "¿Quién registra A2P y para cuándo?",
  "¿Andrea puede llamar en menos de 1 hora desde el lunes 4?",
];
dec.forEach((t, i) => {
  const y = 1.1 + i * 0.6;
  dot(s, 0.6, y + 0.06, "?", `Decision dot ${i + 1}`, C.accent1, C.text2, 0.4);
  T(s, t, { x: 1.2, y, w: 8.3, h: 0.52, fontSize: 13.5, color: C.text1, valign: "middle", objectName: `Decision ${i + 1}` });
});

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
