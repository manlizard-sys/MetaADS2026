// Builds the owner deck (PowerPoint) for the week of 2026-11-30 to 2026-12-06 (delivered 2026-12-08). Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Informe_Meta_Ads_Orchid_2026-12-07.pptx";
const IMG = "/home/user/MetaADS2026/build/reports/previews/2026-12-08/";
const SIZE = { // px of each image, to keep aspect ratio
  "v2-Entrepreneurs-get-help": [640, 1262], "v2-Realtors-40k-less": [640, 1262], "v2-Finance-save-40k": [640, 1302], "v2-Accounting-save-40k": [640, 1302], "Healthcare-40k-less": [640, 1302],
  "Hanukkah-A-8-tasks": [640, 1302], "Hanukkah-B-Take-all-eight": [640, 1262], "Hanukkah-C-Carrusel": [640, 1102],
  "reloj-arena": [640, 1302], "gift-time": [640, 1302], "new-year-resolution": [640, 1296],
  "form_v3_intro": [576, 1248], "form_v3_jobseeker_end": [576, 1248], "lp_book-a-call": [1170, 1992],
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
pres.title = "Informe Meta Ads Orchid – Semana del 30 nov al 6 dic";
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
const FOOT = { text: "Orchid · Informe Meta Ads · Semana 30 nov – 6 dic 2026", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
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
  { text: "Semana del 30 nov al 6 dic 2026", options: { breakLine: true } },
  { text: "Campaña de leads de diciembre · Dirección de Orchid · 8 dic 2026", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Summary ----------
s = slide("CONTENT", "Resumen");
s.addText("Resumen", { placeholder: "title" });
[["$402.59", "Inversión", "Diciembre: $361.65 de $1,800"], ["9", "Leads en Meta", "7 buscaban empleo"], ["1", "Lead calificado", "Alex · confirmado por llamada"]]
  .forEach(([big, label, sub], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.25, 2.86, 2.15, `Stat card ${i + 1}`);
    T(s, big, { x: x + 0.25, y: 1.45, w: 2.4, h: 0.95, fontSize: 44, bold: true, color: i === 2 ? C.accent4 : C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1}` });
    T(s, label, { x: x + 0.25, y: 2.45, w: 2.4, h: 0.35, fontSize: 15, bold: true, color: C.text1, objectName: `Stat label ${i + 1}` });
    T(s, sub, { x: x + 0.25, y: 2.8, w: 2.4, h: 0.45, fontSize: 11, color: C.accent6, objectName: `Stat note ${i + 1}` });
  });
T(s, [
  { text: "Volvieron los leads (0 la semana anterior), pero casi todos buscaban empleo. ", options: { bold: true } },
  { text: "Ajustamos el formulario dos veces; desde el 4 dic quien busca empleo ya no puede dejar sus datos. El único lead bueno vino de la prueba de Hanukkah, que costó $100 en la semana. Costo por lead calificado: $402.59." },
], { x: 0.5, y: 3.7, w: 9, h: 1.1, fontSize: 13, color: C.text1, valign: "top", objectName: "Summary" });
s.addNotes("Lead calificado = respondió 'I want to hire.' y ventas lo confirmó por llamada. Dick también respondió 'I want to hire.' pero Andrea confirmó que era falso.");

// ---------- 3. Numbers ----------
pres.addSection({ title: "Resultados" });
s = slide("CONTENT", "Resultados");
s.addText("Números", { placeholder: "title" });
s.addTable(tb([
  ["Toda la cuenta", "23 – 29 nov", "30 nov – 6 dic"],
  ["Inversión", "$345.65", "$402.59"],
  ["Impresiones", "23,594", "8,801"],
  ["Clics en el enlace", "649", "239"],
  ["Leads en Meta", "0", "9"],
  ["Buscaban empleo", "0", "7"],
  ["Querían contratar", "0", "2"],
  ["Calificados (por llamada)", "0", "1"],
  ["Llamadas agendadas", "0", "0"],
  ["Costo por lead calificado", "–", "$402.59"],
], { "4,2": HEX.accent4, "5,2": HEX.accent5, "7,2": HEX.accent4, "8,2": HEX.accent5 }),
{ x: 0.5, y: 1.1, w: 5.4, colW: [2.6, 1.3, 1.5], rowH: 0.36, fontSize: 12, ...TBL, objectName: "Numbers table" });
card(s, 6.2, 1.1, 3.3, 3.65, "Numbers card");
T(s, [
  { text: "Menos gente, más cara", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "Pasamos de buscar visitas a buscar dueños de negocio con un formulario dentro de Meta. Llegamos a menos personas y cada impresión cuesta más ($45.74 por mil, antes $14.65), pero ahora sí entran leads.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Llamadas", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "Dos personas que buscaban empleo agendaron y cancelaron. Ningún dueño agendó todavía.", options: {} },
], { x: 6.4, y: 1.25, w: 2.95, h: 3.4, fontSize: 11, color: C.text1, valign: "top", objectName: "Numbers body" });
s.addNotes("Clics de la semana anterior: CTR 2.75% sobre 23,594 impresiones. Fuente: Meta Marketing API (weekly_report.py) y GHL. Sin pruebas TEST.");

// ---------- 4. Campaigns ----------
s = slide("CONTENT", "Resultados");
s.addText("Campañas", { placeholder: "title" });
s.addTable(left(tb([
  ["", "Leads v1", "Leads v2", "Hanukkah", "Interacción", "Cierre nov."],
  ["Fechas", "2 – 3 dic", "3 dic →", "3 – 12 dic", "2 dic →", "30 nov – 1 dic"],
  ["Inversión", "$39.73", "$190.35", "$100.01", "$26.68", "$45.82"],
  ["Personas alcanzadas", "553", "1,522", "552", "1,695", "–"],
  ["Leads en Meta", "6", "2", "1", "–", "0"],
  ["Calificados", "0", "0", "1", "–", "0"],
  ["Otro resultado", "6 buscaban empleo", "1 empleo · 1 falso", "+1 consulta por Messenger", "455 reacciones · 8 comentarios", "Black Friday terminó"],
  ["Estado", "Pausada", "Activa · $35/día", "Activa · $35/día", "Activa · $6/día", "Terminada"],
], { "5,3": HEX.accent4, "4,1": HEX.accent5 }), [1, 2, 3, 4, 5]),
{ x: 0.5, y: 1.15, w: 9, colW: [1.6, 1.35, 1.45, 1.55, 1.65, 1.4], rowH: 0.42, fontSize: 10.5, ...TBL, objectName: "Campaign table" });
T(s, "v1, v2 y Hanukkah son conjuntos de la misma campaña de leads (formulario dentro de Meta). Cierre nov. = campañas de Black Friday, salud, emprendedores, Instagram, video y retargeting que terminaron el 1 dic.",
  { x: 0.5, y: 4.65, w: 9, h: 0.5, fontSize: 9, italic: true, color: C.accent6, valign: "top", objectName: "Campaign note" });

// ---------- 5. Leads ----------
s = slide("CONTENT", "Resultados");
s.addText("Leads", { placeholder: "title" });
s.addTable(left(tb([
  ["Día", "Lead", "Anuncio", "Respuesta", "Resultado"],
  ["2 dic", "6 personas", "v1 · Salud y Realtors", "Busco empleo", "Descartados"],
  ["4 dic", "Leticia", "v2 · Salud", "Busco empleo", "Descartada (agendó y canceló 3 veces)"],
  ["4 dic", "Alex · Chicago", "Hanukkah · B", "Quiero contratar", "Bueno: ONG, empezar en 1 – 3 meses"],
  ["4 dic", "Dick", "v2 · Emprendedores", "Quiero contratar", "Falso (negocio: \"H\")"],
  ["6 dic", "Ignacio", "Hanukkah (Messenger)", "\"What are your prices?\"", "Respondido; falta su email o teléfono"],
], { "3,4": HEX.accent4, "4,4": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.15, w: 9, colW: [0.7, 1.45, 1.9, 1.75, 3.2], rowH: 0.45, fontSize: 11, ...TBL, objectName: "Leads table" });
card(s, 0.5, 4.0, 9, 0.85, "Leads card");
T(s, [
  { text: "Seguimiento: ", options: { bold: true, color: HEX.dk2 } },
  { text: "Andrea llamó a Alex y a Dick, pero sus oportunidades siguen en \"Nuevo Lead\" en GHL. Mientras no se actualicen, Meta no sabe cuál lead fue bueno. Además, los SMS no llegan: el número de GHL no tiene el registro A2P." },
], { x: 0.7, y: 4.05, w: 8.6, h: 0.75, fontSize: 11, color: C.text1, valign: "middle", objectName: "Leads followup" });
s.addNotes("Fuente: GHL, contactos del 30 nov al 6 dic (hora de Nueva York), sin pruebas. El 8 dic entró Sabita (v2 · Finance): dice tener una consulta de salud pero no aparece en el registro NPI; va en el informe de la próxima semana.");

// ---------- 6. Form ----------
pres.addSection({ title: "Cambios" });
s = slide("CONTENT", "Cambios");
s.addText("Formulario", { placeholder: "title" });
[["form_v3_intro", "Primera pregunta"], ["form_v3_jobseeker_end", "Final para quien busca empleo"]].forEach(([file, cap], i) => {
  const x = 6.0 + i * 1.8;
  const w = capture(s, file, x, 1.05, 3.4, `Form ${cap}`);
  T(s, cap, { x: x - 0.1, y: 4.5, w: w + 0.2, h: 0.4, fontSize: 9, color: C.accent6, align: "center", objectName: `Form cap ${i + 1}` });
});
[["v1 · 2 dic", "Formulario abierto a todos. Los 6 leads buscaban empleo."],
 ["v2 · 3 dic", "\"Not a job post\" en el anuncio y en el formulario, y audiencia de dueños y cargos. Aun así entró 1 que buscaba empleo."],
 ["v3 · 4 dic", "Lógica condicional: si responde \"I'm looking for a job.\", el formulario se cierra sin pedir datos y lo manda a las vacantes de Orchid. No cuenta como lead. Probado en Instagram."]]
  .forEach(([head, body], i) => {
    const y = 1.1 + i * 1.18;
    dot(s, 0.5, y + 0.05, String(i + 1), `Form dot ${i + 1}`, i === 2 ? C.accent1 : C.text2, i === 2 ? C.text2 : C.background1);
    T(s, head, { x: 1.1, y, w: 4.5, h: 0.35, fontSize: 15, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Form head ${i + 1}` });
    T(s, body, { x: 1.1, y: y + 0.36, w: 4.5, h: 0.75, fontSize: 11, color: C.text1, valign: "top", objectName: `Form body ${i + 1}` });
  });

// ---------- 7. Ads v2 ----------
pres.addSection({ title: "Anuncios" });
s = slide("CONTENT", "Anuncios");
s.addText("Anuncios v2", { placeholder: "title" });
[["v2-Entrepreneurs-get-help", "Emprendedores", "$9.21 · 1 lead (falso)"],
 ["Healthcare-40k-less", "Salud · pausado 5 dic", "$102.29 · 1 lead (empleo)"],
 ["v2-Realtors-40k-less", "Realtors", "$17.39 · 0 leads"],
 ["v2-Finance-save-40k", "Finanzas", "$4.73 · 0 leads"],
 ["v2-Accounting-save-40k", "Contabilidad", "$56.73 · 0 leads"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.86, h = 2.95, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.7 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x: x - 0.05, y: 4.05, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad v2 name ${i + 1}` });
    T(s, sub, { x: x - 0.05, y: 4.35, w: 1.8, h: 0.35, fontSize: 9, color: C.accent6, align: "center", objectName: `Ad v2 sub ${i + 1}` });
  });
T(s, "Meta le dio a Salud el 54% del gasto sin traer un lead bueno; lo pausamos y bajamos la v2 de $55 a $35 al día. La captura de Salud es la del mismo anuncio en la v1.", { x: 0.5, y: 4.8, w: 9, h: 0.35, fontSize: 9, italic: true, color: C.accent6, objectName: "Ads v2 note" });

// ---------- 8. Hanukkah ----------
s = slide("CONTENT", "Anuncios");
s.addText("Hanukkah", { placeholder: "title" });
[["Hanukkah-A-8-tasks", "A · 8 tasks", "$15.54 · 0 leads"],
 ["Hanukkah-B-Take-all-eight", "B · Take all eight", "$72.02 · 1 lead bueno"],
 ["Hanukkah-C-Carrusel", "C · Carrusel", "$12.45 · 0 leads"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.95, h = 3.0, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.8 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x, y: 4.1, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad hk name ${i + 1}` });
    T(s, sub, { x, y: 4.4, w: 1.8, h: 0.35, fontSize: 9, color: i === 1 ? C.accent4 : C.accent6, bold: i === 1, align: "center", objectName: `Ad hk sub ${i + 1}` });
  });
