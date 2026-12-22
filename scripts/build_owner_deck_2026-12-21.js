// Builds the owner deck (PowerPoint) for the week of 2026-12-14 to 2026-12-20 (delivered 2026-12-22). Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Informe_Meta_Ads_Orchid_2026-12-21.pptx";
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
pres.title = "Informe Meta Ads Orchid – Semana del 14 al 20 dic";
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
const FOOT = { text: "Orchid · Informe Meta Ads · Semana 14 – 20 dic 2026", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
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
  { text: "Semana del 14 al 20 dic 2026", options: { breakLine: true } },
  { text: "Campaña de leads de diciembre · Dirección de Orchid · 22 dic 2026", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Summary ----------
s = slide("CONTENT", "Resumen");
s.addText("Resumen", { placeholder: "title" });
[["$649.37", "Inversión", "Leads $607.79 · Interacción $41.58"], ["6", "Leads en Meta", "Los 6 quieren contratar · 0 buscan empleo"], ["2", "Leads calificados", "Annette (propuesta) y Mario (contador)"]]
  .forEach(([big, label, sub], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.25, 2.86, 2.15, `Stat card ${i + 1}`);
    T(s, big, { x: x + 0.25, y: 1.45, w: 2.4, h: 0.95, fontSize: 44, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1}` });
    T(s, label, { x: x + 0.25, y: 2.45, w: 2.4, h: 0.35, fontSize: 15, bold: true, color: C.text1, objectName: `Stat label ${i + 1}` });
    T(s, sub, { x: x + 0.25, y: 2.8, w: 2.4, h: 0.45, fontSize: 11, color: C.accent6, objectName: `Stat note ${i + 1}` });
  });
T(s, [
  { text: "Mejor que la semana anterior: 2 leads calificados y la primera propuesta del mes. ", options: { bold: true } },
  { text: "Annette (ICON Retail) recibió propuesta el 15 dic y Contadores trajo su primer lead real (Mario, preparador de impuestos en Atlanta), que canceló su llamada del 21 dic y hay que reagendar. 3 de los 6 leads eran de Canadá y fueron descartados. Costo por lead calificado: $324.69." },
], { x: 0.5, y: 3.65, w: 9, h: 1.3, fontSize: 12.5, color: C.text1, valign: "top", objectName: "Summary" });
s.addNotes("Lead calificado = quiere contratar, tiene negocio real y avanzó en GHL (llamada o propuesta). Fuente: Meta Marketing API (weekly_report.py) y GHL, semana 14–20 dic, hora de Nueva York.");

// ---------- 3. Numbers ----------
pres.addSection({ title: "Resultados" });
s = slide("CONTENT", "Resultados");
s.addText("Números", { placeholder: "title" });
s.addTable(tb([
  ["Toda la cuenta", "7 – 13 dic", "14 – 20 dic"],
  ["Inversión", "$664.55", "$649.37"],
  ["Impresiones", "10,771", "10,912"],
  ["CPM (costo por mil)", "$61.70", "$59.51"],
  ["CTR de enlace", "1.13%", "1.01%"],
  ["Leads en Meta", "5", "6"],
  ["Buscaban empleo", "0", "0"],
  ["Calificados", "1", "2"],
  ["Llamadas agendadas", "1 (no se presentó)", "3 (1 hecha)"],
  ["Propuestas enviadas", "0", "1"],
  ["Costo por lead (Meta)", "$132.91", "$108.23"],
], { "7,2": HEX.accent4, "9,2": HEX.accent4, "10,2": HEX.accent4 }),
{ x: 0.5, y: 1.1, w: 5.4, colW: [2.6, 1.4, 1.4], rowH: 0.33, fontSize: 12, ...TBL, objectName: "Numbers table" });
card(s, 6.2, 1.1, 3.3, 3.65, "Numbers card");
T(s, [
  { text: "Canadá no sirvió", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "$192.92 (30% del gasto) se fue a Canadá. De ahí salieron 3 leads y los 3 fueron descartados. Contadores quedó solo en EE. UU. desde el 17 dic.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Seguimiento", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "El SMS automático sigue fallando (falta A2P). Andrea y Josué contactaron a cada lead por Google Voice, email y llamada.", options: {} },
], { x: 6.4, y: 1.25, w: 2.95, h: 3.4, fontSize: 11, color: C.text1, valign: "top", objectName: "Numbers body" });

// ---------- 4. Ad sets ----------
s = slide("CONTENT", "Resultados");
s.addText("Conjuntos", { placeholder: "title" });
s.addTable(left(tb([
  ["", "v2", "Contadores", "Six figure", "Interacción"],
  ["Inversión", "$222.78", "$163.38", "$221.63", "$41.58"],
  ["CPM", "$208", "$42", "$134", "$10"],
  ["Leads en Meta", "5", "1", "0", "–"],
  ["Calificados", "1 (Annette)", "1 (Mario)", "0", "–"],
  ["Costo por lead", "$44.56", "$163.38", "–", "–"],
  ["Mejor anuncio", "Realtors (Annette)", "Entry (Mario)", "Foto (sin leads)", "Reloj de arena"],
  ["Estado", "Terminó 21 dic", "Terminó 21 dic", "Terminó 21 dic", "Activo · ~$6/día"],
], { "4,1": HEX.accent4, "4,2": HEX.accent4, "3,3": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.15, w: 9, colW: [1.6, 1.9, 1.9, 1.8, 1.8], rowH: 0.42, fontSize: 11, ...TBL, objectName: "Adset table" });
T(s, "v2, Contadores y Six figure son conjuntos de la campaña de leads, que se apagó sola el 21 dic a medianoche por la pausa de fin de año. Interacción busca reacciones, no leads, y sigue activa.",
  { x: 0.5, y: 4.65, w: 9, h: 0.5, fontSize: 9, italic: true, color: C.accent6, valign: "top", objectName: "Adset note" });

// ---------- 5. Leads overview ----------
pres.addSection({ title: "Leads" });
s = slide("CONTENT", "Leads");
s.addText("Leads", { placeholder: "title" });
s.addTable(left(tb([
  ["Día", "Lead", "Anuncio", "Negocio", "Estado en GHL"],
  ["14 dic", "Annette", "v2 · Realtors · 40k_less", "ICON Retail Solutions · NY", "Propuesta enviada"],
  ["14 dic", "Paul", "v2 · Finance · save_40k", "Nombre ofensivo · Canadá", "Descartado"],
  ["16 dic", "Imran", "v2 · Finance · save_40k", "Puso su email · Canadá", "Descartado"],
  ["17 dic", "Mario", "Contadores · Entry · Foto", "TMF Services · Atlanta", "Canceló cita 21 dic · reagendar"],
  ["18 dic", "Eric", "v2 · Finance · save_40k", "Salud (sin nombre) · Florida", "Habló con Andrea · espera"],
  ["20 dic", "Ashley", "v2 · Finance · save_40k", "Nombre ofensivo · Canadá", "Agendó 25 dic · probable troll"],
  ["13 dic", "GameOn", "Six figure · Foto (sem. anterior)", "GameOn! Fitness · Baltimore", "19 dic: se ofreció Orchid Hunt"],
  ["13 dic", "Steve", "v2 · Realtors (sem. anterior)", "Contabilidad (sin nombre)", "Descartado · no es serio"],
], { "1,4": HEX.accent4, "4,4": HEX.accent4, "2,4": HEX.accent5, "3,4": HEX.accent5, "8,4": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.1, w: 9, colW: [0.65, 0.85, 2.35, 2.35, 2.8], rowH: 0.38, fontSize: 10, ...TBL, objectName: "Leads table" });
T(s, "Las dos últimas filas son leads de la semana anterior, con su avance. Los datos de contacto completos están en GHL.",
  { x: 0.5, y: 4.65, w: 9, h: 0.4, fontSize: 10, italic: true, color: C.accent6, valign: "top", objectName: "Leads note" });

// ---------- 6-9. Lead cards ----------
function leadSlide(title, file, adName, adSub, rows, story, color) {
  const sl = slide("CONTENT", "Leads");
  sl.addText(title, { placeholder: "title" });
  const h = 3.75, [pw, ph] = SIZE[file], w = h * pw / ph;
  capture(sl, file, 0.6, 1.0, h, `Ad ${adName}`);
  T(sl, adName, { x: 0.3, y: 4.8, w: w + 0.6, h: 0.22, fontSize: 9.5, bold: true, color: C.text2, align: "center", objectName: `${title} ad name` });
  T(sl, adSub, { x: 0.3, y: 5.0, w: w + 0.6, h: 0.22, fontSize: 8.5, color: C.accent6, align: "center", objectName: `${title} ad sub` });
  sl.addTable(left(tb([["Dato", "Valor"], ...rows]), [1]),
    { x: 2.75, y: 1.0, w: 4.0, colW: [1.15, 2.85], rowH: 0.3, fontSize: 9.5, ...TBL, objectName: `${title} table` });
  card(sl, 6.95, 1.0, 2.6, 4.0, `${title} card`, color || C.background2);
  T(sl, story, { x: 7.1, y: 1.1, w: 2.35, h: 3.85, fontSize: 9.5, color: C.text1, valign: "top", objectName: `${title} story` });
  return sl;
}
const P = (head, body) => [{ text: head, options: { bold: true, color: HEX.dk2, fontSize: 11.5, breakLine: true } }, { text: body, options: { breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 5 } }];

leadSlide("Annette", "v2-Realtors-40k-less", "v2 · Realtors · 40k_less", "$59.85 en la semana · 1 lead",
  [["Entró", "Lun 14 dic, 4:50 PM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Other"], ["Empezar", "En los próximos 30 días"],
   ["Negocio", "ICON Retail Solutions (iconretailsolutions.com)"], ["Zona", "Nueva York (tel. 917)"], ["Etapa GHL", "Propuesta enviada"], ["Llamada", "Mar 15 dic, 10 AM ET, con Josué"], ["Propuesta", "Medio tiempo, 20 h/semana · $1,250/mes (nivel Avanzado)"]],
  [...P("Quién es", "Fundadora de una agencia de apoyo en tiendas para marcas de comida y bebida (demos, merchandising, ferias). Unos 2 empleados."),
   ...P("Qué pasó", "Agendó sola. Tras la llamada del 15 dic, Andrea le envió la propuesta por Zoho Sign (pendiente de firma). Quiere empezar a medio tiempo lo antes posible. El 21 dic Josué la llamó para pedir sus SOPs y no contestó."),
   ...P("Siguiente paso", "Conseguir los SOPs, agendar la consulta con Natalia y la firma.")], HEX.lt2);

leadSlide("Mario", "Contadores-Entry-Foto", "Contadores · Entry · Foto", "$72.12 en la semana · 1 lead",
  [["Entró", "Jue 17 dic, 8:09 AM ET"], ["Conjunto", "Contadores (interés Accounting)"], ["Respuesta", "I want to hire."], ["Tipo", "Accounting, bookkeeping or tax"], ["Empezar", "En los próximos 30 días"],
   ["Negocio", "TMF Services"], ["Zona", "Atlanta, GA (tel. 470)"], ["Email", "gmail"], ["Etapa GHL", "Llamada agendada"], ["Cita", "Lun 21 dic, 11:30 AM · canceló a las 11:16 AM"]],
  [...P("Quién es", "Preparador de impuestos registrado ante el IRS en Atlanta, asociado a TMF Services. Es el primer lead real del conjunto Contadores."),
   ...P("Qué pasó", "Agendó 2 minutos después de llenar el formulario. Andrea le confirmó la cita por Google Voice el 17 dic. El 21 dic la canceló 14 minutos antes, sin motivo, y no contestó la llamada."),
   ...P("Siguiente paso", "Ya se le enviaron email y SMS para reagendar. Buena oportunidad para enero, en plena temporada de impuestos.")]);

leadSlide("Eric", "v2-Finance-save-40k", "v2 · Finance · save_40k", "$136.78 en la semana · 4 leads",
  [["Entró", "Vie 18 dic, 7:14 AM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Healthcare practice"], ["Empezar", "En los próximos 30 días"],
   ["Negocio", "\"Jj\" (sin nombre real)"], ["Zona", "West Palm Beach, FL (tel. 561)"], ["Email", "yahoo"], ["Etapa GHL", "Nuevo lead"], ["Cita", "No"]],
  [...P("Quién es", "Dice ser emprendedor con varios negocios. No dio el nombre de su consultorio ni su web."),
   ...P("Qué pasó", "Andrea le escribió por Google Voice el 18 dic y hablaron. Él va a coordinar con su asistente para agendar una reunión. Andrea le envió un email el 19 dic."),
   ...P("Siguiente paso", "Seguimiento el 22 dic. Encaje incierto hasta saber qué negocio tiene.")]);

// Discarded leads
s = slide("CONTENT", "Leads");
s.addText("Descartados", { placeholder: "title" });
{
  const h = 3.75, [pw, ph] = SIZE["v2-Finance-save-40k"], w = h * pw / ph;
  capture(s, "v2-Finance-save-40k", 0.6, 1.0, h, "Ad v2 Finance");
  T(s, "v2 · Finance · save_40k", { x: 0.3, y: 4.8, w: w + 0.6, h: 0.22, fontSize: 9.5, bold: true, color: C.text2, align: "center", objectName: "Desc ad name" });
  T(s, "Los 3 vinieron de este anuncio", { x: 0.3, y: 5.0, w: w + 0.6, h: 0.22, fontSize: 8.5, color: C.accent6, align: "center", objectName: "Desc ad sub" });
}
s.addTable(left(tb([
  ["Lead", "Entró", "Respuestas", "Señales", "Estado"],
  ["Paul", "Lun 14 dic, 7:13 PM", "Construcción · 30 días", "Nombre de negocio ofensivo · Ontario (905) · no contesta", "Descartado"],
  ["Imran", "Mié 16 dic, 5:53 AM", "Salud · 30 días", "Puso su email como negocio · Ontario (705)", "Descartado"],
  ["Ashley", "Dom 20 dic, 7:31 AM", "Bienes raíces · 30 días", "Nombre de negocio ofensivo · Ontario (289)", "Agendó 25 dic · Andrea pidió confirmar"],
], { "1,4": HEX.accent5, "2,4": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 2.75, y: 1.0, w: 6.8, colW: [0.75, 1.3, 1.35, 2.2, 1.2], rowH: 0.55, fontSize: 9.5, ...TBL, objectName: "Desc table" });
T(s, [
  { text: "Patrón común", options: { bold: true, color: HEX.dk2, fontSize: 12, breakLine: true } },
  { text: "Los 3 son de Canadá, no dieron un negocio real y eligieron \"en los próximos 30 días\". Responder eso no basta: el formulario v4 pedirá la web de la empresa, y 2027 queda solo en EE. UU.", options: {} },
], { x: 2.75, y: 3.4, w: 6.8, h: 1.4, fontSize: 11, color: C.text1, valign: "top", objectName: "Desc note" });

// ---------- Ads: Contadores ----------
pres.addSection({ title: "Anuncios" });
s = slide("CONTENT", "Anuncios");
s.addText("Contadores", { placeholder: "title" });
[["Contadores-Entry-Foto", "Entry $13.70/h", "$72.12 · 1 lead (Mario)"],
 ["Contadores-Intermedio-Foto", "Intermedio $20/h", "$4.15 · 0 leads"],
 ["Contadores-Avanzado-Foto", "Avanzado $25.60/h", "$72.02 · 0 leads"],
 ["Contadores-Save-30-000", "Save $30,000+", "$12.06 · 0 leads"],
 ["Contadores-Carrusel-niveles", "Carrusel niveles", "$3.03 · 0 leads"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.86, h = 2.85, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.7 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x: x - 0.05, y: 3.95, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad ct name ${i + 1}` });
    T(s, sub, { x: x - 0.05, y: 4.25, w: 1.8, h: 0.3, fontSize: 9, color: i === 0 ? C.accent4 : C.accent6, bold: i === 0, align: "center", objectName: `Ad ct sub ${i + 1}` });
  });
