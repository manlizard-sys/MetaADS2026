// Builds the owner deck (PowerPoint) for the week of 2026-12-07 to 2026-12-13 (delivered 2026-12-14). Run with NODE_PATH pointing to a node_modules that has pptxgenjs.
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/91214b57-4729-489d-a491-f28c7fe5eb8b_230bf34e-5a4e-4f30-a11c-45835a5a2a37/pptx/scripts/apply_theme.js");

const OUT = "/home/user/MetaADS2026/build/reports/informes/Informe_Meta_Ads_Orchid_2026-12-14.pptx";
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
pres.title = "Informe Meta Ads Orchid – Semana del 7 al 13 dic";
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
const FOOT = { text: "Orchid · Informe Meta Ads · Semana 7 – 13 dic 2026", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.accent6, margin: 0 } };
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
  { text: "Semana del 7 al 13 dic 2026", options: { breakLine: true } },
  { text: "Campaña de leads de diciembre · Dirección de Orchid · 14 dic 2026", options: { fontSize: 14, color: C.background1 } },
], { placeholder: "body" });

// ---------- 2. Summary ----------
s = slide("CONTENT", "Resumen");
s.addText("Resumen", { placeholder: "title" });
[["$664.55", "Inversión", "Leads $622.75 · Interacción $41.80"], ["5", "Leads en Meta", "Los 5 quieren contratar · 0 buscan empleo"], ["1", "Lead calificado", "GameOn Fitness · habló con Josue"]]
  .forEach(([big, label, sub], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.25, 2.86, 2.15, `Stat card ${i + 1}`);
    T(s, big, { x: x + 0.25, y: 1.45, w: 2.4, h: 0.95, fontSize: 44, bold: true, color: C.text2, fontFace: THEME.headFontFace, objectName: `Stat ${i + 1}` });
    T(s, label, { x: x + 0.25, y: 2.45, w: 2.4, h: 0.35, fontSize: 15, bold: true, color: C.text1, objectName: `Stat label ${i + 1}` });
    T(s, sub, { x: x + 0.25, y: 2.8, w: 2.4, h: 0.45, fontSize: 11, color: C.accent6, objectName: `Stat note ${i + 1}` });
  });
T(s, [
  { text: "El filtro funcionó: por primera vez ningún lead buscaba empleo. ", options: { bold: true } },
  { text: "Pero cada lead salió caro ($124.55 en la campaña de leads; la semana anterior $44.73), porque mostrar anuncios a dueños y cargos en diciembre cuesta $107 por mil. De los 5: 1 calificado (GameOn), 1 agendó y no se presentó, 2 con teléfono inválido y 1 que no contesta. El lunes 14 entró otra que ya agendó para el 15 dic." },
], { x: 0.5, y: 3.65, w: 9, h: 1.3, fontSize: 12.5, color: C.text1, valign: "top", objectName: "Summary" });
s.addNotes("Lead calificado = respondió 'I want to hire.' y su etapa en GHL es Calificado. Fuente: Meta Marketing API (weekly_report.py) y GHL, semana 7–13 dic, hora de Nueva York.");

