// Builds the owner deck (PowerPoint) for the week of 2026-11-23 to 2026-11-29 (delivered 2026-11-30). Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Informe_Meta_Ads_Orchid_2026-11-30.pptx";
const IMG = "/home/user/MetaADS2026/build/reports/previews/2026-11-23/";
const SIZE = { // px of each image, to keep aspect ratio
  "BF-Healthcare-Get-started-free-LPV-Nov19": [640, 1302], "SameWork-Healthcare-60-less-Nov19": [640, 1256],
  "BF-Entrepreneurs-Get-started-free-LPV-Nov19": [640, 1302], "SameWork-Entrepreneurs-60-less-Nov19": [640, 1296],
  "V2-Founders-Healthcare-Nov19": [640, 712], "IG-Followers-VA-Spanish-Vertical-9x16-Nov15": [640, 1152], "RT-Get-started-free-Nov16": [640, 1262],
  "lp_practices-free-month_short": [780, 1688], "lp_practices-free-month_long": [780, 1688],
  "lp_business-free-month_short": [780, 1688], "lp_business-free-month_long": [780, 1688],
};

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
pres.title = "Informe Meta Ads Orchid – Semana del 23 al 29 nov";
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
const FOOT = { text: "Orchid · Informe Meta Ads · Semana 23 – 29 nov 2026", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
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

// ---------- 1. Title ----------
pres.addSection({ title: "Resumen" });
let s = slide("DARK_TITLE", "Resumen");
s.addText("Informe semanal", { placeholder: "title" });
s.addText([
  { text: "Semana del 23 al 29 nov 2026", options: { breakLine: true } },
  { text: "Cierre de Black Friday · Dirección de Orchid · 30 nov 2026", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Summary ----------
s = slide("CONTENT", "Resumen");
s.addText("Resumen ejecutivo", { placeholder: "title" });
[["$345.64", "Inversión", "23 – 29 nov · 5 campañas"], ["443", "Visitas a la landing", "vs. 246 la semana anterior"], ["0", "Leads", "Ni en la landing ni en el newsletter"]]
  .forEach(([big, label, sub], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.25, 2.86, 2.15, `Stat card ${i + 1}`);
    T(s, big, { x: x + 0.25, y: 1.45, w: 2.4, h: 0.95, fontSize: 44, bold: true, color: i === 2 ? C.accent5 : C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1}` });
    T(s, label, { x: x + 0.25, y: 2.45, w: 2.4, h: 0.35, fontSize: 15, bold: true, color: C.text1, objectName: `Stat label ${i + 1}` });
    T(s, sub, { x: x + 0.25, y: 2.8, w: 2.4, h: 0.45, fontSize: 11, color: C.accent6, objectName: `Stat note ${i + 1}` });
  });
T(s, [
  { text: "Llevamos el doble de gente a la landing por menos dinero, pero nadie dejó sus datos. ", options: { bold: true } },
  { text: "La visita costó $0.64 (antes $1.01). El formulario funciona, así que el freno está en la oferta y en quién llega. Por eso proponemos, desde diciembre, una campaña nueva con formulario dentro de Meta y un mensaje más simple." },
], { x: 0.5, y: 3.7, w: 9, h: 1.1, fontSize: 13, color: C.text1, valign: "top", objectName: "Summary" });
s.addNotes("Noviembre al 30 nov en la mañana: $1,210.62 de $1,300.");

// ---------- 3. By campaign type ----------
pres.addSection({ title: "Resultados" });
s = slide("CONTENT", "Resultados");
s.addText("Por tipo de campaña", { placeholder: "title" });
s.addTable(left(tb([
  ["", "Leads", "Retargeting", "Awareness", "Engagement (IG)"],
  ["Para qué", "Traer leads", "Volver a mostrar a quien vio el video", "Que nos conozcan", "Seguidores en Instagram"],
  ["Inversión", "$282.36", "$7.10", "$34.99", "$21.19"],
  ["Personas alcanzadas", "10,223", "990", "3,518", "1,580"],
  ["Resultado", "443 visitas · 0 leads", "3 visitas · 0 leads", "1,137 videos vistos", "173 visitas al perfil"],
  ["Costo por resultado", "$0.64 por visita", "$2.37 por visita", "$0.03 por video", "$0.12 por visita"],
  ["vs. semana anterior", "Visitas +80%", "Gasto -69%", "Igual", "Visitas +56%"],
], { "4,1": HEX.accent5, "6,1": HEX.accent4, "6,4": HEX.accent4 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.15, w: 9, colW: [1.9, 1.75, 1.85, 1.65, 1.85], rowH: 0.45, fontSize: 11, ...TBL, objectName: "Type table" });
T(s, "Leads = salud ($140.59) + emprendedores ($141.77). Video visto = reproducción completa o de 15 s (ThruPlay). Instagram pasó de 55 a 60 seguidores; Facebook de 14 a 15.",
  { x: 0.5, y: 4.55, w: 9, h: 0.5, fontSize: 9, italic: true, color: C.accent6, valign: "top", objectName: "Type note" });

// ---------- 4. Leads detail ----------
s = slide("CONTENT", "Resultados");
s.addText("Leads", { placeholder: "title" });
s.addTable(tb([
  ["Salud + Emprendedores", "16 – 22 nov", "23 – 29 nov"],
  ["Inversión", "$248.78", "$282.36"],
  ["Impresiones", "10,960", "14,074"],
  ["Clics en el enlace", "275", "471"],
  ["Visitas a la landing", "246", "443"],
  ["Costo por visita", "$1.01", "$0.64"],
  ["Formularios enviados", "1*", "0"],
  ["Llamadas agendadas", "0", "0"],
], { "4,2": HEX.accent4, "5,2": HEX.accent4, "6,2": HEX.accent5, "7,2": HEX.accent5 }),
{ x: 0.5, y: 1.15, w: 5.4, colW: [2.6, 1.3, 1.5], rowH: 0.4, fontSize: 12, ...TBL, objectName: "Lead table" });
card(s, 6.2, 1.15, 3.3, 3.5, "Lead card");
T(s, [
  { text: "Dónde se pierde", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "471 clics, 443 llegan a la landing y 0 envían el formulario. La página carga y el formulario funciona (probado el 23 nov).", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Lo que creemos", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "Optimizar por visitas trae gente que hace clic, no gente que compra. Además, la landing pide mucho a un desconocido.", options: {} },
], { x: 6.4, y: 1.3, w: 2.95, h: 3.25, fontSize: 11, color: C.text1, valign: "top", objectName: "Lead body" });
s.addNotes("* El lead del 17 nov era falso. Fuente: Meta Marketing API y GHL (envíos de formulario sin pruebas TEST 52–56).");

// ---------- 5. Ads ----------
pres.addSection({ title: "Anuncios" });
s = slide("CONTENT", "Anuncios");
s.addText("Anuncios de leads", { placeholder: "title" });
[["SameWork-Entrepreneurs-60-less-Nov19", "Emprend. · Same work", "$141.53 · 266 visitas · $0.53"],
 ["BF-Healthcare-Get-started-free-LPV-Nov19", "Salud · Black Friday", "$120.42 · 159 visitas · $0.76"],
 ["SameWork-Healthcare-60-less-Nov19", "Salud · Same work", "$20.17 · 18 visitas · $1.12"],
 ["BF-Entrepreneurs-Get-started-free-LPV-Nov19", "Emprend. · Black Friday", "$0.24 · Meta casi no lo mostró"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.45 + i * 2.3, h = 3.05, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (2.1 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x, y: 4.15, w: 2.1, h: 0.3, fontSize: 11, bold: true, color: C.text2, align: "center", objectName: `Ad name ${i + 1}` });
    T(s, sub, { x, y: 4.45, w: 2.1, h: 0.4, fontSize: 9, color: C.accent6, align: "center", objectName: `Ad sub ${i + 1}` });
  });
T(s, "Ninguno trajo leads. \"Same work. 60% less.\" es el que más visitas trae: el ahorro llama la atención.", { x: 0.5, y: 4.85, w: 9, h: 0.3, fontSize: 9, italic: true, color: C.accent6, objectName: "Ads note" });

// ---------- 6. What we did ----------
pres.addSection({ title: "Qué hicimos" });
s = slide("CONTENT", "Qué hicimos");
s.addText("Semana", { placeholder: "title" });
const events = [
  ["24 nov", "Reunión", "Plan de año nuevo: formulario en Meta, copy simple, HIPAA al frente, Canadá."],
  ["25 nov", "HIPAA al frente", "Landings de salud con el titular HIPAA-trained arriba."],
  ["26 nov", "Correos y citas", "10 correos con el estilo de Orchid. Página de citas del newsletter. Sin datos personales a Meta."],
  ["27 nov", "Newsletter", "Salió a las 8 am: 0 citas. Las 212 visitas de esa hora parecen robots de correo."],
  ["27 nov", "Plan diciembre", "Estructura de la campaña nueva enviada para aprobar."],
];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 1.86, w: 8.4, h: 0, line: { color: C.accent3, width: 2 }, objectName: "Timeline line" });
events.forEach(([d, head, body], i) => {
  const x = 0.5 + i * 1.84;
  dot(s, x + 0.1, 1.65, String(i + 1), `Timeline dot ${i + 1}`, i === 4 ? C.accent1 : C.text2, i === 4 ? C.text2 : C.background1);
  T(s, d, { x, y: 2.25, w: 1.7, h: 0.35, fontSize: 13, bold: true, color: C.accent3, objectName: `Timeline date ${i + 1}` });
  T(s, head, { x, y: 2.6, w: 1.7, h: 0.45, fontSize: 15, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Timeline head ${i + 1}` });
  T(s, body, { x, y: 3.1, w: 1.7, h: 1.8, fontSize: 10.5, color: C.text1, valign: "top", objectName: `Timeline body ${i + 1}` });
});
s.addNotes("El dato real de clics del newsletter está en el informe de Mailchimp (clics únicos por enlace).");

// ---------- 7. December ----------
pres.addSection({ title: "Próximos pasos" });
s = slide("CONTENT", "Próximos pasos");
s.addText("Diciembre", { placeholder: "title" });
const plan = [
  ["Campaña nueva", "Por vertical: landing contra formulario dentro de Meta. Copy simple, \"Start now\", HIPAA al frente en salud. Optimiza por lead, no por visita."],
  ["Landings", "Black Friday hasta el 1 dic a las 11:59 pm ET. El 2 dic pasan a año nuevo."],
  ["Decisiones de Orchid", "1. Oferta desde el 2 dic.\n2. Presupuesto: $1,000 o $2,000.\n3. ¿Canadá en salud?"],
];
plan.forEach(([head, body], i) => {
  const x = 0.5 + i * 3.07;
  card(s, x, 1.2, 2.86, 3.3, `Plan card ${i + 1}`, i === 2 ? "FDF3D6" : C.background2);
  dot(s, x + 0.25, 1.45, String(i + 1), `Plan dot ${i + 1}`, C.text2, C.background1, 0.5);
  T(s, head, { x: x + 0.25, y: 2.15, w: 2.4, h: 0.6, fontSize: 17, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Plan head ${i + 1}` });
  T(s, body, { x: x + 0.25, y: 2.8, w: 2.4, h: 1.6, fontSize: 12.5, color: C.text1, valign: "top", objectName: `Plan body ${i + 1}` });
});
T(s, "Primera revisión con datos: lunes 7 dic. Decisión de escalar o cambiar: lunes 14 dic.", { x: 0.5, y: 4.7, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.text2, objectName: "Plan note" });
s.addNotes("Detalle en el documento 'Campaña de leads Año Nuevo · estructura para aprobar'.");

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