T(s, "$163.38 y 1 lead real. El 14 dic pasó al interés \"Accounting\" y el 17 dic quedó solo en EE. UU. (antes, el 61% del gasto iba a Canadá). Los anuncios generan clics (CTR alto); para enero falta un formulario propio para contadores.",
  { x: 0.5, y: 4.6, w: 9, h: 0.55, fontSize: 9.5, italic: true, color: C.accent6, objectName: "Contadores note" });

// ---------- Ads: Six figure + v2 ----------
s = slide("CONTENT", "Anuncios");
s.addText("Six figure y v2", { placeholder: "title" });
[["Six-figure-Foto", "Six figure · Foto", "$174.48 · 0 leads"],
 ["Six-figure-Texto", "Six figure · Texto", "$47.15 · 0 leads"],
 ["v2-Realtors-40k-less", "v2 · Realtors", "$59.85 · 1 (Annette)"],
 ["v2-Finance-save-40k", "v2 · Finance", "$136.78 · 4 (3 descartados)"],
 ["v2-Entrepreneurs-get-help", "v2 · Entrepreneurs", "$26.15 · 0 leads"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.86, h = 2.85, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.7 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x: x - 0.05, y: 3.95, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad sf name ${i + 1}` });
    T(s, sub, { x: x - 0.05, y: 4.25, w: 1.8, h: 0.3, fontSize: 9, color: i === 2 ? C.accent4 : (i === 0 ? C.accent5 : C.accent6), bold: i === 2, align: "center", objectName: `Ad sf sub ${i + 1}` });
  });
T(s, "Six figure gastó $221.63 sin leads (su único lead fue GameOn, el 13 dic). v2 · Realtors sigue siendo el anuncio que trae dueños reales. v2 · Finance trae volumen pero no calidad.",
  { x: 0.5, y: 4.6, w: 9, h: 0.55, fontSize: 9.5, italic: true, color: C.accent6, objectName: "SF note" });

// ---------- Landings ----------
s = slide("CONTENT", "Anuncios");
s.addText("Landings", { placeholder: "title" });
s.addImage({ path: LP, x: 0.7, y: 1.0, w: 3.9 * 1170 / 1992, h: 3.9, objectName: "Landing book-a-call", altText: "Landing book-a-call" });
T(s, [
  { text: "Agendar llamada", options: { bold: true, color: HEX.dk2, fontSize: 17, breakLine: true } },
  { text: "go.orchidpros.com/book-a-call", options: { hyperlink: { url: "https://go.orchidpros.com/book-a-call" }, color: HEX.accent3, breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Es la única landing activa. Al terminar el formulario de Meta, el lead ve \"Pick a time\" y llega aquí. Esta semana agendaron desde aquí Annette, Mario y Ashley.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "El enlace de la bio de Instagram todavía lleva a una landing vieja que no filtra a quienes buscan empleo: hay que cambiarlo a esta.", options: {} },
], { x: 3.4, y: 1.1, w: 6.0, h: 3.6, fontSize: 12, color: C.text1, valign: "top", objectName: "Landing body" });

// ---------- Week ----------
pres.addSection({ title: "Qué hicimos" });
s = slide("CONTENT", "Qué hicimos");
s.addText("Semana", { placeholder: "title" });
const events = [
  ["14 dic", "Cuenta", "Se pagó el saldo pendiente que bloqueaba la cuenta. Contadores pasa al interés \"Accounting\"."],
  ["15 dic", "Annette", "Llamada con Josué y propuesta enviada por Zoho Sign: la primera del mes."],
  ["16 dic", "Estrategia 2027", "Plan de Meta ($1,500/mes) y Google Ads ($300–500/mes) para revisar en comité."],
  ["17 dic", "Contadores", "Solo EE. UU.: el 61% del gasto se iba a Canadá. Ese mismo día llegó Mario."],
  ["21 dic", "Pausa", "La campaña de leads se apagó sola a medianoche hasta el 1 ene. Interacción sigue activa."],
];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 1.86, w: 8.4, h: 0, line: { color: C.accent3, width: 2 }, objectName: "Timeline line" });
events.forEach(([d, head, body], i) => {
  const x = 0.5 + i * 1.84;
  dot(s, x + 0.1, 1.65, String(i + 1), `Timeline dot ${i + 1}`, i === 1 ? C.accent1 : C.text2, i === 1 ? C.text2 : C.background1);
  T(s, d, { x, y: 2.25, w: 1.7, h: 0.35, fontSize: 13, bold: true, color: C.accent3, objectName: `Timeline date ${i + 1}` });
  T(s, head, { x, y: 2.6, w: 1.7, h: 0.55, fontSize: 14, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Timeline head ${i + 1}` });
  T(s, body, { x, y: 3.2, w: 1.7, h: 1.8, fontSize: 10.5, color: C.text1, valign: "top", objectName: `Timeline body ${i + 1}` });
});
s.addNotes("Detalle de cada cambio en build/CHANGELOG_META.md.");