card(s, 6.4, 1.0, 3.1, 3.75, "Hanukkah card");
T(s, [
  { text: "La prueba", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "Creativos de Orchid por Hanukkah (4 – 12 dic). Se muestran por zona: 53 códigos postales de barrios con mucha comunidad judía en EE. UU. y Toronto, solo a dueños y cargos. Meta no permite segmentar por religión.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Resultado", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "$100 en la semana: 1 lead bueno (Alex, Chicago) y 1 consulta de precios por Messenger. Desde el 5 dic subió de $15 a $35 al día.", options: {} },
], { x: 6.6, y: 1.15, w: 2.75, h: 3.5, fontSize: 10.5, color: C.text1, valign: "top", objectName: "Hanukkah body" });

// ---------- 9. Engagement ----------
s = slide("CONTENT", "Anuncios");
s.addText("Interacción", { placeholder: "title" });
[["reloj-arena", "All we want is time", "$18.81"],
 ["gift-time", "Gift them time", "$6.88"],
 ["new-year-resolution", "New Year's resolution", "$0.99"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.95, h = 3.0, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.8 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x, y: 4.1, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad eng name ${i + 1}` });
    T(s, sub, { x, y: 4.4, w: 1.8, h: 0.35, fontSize: 9, color: C.accent6, align: "center", objectName: `Ad eng sub ${i + 1}` });
  });
card(s, 6.4, 1.0, 3.1, 3.75, "Engagement card");
T(s, [
  { text: "Para qué", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "Que más gente conozca a Orchid y reaccione, para poder volver a mostrarles anuncios después.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Resultado", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "$26.68: 1,695 personas, 455 reacciones y 8 comentarios, a unos $0.06 por reacción. El 3 dic corregimos títulos viejos (\"Black Friday\") que Meta seguía mostrando.", options: {} },
], { x: 6.6, y: 1.15, w: 2.75, h: 3.5, fontSize: 10.5, color: C.text1, valign: "top", objectName: "Engagement body" });

// ---------- 10. Landings ----------
s = slide("CONTENT", "Anuncios");
s.addText("Landings", { placeholder: "title" });
capture(s, "lp_book-a-call", 0.7, 1.0, 3.9, "Landing book-a-call");
T(s, [
  { text: "Agendar llamada", options: { bold: true, color: HEX.dk2, fontSize: 17, breakLine: true } },
  { text: "go.orchidpros.com/book-a-call", options: { hyperlink: { url: "https://go.orchidpros.com/book-a-call" }, color: HEX.accent3, breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Es la única landing activa. Al terminar el formulario dentro de Meta, el lead ve \"Pick a time\" y llega aquí para elegir su llamada de 30 minutos.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Desde el 2 dic ya no tiene Black Friday. Quien busca empleo ya no llega aquí desde el formulario v3.", options: {} },
], { x: 3.4, y: 1.1, w: 6.0, h: 3.6, fontSize: 12, color: C.text1, valign: "top", objectName: "Landing body" });

// ---------- 11. Week ----------
pres.addSection({ title: "Qué hicimos" });
s = slide("CONTENT", "Qué hicimos");
s.addText("Semana", { placeholder: "title" });
const events = [
  ["2 dic", "Lanzamiento", "Campaña de leads con formulario en Meta. Arreglamos anuncios sin imagen y bajamos de 15 a 5."],
  ["3 dic", "v2 y Hanukkah", "v1 pausada (6/6 buscaban empleo). v2 con filtro. Prueba de Hanukkah por zonas."],
  ["3 dic", "Seguimiento", "GHL avisa a Meta cuando un lead avanza en el pipeline. Copys alineados con cada imagen."],
  ["4 dic", "Formulario v3", "Quien busca empleo sale sin dejar datos. Probado y puesto en los 8 anuncios."],
  ["5 dic", "Presupuesto", "Salud pausado en v2. v2 de $55 a $35 y Hanukkah de $15 a $35 al día."],
];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 1.86, w: 8.4, h: 0, line: { color: C.accent3, width: 2 }, objectName: "Timeline line" });
events.forEach(([d, head, body], i) => {
  const x = 0.5 + i * 1.84;
  dot(s, x + 0.1, 1.65, String(i + 1), `Timeline dot ${i + 1}`, i === 3 ? C.accent1 : C.text2, i === 3 ? C.text2 : C.background1);
  T(s, d, { x, y: 2.25, w: 1.7, h: 0.35, fontSize: 13, bold: true, color: C.accent3, objectName: `Timeline date ${i + 1}` });
  T(s, head, { x, y: 2.6, w: 1.7, h: 0.45, fontSize: 15, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Timeline head ${i + 1}` });
  T(s, body, { x, y: 3.1, w: 1.7, h: 1.8, fontSize: 10.5, color: C.text1, valign: "top", objectName: `Timeline body ${i + 1}` });
});
s.addNotes("Detalle de cada cambio en build/CHANGELOG_META.md.");