// ---------- 3. Numbers ----------
pres.addSection({ title: "Resultados" });
s = slide("CONTENT", "Resultados");
s.addText("Números", { placeholder: "title" });
s.addTable(tb([
  ["Toda la cuenta", "30 nov – 6 dic", "7 – 13 dic"],
  ["Inversión", "$402.59", "$664.55"],
  ["Impresiones", "8,801", "10,771"],
  ["CPM (costo por mil)", "$45.74", "$61.70"],
  ["CTR (clics / impresiones)", "2.72%", "1.13%"],
  ["Leads en Meta", "9", "5"],
  ["Buscaban empleo", "7", "0"],
  ["Querían contratar", "2", "5"],
  ["Calificados", "0", "1"],
  ["Llamadas agendadas", "0", "1 (no se presentó)"],
  ["Costo por lead (Meta)", "$44.73", "$132.91"],
], { "6,2": HEX.accent4, "8,2": HEX.accent4, "10,2": HEX.accent5 }),
{ x: 0.5, y: 1.1, w: 5.4, colW: [2.6, 1.3, 1.5], rowH: 0.33, fontSize: 12, ...TBL, objectName: "Numbers table" });
card(s, 6.2, 1.1, 3.3, 3.65, "Numbers card");
T(s, [
  { text: "Mejor calidad, más caro", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "El formulario v3 sacó a todos los que buscaban empleo. Pero llegar a dueños de negocio en diciembre es caro, y Meta frenó el gasto el 11 y 12 dic por falta de resultados.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Seguimiento", options: { bold: true, color: HEX.dk2, fontSize: 15, breakLine: true } },
  { text: "El SMS automático falló en los 5 leads (falta el registro A2P). Andrea los contacta por email, llamada y Google Voice.", options: {} },
], { x: 6.4, y: 1.25, w: 2.95, h: 3.4, fontSize: 11, color: C.text1, valign: "top", objectName: "Numbers body" });

// ---------- 4. Ad sets ----------
s = slide("CONTENT", "Resultados");
s.addText("Conjuntos", { placeholder: "title" });
s.addTable(left(tb([
  ["", "v2", "Hanukkah", "Contadores", "Six figure", "Interacción"],
  ["Fechas", "3 dic →", "3 – 12 dic", "9 dic →", "13 dic →", "2 dic →"],
  ["Inversión", "$252.66", "$193.24", "$119.32", "$57.53", "$41.80"],
  ["Leads en Meta", "3", "1", "0", "1", "–"],
  ["Calificados", "0", "0", "0", "1 (GameOn)", "–"],
  ["Costo por lead", "$84.22", "$193.24", "–", "$57.53", "–"],
  ["Mejor anuncio", "Realtors (agendó)", "A · 8 tasks", "Entry (sin leads)", "Foto", "Reloj de arena"],
  ["Estado", "Activo · $35/día", "Terminado", "Activo · $25/día", "Activo · $35/día", "Activo · $6/día"],
], { "4,4": HEX.accent4, "3,3": HEX.accent5 }), [1, 2, 3, 4, 5]),
{ x: 0.5, y: 1.15, w: 9, colW: [1.45, 1.65, 1.35, 1.6, 1.5, 1.45], rowH: 0.42, fontSize: 10.5, ...TBL, objectName: "Adset table" });
T(s, "v2, Hanukkah, Contadores y Six figure son conjuntos de la misma campaña de leads (formulario dentro de Meta). Hanukkah terminó el 12 dic. Interacción busca reacciones, no leads.",
  { x: 0.5, y: 4.65, w: 9, h: 0.5, fontSize: 9, italic: true, color: C.accent6, valign: "top", objectName: "Adset note" });

// ---------- 5. Leads overview ----------
pres.addSection({ title: "Leads" });
s = slide("CONTENT", "Leads");
s.addText("Leads", { placeholder: "title" });
s.addTable(left(tb([
  ["Día", "Lead", "Anuncio", "Negocio", "Estado en GHL"],
  ["8 dic", "Sabita", "v2 · Finance · save_40k", "Salud (sin nombre real)", "No calificado · teléfono inválido"],
  ["9 dic", "Charlene", "Hanukkah · A · 8 tasks", "Ministerio de danza", "Nuevo lead · no contesta"],
  ["9 dic", "Garry", "v2 · Entrepreneurs · get_help", "\"Pizzaz pizza\" / real estate", "Contactado · teléfono inválido"],
  ["13 dic", "Steve", "v2 · Realtors · 40k_less", "Contabilidad (sin nombre)", "Agendó · no se presentó"],
  ["13 dic", "\"Coach\"", "Six figure · Foto", "GameOn! Fitness · Baltimore", "Calificado · habló con Josue"],
  ["14 dic", "Annette", "v2 · Realtors · 40k_less", "ICON Retail Solutions · NY", "Cita mar 15 dic 10 AM"],
], { "5,4": HEX.accent4, "6,4": HEX.accent4, "1,4": HEX.accent5 }), [1, 2, 3, 4]),
{ x: 0.5, y: 1.15, w: 9, colW: [0.7, 1.05, 2.2, 2.35, 2.7], rowH: 0.43, fontSize: 10.5, ...TBL, objectName: "Leads table" });
T(s, "Annette entró el lunes 14 dic (semana siguiente); va aquí porque ya tiene cita. Los datos de contacto completos están en GHL. Las diapositivas siguientes tienen la ficha de cada lead con el anuncio que vio.",
  { x: 0.5, y: 4.3, w: 9, h: 0.5, fontSize: 10, italic: true, color: C.accent6, valign: "top", objectName: "Leads note" });