// ---------- Learnings ----------
s = slide("CONTENT", "Qué hicimos");
s.addText("Aprendizajes", { placeholder: "title" });
[["Canadá no trae negocio", "$192.92 (30% del gasto) y 3 leads de Canadá, los 3 descartados. En 2027, solo EE. UU."],
 ["Contadores empieza a funcionar", "Con \"Accounting\" y solo EE. UU. llegó Mario, un preparador de impuestos real. Antes: $119 sin leads."],
 ["Un anuncio con volumen no es un buen anuncio", "v2 · Finance trajo 4 de los 6 leads, pero ninguno útil todavía. v2 · Realtors trajo a Annette."],
 ["Six figure se apagó", "$221.63 sin leads esta semana. Si vuelve en enero, con imagen y texto nuevos."]]
  .forEach(([head, body], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.15 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.4, 1.7, `Learning card ${i + 1}`);
    T(s, head, { x: x + 0.25, y: y + 0.15, w: 3.9, h: 0.5, fontSize: 14, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Learning head ${i + 1}` });
    T(s, body, { x: x + 0.25, y: y + 0.7, w: 3.9, h: 0.9, fontSize: 11, color: C.text1, valign: "top", objectName: `Learning body ${i + 1}` });
  });

// ---------- Plan ----------
pres.addSection({ title: "Próximos pasos" });
s = slide("CONTENT", "Próximos pasos");
s.addText("Plan semanal", { placeholder: "title" });
[["Cerrar a Annette", "SOPs, consulta con Natalia y firma de la propuesta. Reagendar a Mario para enero."],
 ["Comité 2027", "Aprobar presupuesto de Meta y Google, registro A2P y responsables del seguimiento."],
 ["Relanzar el 2 ene", "Solo EE. UU., formulario v4 con la web de la empresa y formulario propio para contadores."]]
  .forEach(([head, body], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.2, 2.86, 3.3, `Plan card ${i + 1}`);
    dot(s, x + 0.25, 1.45, String(i + 1), `Plan dot ${i + 1}`, C.text2, C.background1, 0.5);
    T(s, head, { x: x + 0.25, y: 2.15, w: 2.4, h: 0.6, fontSize: 17, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Plan head ${i + 1}` });
    T(s, body, { x: x + 0.25, y: 2.8, w: 2.4, h: 1.6, fontSize: 12, color: C.text1, valign: "top", objectName: `Plan body ${i + 1}` });
  });
T(s, "Campañas de leads en pausa hasta el 1 ene. Próximo informe: lunes 4 ene (semana del 28 dic al 3 ene).", { x: 0.5, y: 4.7, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.text2, objectName: "Plan note" });

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