// ---------- 12. Learnings ----------
s = slide("CONTENT", "Qué hicimos");
s.addText("Aprendizajes", { placeholder: "title" });
[["El formulario atrae buscadores de empleo", "Un anuncio que dice \"bilingual professionals\" lo leen como oferta de trabajo. Sin filtro, el 100% de los leads buscaba empleo."],
 ["La zona funciona mejor que el cargo", "Hanukkah, con zonas + dueños, trajo el único lead bueno con la mitad del gasto de la v2."],
 ["Hay que pedir algo difícil de inventar", "3 de 4 leads que \"querían contratar\" pusieron un nombre o una letra como negocio. Un sitio web filtra mejor."],
 ["Sin registro en GHL, Meta no aprende", "Si las llamadas no se anotan en el pipeline, Meta sigue buscando a cualquiera que llene el formulario."]]
  .forEach(([head, body], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.15 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.4, 1.7, `Learning card ${i + 1}`);
    T(s, head, { x: x + 0.25, y: y + 0.15, w: 3.9, h: 0.5, fontSize: 14, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Learning head ${i + 1}` });
    T(s, body, { x: x + 0.25, y: y + 0.7, w: 3.9, h: 0.9, fontSize: 11, color: C.text1, valign: "top", objectName: `Learning body ${i + 1}` });
  });

// ---------- 13. Plan ----------
pres.addSection({ title: "Próximos pasos" });
s = slide("CONTENT", "Próximos pasos");
s.addText("Plan semanal", { placeholder: "title" });
const plan = [
  ["Formulario v4", "Cambiar \"Business name\" por \"Practice or company website\" obligatorio. Si el miércoles la v2 sigue sin leads buenos, pasarla a la landing."],
  ["Hanukkah", "Sigue a $35/día hasta el 12 dic. Después, versión de todo el año para esas zonas (cobertura en fines de semana y feriados)."],
  ["Seguimiento", "Andrea anota cada llamada en GHL (Calificado o Perdido). Registro A2P para que vuelvan los SMS."],
];
plan.forEach(([head, body], i) => {
  const x = 0.5 + i * 3.07;
  card(s, x, 1.2, 2.86, 3.3, `Plan card ${i + 1}`);
  dot(s, x + 0.25, 1.45, String(i + 1), `Plan dot ${i + 1}`, C.text2, C.background1, 0.5);
  T(s, head, { x: x + 0.25, y: 2.15, w: 2.4, h: 0.6, fontSize: 17, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Plan head ${i + 1}` });
  T(s, body, { x: x + 0.25, y: 2.8, w: 2.4, h: 1.6, fontSize: 12, color: C.text1, valign: "top", objectName: `Plan body ${i + 1}` });
});
T(s, "Próximo informe: lunes 14 dic. Las campañas paran del 21 dic al 1 ene; lo no gastado pasa a enero.", { x: 0.5, y: 4.7, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.text2, objectName: "Plan note" });

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