// ---------- 6-11. Lead cards ----------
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
}
const P = (head, body) => [{ text: head, options: { bold: true, color: HEX.dk2, fontSize: 11.5, breakLine: true } }, { text: body, options: { breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 5 } }];

leadSlide("GameOn", "Six-figure-Foto", "Six figure · Foto", "$37.15 en la semana · 1 lead",
  [["Entró", "Dom 13 dic, 8:38 AM ET"], ["Conjunto", "Six figure (primer día)"], ["Respuesta", "I want to hire."], ["Tipo", "Other"], ["Empezar", "En los próximos 30 días"],
   ["Negocio", "GameOn! Fitness (gameon-fitness.com)"], ["Zona", "Baltimore, MD (tel. 443)"], ["Email", "Dominio de la empresa"], ["Etapa GHL", "Calificado"], ["Cita", "Llamada con Josue el 14 dic (sin cita en GHL)"]],
  [...P("Quién es", "Dueño de GameOn! Fitness: entrenamiento personal y programas de salud en escuelas de Baltimore. Pide que lo llamen \"Coach\"."),
   ...P("Qué pasó", "Josue habló con él el 14 dic a la 1:30 PM: muy interesado y agradecido. Antes de otra llamada quiere revisar con su asistente ejecutiva un email que explique qué hace Orchid, con precios por nivel."),
   ...P("Siguiente paso", "Enviar ese email el 15 dic y llamar cuando lo hayan revisado.")]);

leadSlide("Steve", "v2-Realtors-40k-less", "v2 · Realtors · 40k_less", "$92.92 en la semana · 1 lead",
  [["Entró", "Sáb 13 dic, 12:21 AM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Accounting, bookkeeping or tax"], ["Empezar", "En 1–3 meses"],
   ["Negocio", "\"hfg and everything I can do that for the\""], ["Zona", "Carolina del Sur (tel. 803)"], ["Email", "gmail"], ["Etapa GHL", "No Show"], ["Cita", "Lun 14 dic, 3 PM · no se presentó"]],
  [...P("Quién es", "Dice tener un negocio de contabilidad, pero el nombre del negocio parece dictado por voz y no se pudo identificar la empresa."),
   ...P("Qué pasó", "Agendó solo, un minuto después de llenar el formulario. Andrea le escribió el 13 y le mandó un SMS por Google Voice el 14. No se presentó a la llamada."),
   ...P("Siguiente paso", "SMS y email para reagendar (falta la aprobación de Andrea).")]);

leadSlide("Annette", "v2-Realtors-40k-less", "v2 · Realtors · 40k_less", "Mismo anuncio que Steve",
  [["Entró", "Lun 14 dic, 4:50 PM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Other"], ["Empezar", "En los próximos 30 días"],
   ["Negocio", "ICON Retail Solutions (iconretailsolutions.com)"], ["Cargo", "Founder · Chief Retail Activator"], ["Zona", "Nueva York / Brooklyn"], ["Etapa GHL", "Llamada agendada"], ["Cita", "Mar 15 dic, 10:00 AM ET (Google Meet)"]],
  [...P("Quién es", "Fundadora de una agencia boutique de apoyo en tiendas para marcas de comida y bebida: demos, merchandising, trabajo de campo y ferias. Unos 2 empleados."),
   ...P("Qué pasó", "Agendó sola. Andrea la llamó (no contestó; es un iPhone real) y le mandó email y SMS de confirmación preguntando qué rol busca."),
   ...P("Siguiente paso", "Llamada del 15 dic. Encaja con un asistente de coordinación y administración.")]);

leadSlide("Garry", "v2-Entrepreneurs-get-help", "v2 · Entrepreneurs · get_help", "$10.94 en la semana · 1 lead",
  [["Entró", "Mié 9 dic, 12:33 PM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Real estate or mortgage"], ["Empezar", "En 1–3 meses"],
   ["Negocio", "\"Pizzaz pizza\" (no aparece en internet)"], ["Zona", "Napanee, Ontario (tel. 613)"], ["Email", "outlook"], ["Etapa GHL", "Contactado"], ["Cita", "No"]],
  [...P("Quién es", "Los datos no cuadran: dice real estate, pero el negocio es una pizzería que no aparece en internet. Es de Canadá."),
   ...P("Qué pasó", "Andrea lo llamó el 9 dic desde 2 líneas sin conectar; el teléfono parece inválido. Le escribió el 9 y el 14 dic pidiendo su mejor número. No ha respondido."),
   ...P("Siguiente paso", "Último seguimiento hacia el 16 dic. Probablemente no es un lead real.")], HEX.lt2);

leadSlide("Charlene", "Hanukkah-A-8-tasks", "Hanukkah · A · 8 tasks", "$118.34 en la semana · 1 lead",
  [["Entró", "Mié 9 dic, 11:59 AM ET"], ["Conjunto", "Hanukkah · zonas"], ["Respuesta", "I want to hire."], ["Tipo", "Other"], ["Empezar", "En 1–3 meses"],
   ["Negocio", "Redeem Dance Ministries – Soldiers On 4 Christ"], ["Zona", "Maryland (tel. 667)"], ["Email", "gmail"], ["Etapa GHL", "Nuevo lead"], ["Cita", "No"]],
  [...P("Quién es", "Un ministerio cristiano de danza, sin web ni registro público. Su número aparece guardado como \"Taste and See Catering\", posiblemente un catering en Maryland."),
   ...P("Qué pasó", "Andrea la llamó el 9 y el 14 dic sin respuesta, y le mandó un SMS el 9. No ha respondido."),
   ...P("Siguiente paso", "Confirmar a qué se dedica. Encaje bajo. Pasar la etapa a Contactado en GHL.")], HEX.lt2);

leadSlide("Sabita", "v2-Finance-save-40k", "v2 · Finance · save_40k", "$58.12 en la semana · 1 lead",
  [["Entró", "Mar 8 dic, 6:33 AM ET"], ["Conjunto", "v2 · Dueños + cargos"], ["Respuesta", "I want to hire."], ["Tipo", "Healthcare practice"], ["Empezar", "En 1–3 meses"],
   ["Negocio", "\"Sabita\" (su propio nombre)"], ["Zona", "Pensilvania (tel. 814)"], ["Email", "icloud"], ["Etapa GHL", "No calificado / Rechazado"], ["Cita", "No"]],
  [...P("Quién es", "Dijo tener una consulta de salud, pero puso su nombre como negocio y no aparece en el registro NPI de proveedores de salud."),
   ...P("Qué pasó", "Josue la llamó el 8 dic y el número parecía inválido; el 14 dic seguía inactivo. Apollo no dio más datos."),
   ...P("Siguiente paso", "Descartada. Solo queda el email.")], HEX.lt2);

// ---------- 12. Contadores ----------
pres.addSection({ title: "Anuncios" });
s = slide("CONTENT", "Anuncios");
s.addText("Contadores", { placeholder: "title" });
[["Contadores-Entry-Foto", "Entry $13.70/h", "$73.43 · 0 leads"],
 ["Contadores-Intermedio-Foto", "Intermedio $20/h", "$16.81 · 0 leads"],
 ["Contadores-Avanzado-Foto", "Avanzado $25.60/h", "$11.31 · 0 leads"],
 ["Contadores-Save-30-000", "Save $30,000+", "$8.17 · 0 leads"],
 ["Contadores-Carrusel-niveles", "Carrusel niveles", "$9.60 · 0 leads"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.86, h = 2.85, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.7 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x: x - 0.05, y: 3.95, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad ct name ${i + 1}` });
    T(s, sub, { x: x - 0.05, y: 4.25, w: 1.8, h: 0.3, fontSize: 9, color: C.accent6, align: "center", objectName: `Ad ct sub ${i + 1}` });
  });
T(s, "$119 sin leads. Más del 99% de la audiencia venía del interés \"Tax preparation\", que reúne a personas que hacen sus propios impuestos, no a firmas. El 14 dic la cambiamos a solo el interés \"Accounting\" (EE. UU. y Canadá, 35–64). El único lead contable llegó por v2.",
  { x: 0.5, y: 4.6, w: 9, h: 0.55, fontSize: 9.5, italic: true, color: C.accent6, objectName: "Contadores note" });

// ---------- 13. Six figure + v2 ----------
s = slide("CONTENT", "Anuncios");
s.addText("Six figure y v2", { placeholder: "title" });
[["Six-figure-Foto", "Six figure · Foto", "$37.15 · 1 calificado"],
 ["Six-figure-Texto", "Six figure · Texto", "$20.38 · 0 leads"],
 ["v2-Realtors-40k-less", "v2 · Realtors", "$92.92 · 1 (+1 el 14 dic)"],
 ["v2-Finance-save-40k", "v2 · Finance", "$58.12 · 1 descartado"],
 ["v2-Accounting-save-40k", "v2 · Accounting", "$90.68 · 0 · pausado"]]
  .forEach(([file, name, sub], i) => {
    const x = 0.4 + i * 1.86, h = 2.85, [pw, ph] = SIZE[file], w = h * pw / ph;
    capture(s, file, x + (1.7 - w) / 2, 1.0, h, `Ad ${name}`);
    T(s, name, { x: x - 0.05, y: 3.95, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.text2, align: "center", objectName: `Ad sf name ${i + 1}` });
    T(s, sub, { x: x - 0.05, y: 4.25, w: 1.8, h: 0.3, fontSize: 9, color: i === 0 || i === 2 ? C.accent4 : C.accent6, bold: i === 0 || i === 2, align: "center", objectName: `Ad sf sub ${i + 1}` });
  });
T(s, "Six figure trajo el lead calificado en su primer día. v2 · Realtors trajo los 2 leads que agendaron solos (Steve y Annette). v2 · Entrepreneurs ($10.94, 1 lead con teléfono inválido) está en la ficha de Garry.",
  { x: 0.5, y: 4.6, w: 9, h: 0.55, fontSize: 9.5, italic: true, color: C.accent6, objectName: "SF note" });

// ---------- 14. Landings ----------
s = slide("CONTENT", "Anuncios");
s.addText("Landings", { placeholder: "title" });
s.addImage({ path: LP, x: 0.7, y: 1.0, w: 3.9 * 1170 / 1992, h: 3.9, objectName: "Landing book-a-call", altText: "Landing book-a-call" });
T(s, [
  { text: "Agendar llamada", options: { bold: true, color: HEX.dk2, fontSize: 17, breakLine: true } },
  { text: "go.orchidpros.com/book-a-call", options: { hyperlink: { url: "https://go.orchidpros.com/book-a-call" }, color: HEX.accent3, breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Es la única landing activa. Al terminar el formulario de Meta, el lead ve \"Pick a time\" y llega aquí. Esta semana agendó Steve desde aquí, y el 14 dic, Annette.", options: { breakLine: true } },
  { text: " ", options: { breakLine: true, fontSize: 6 } },
  { text: "Ojo: el evento de cita del píxel también cuenta pruebas y aperturas del calendario. Hay que corregirlo en GHL antes de usarlo para optimizar.", options: {} },
], { x: 3.4, y: 1.1, w: 6.0, h: 3.6, fontSize: 12, color: C.text1, valign: "top", objectName: "Landing body" });

// ---------- 15. Week ----------
pres.addSection({ title: "Qué hicimos" });
s = slide("CONTENT", "Qué hicimos");
s.addText("Semana", { placeholder: "title" });
const events = [
  ["8 dic", "Reunión", "Con Josue: no mentir en precios (fuera los $7/h), anuncios por nivel de bookkeeper y Six figure."],
  ["10 dic", "Contadores", "5 anuncios nuevos por nivel ($13.70 / $20 / $25.60), marcados con 🟣. Activado a $25/día."],
  ["10 dic", "v2 y Six figure", "v2 pasa a 35–64 años y se pausa el anuncio Accounting. Six figure listo para el 13 dic."],
  ["12 dic", "Hanukkah", "Terminó: $193 en la semana y 1 lead que no contesta."],
  ["14 dic", "Cuenta", "Un pago pendiente bloqueó la cuenta (ya pagado). Contadores pasa al interés \"Accounting\"."],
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

// ---------- 16. Learnings ----------
s = slide("CONTENT", "Qué hicimos");
s.addText("Aprendizajes", { placeholder: "title" });
[["El filtro de empleo funciona", "Con el formulario v3, 0 de 5 leads buscaban empleo. La semana anterior fueron 7 de 9."],
 ["Los buenos dan su sitio web", "GameOn e ICON dieron su web. Los 3 que no la dieron tienen teléfono inválido o no contestan."],
 ["Agendar no es presentarse", "Steve agendó solo y no se presentó. Confirmar por llamada o SMS el día antes es clave."],
 ["Meta no encuentra contadores por cargo", "Solo unos 17 mil tienen ese cargo en su perfil. El contador que llegó vino por v2."]]
  .forEach(([head, body], i) => {
    const x = 0.5 + (i % 2) * 4.6, y = 1.15 + Math.floor(i / 2) * 1.85;
    card(s, x, y, 4.4, 1.7, `Learning card ${i + 1}`);
    T(s, head, { x: x + 0.25, y: y + 0.15, w: 3.9, h: 0.5, fontSize: 14, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Learning head ${i + 1}` });
    T(s, body, { x: x + 0.25, y: y + 0.7, w: 3.9, h: 0.9, fontSize: 11, color: C.text1, valign: "top", objectName: `Learning body ${i + 1}` });
  });

// ---------- 17. Plan ----------
pres.addSection({ title: "Próximos pasos" });
s = slide("CONTENT", "Próximos pasos");
s.addText("Plan semanal", { placeholder: "title" });
[["Cerrar los 3 vivos", "GameOn: email con precios por nivel (15 dic). Annette: llamada el 15 dic a las 10 AM. Steve: reagendar."],
 ["Formulario v4", "Pedir el sitio web de la empresa en lugar del nombre del negocio, para filtrar leads sin negocio real."],
 ["A2P y GHL", "Registro A2P para que lleguen los SMS. Mover cada lead de etapa en GHL para que Meta aprenda."]]
  .forEach(([head, body], i) => {
    const x = 0.5 + i * 3.07;
    card(s, x, 1.2, 2.86, 3.3, `Plan card ${i + 1}`);
    dot(s, x + 0.25, 1.45, String(i + 1), `Plan dot ${i + 1}`, C.text2, C.background1, 0.5);
    T(s, head, { x: x + 0.25, y: 2.15, w: 2.4, h: 0.6, fontSize: 17, bold: true, color: C.text2, fontFace: THEME.headFontFace, valign: "top", objectName: `Plan head ${i + 1}` });
    T(s, body, { x: x + 0.25, y: 2.8, w: 2.4, h: 1.6, fontSize: 12, color: C.text1, valign: "top", objectName: `Plan body ${i + 1}` });
  });
T(s, "Próximo informe: lunes 21 dic. Las campañas se pausan del 21 dic al 1 ene.", { x: 0.5, y: 4.7, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.text2, objectName: "Plan note" });

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
