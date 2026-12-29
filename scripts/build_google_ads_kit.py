"""Kit completo de lanzamiento de Google Ads (asistente virtual, 4 ene 2027):
- build/google_ads/COPIAR_PEGAR_google_ads.txt  (bloques para pegar en la web de Google Ads)
- build/google_ads/Guia_Google_Ads_Orchid_ene2027.html y .pdf (guía paso a paso)
Los datos salen de build_google_ads_va.py, así el kit y los CSV siempre coinciden."""
import os, sys, html
sys.path.insert(0, os.path.dirname(__file__))
import build_google_ads_va as G

OUT = G.OUT
H = [h for h, _ in G.headlines]

def kw_block(ks):
    return "\n".join([f'"{k}"' for k in ks] + [f"[{k}]" for k in ks])

GTAG = """<script async src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-XXXXXXXXXX');
</script>"""
CONV = """<script>
  (function () {
    var key = 'orx_gads_cita', sent = false;
    try { sent = sessionStorage.getItem(key) === '1'; } catch (_) {}
    if (!sent && typeof gtag === 'function') {
      gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXXX/ETIQUETA' });
      try { sessionStorage.setItem(key, '1'); } catch (_) {}
    }
  })();
</script>"""
JOB_FIND = "No commitment. We never share your details."
JOB_REPL = "For business owners hiring help. Not a job posting. No commitment. We never share your details."

blocks = []  # (title, text)
blocks.append(("A. Nombre de la campaña principal", G.C_VA))
blocks.append(("B. Nombre de la campaña de marca", G.C_BR))
blocks.append(("C. URL final (todas las campañas y anuncios)", G.URL))
blocks.append(("D. Sufijo de URL final · campaña Asistente virtual", G.SUFFIX["VA"]))
blocks.append(("E. Sufijo de URL final · campaña Marca", G.SUFFIX["Marca"]))
for i, (g, ks) in enumerate(G.adgroups.items()):
    blocks.append((f"F{i+1}. Palabras clave · grupo \"{g}\"", kw_block(ks)))
blocks.append(("G. Palabras clave · grupo \"Marca\"", kw_block(G.brand_kw)))
blocks.append(("H. Palabras negativas · campaña Asistente virtual (pegar en una sola lista)", "\n".join(f'"{n}"' for n in G.negatives)))
blocks.append(("I. Palabras negativas · campaña Marca", "\n".join(f'"{n}"' for n in ["jobs", "job", "salary", "flower", "orchid care", "orchids", "plant"])))
blocks.append(("J. Títulos (15) · anuncios de los 3 grupos de Asistente virtual", "\n".join(H)))
blocks.append(("K. Descripciones (4) · todos los anuncios", "\n".join(G.descriptions)))
blocks.append(("L. Rutas visibles (Display path) por grupo", "\n".join(f"{g}: {a} / {b}" for g, (a, b) in G.paths.items())))
blocks.append(("M. Títulos (6) · anuncio de Marca", "\n".join(G.brand_head)))
blocks.append(("N. Textos destacados (Callouts)", "\n".join(G.callouts)))
blocks.append(("O. Fragmento estructurado (Structured snippet) · encabezado Services", "\n".join(G.snippet[1])))
blocks.append(("P. Código para /book-a-call (pegar al principio del Custom Code)", GTAG))
blocks.append(("Q. Código para /book-a-call-thanks (pegar al principio del Custom Code; ya incluye la etiqueta de P)", GTAG + "\n" + CONV))
blocks.append(("R. Línea anti-empleo en /book-a-call (buscar y reemplazar en el Custom Code)", f"Buscar:\n{JOB_FIND}\n\nReemplazar por:\n{JOB_REPL}"))
blocks.append(("S. Prueba (ventana privada)", "https://go.orchidpros.com/book-a-call?gclid=TEST59&utm_source=google&utm_medium=cpc&utm_campaign=gads_va_ene27\n\nNombre: TEST 59\nTeléfono: 3057124059\nEmail: hmlizarralde+59@gmail.com"))

with open(os.path.join(OUT, "COPIAR_PEGAR_google_ads.txt"), "w", encoding="utf-8") as f:
    f.write("Orchid · Google Ads · Asistente virtual · lanzamiento lun 4 ene 2027\n")
    f.write("Bloques para copiar y pegar. Las letras coinciden con la guía.\n")
    f.write("En P y Q reemplazar AW-XXXXXXXXXX y ETIQUETA por los datos de la conversión \"Cita agendada\".\n\n")
    for t, b in blocks:
        f.write("=" * 70 + f"\n{t}\n" + "=" * 70 + f"\n{b}\n\n")

E = html.escape
def pre(letter):
    for t, b in blocks:
        if t.startswith(letter + ".") or t.startswith(letter + " "):
            return f'<div class="blk"><div class="bt">{E(t)}</div><pre>{E(b)}</pre></div>'
    raise KeyError(letter)
def pres(prefix):
    return "".join(f'<div class="blk"><div class="bt">{E(t)}</div><pre>{E(b)}</pre></div>' for t, b in blocks if t.startswith(prefix))

steps = f"""
<h1>Google Ads · Asistente virtual</h1>
<p class="sub">Guía paso a paso para lanzar el lunes 4 ene 2027 · cuenta <b>905-201-2044 · Orchid Marketing Lab</b> · la cuenta está en inglés, así que los menús van como se ven en pantalla.</p>

<div class="box"><b>Resumen.</b> Dos campañas de búsqueda: <b>Asistente virtual</b> ($10/día, 3 grupos) y <b>Marca</b> ($2/día). En total ≈ $365/mes. Destino: <code>go.orchidpros.com/book-a-call</code>. Conversión: <b>Cita agendada</b> en la página de gracias. Se crean ya, con fecha de inicio 4 ene, así no gastan antes.</div>

<h2>Orden de trabajo</h2>
<table><tr><th>#</th><th>Qué</th><th>Dónde</th><th>Para</th></tr>
<tr><td>1</td><td>Seguridad, facturación, auto-tagging y recomendaciones</td><td>Google Ads</td><td>28 dic</td></tr>
<tr><td>2</td><td>Crear la conversión "Cita agendada"</td><td>Google Ads</td><td>28 dic</td></tr>
<tr><td>3</td><td>Pegar códigos y línea anti-empleo</td><td>GHL</td><td>30 dic</td></tr>
<tr><td>4</td><td>Prueba TEST 59</td><td>Navegador + GHL</td><td>30 dic</td></tr>
<tr><td>5</td><td>Crear las 2 campañas con inicio el 4 ene</td><td>Google Ads</td><td>2 ene</td></tr>
<tr><td>6</td><td>Audiencia de Meta con visitas desde Google</td><td>Meta</td><td>2 ene</td></tr>
<tr><td>7</td><td>Revisión el 4 ene y términos de búsqueda cada 2–3 días</td><td>Google Ads</td><td>ene</td></tr></table>

<h2>Paso 1 · Preparar la cuenta</h2>
<ol>
<li><b>Seguridad:</b> en el aviso amarillo, <b>View security tasks</b> y completar lo que pida (verificación en dos pasos). Si queda pendiente, Google puede frenar campañas nuevas.</li>
<li><b>Facturación:</b> ícono <b>Billing → Summary</b>. Debe haber una tarjeta activa y ningún pago rechazado.</li>
<li><b>Auto-tagging (obligatorio):</b> <b>Admin → Account settings → Auto-tagging</b> → marcar "Tag the URL that people click through from my ad" → <b>Save</b>. Sin esto no llega el gclid y Google no ve las citas.</li>
<li><b>Recomendaciones automáticas:</b> <b>Campaigns → Recommendations → Auto-apply</b> (arriba a la derecha) → desmarcar todo → <b>Save</b>.</li>
<li><b>Zona horaria:</b> ya está en (GMT-05:00) Eastern Time. No tocar.</li>
</ol>

<h2>Paso 2 · Crear la conversión "Cita agendada"</h2>
<ol>
<li><b>Goals → Conversions → Summary → + Create conversion action</b>.</li>
<li><b>Website</b> → escribir <code>go.orchidpros.com</code> → <b>Scan</b>.</li>
<li>Bajar a <b>Add a conversion action manually</b> y llenar:
<ul><li><b>Goal and action optimization:</b> Book appointment</li>
<li><b>Conversion name:</b> Cita agendada</li>
<li><b>Value:</b> Don't use a value</li>
<li><b>Count:</b> One</li>
<li><b>Click-through conversion window:</b> 30 days · lo demás como viene</li></ul></li>
<li><b>Done → Save and continue</b> → <b>Use Google tag manually</b> (o "Install the tag yourself").</li>
<li>En <b>Event snippet</b> buscar la línea <code>'send_to': 'AW-1234567890/AbCdEf...'</code>. La parte antes de la barra es el <b>ID AW-</b>; la de después es la <b>ETIQUETA</b>. Anotar las dos.</li>
<li><b>Done.</b> Saldrá como "Inactive" hasta que el código esté en GHL: es normal.</li>
<li><b>Goals → Summary:</b> si hay otras conversiones como <i>Primary</i> (por ejemplo, creadas solas), pasarlas a <i>Secondary</i>. Solo "Cita agendada" queda como Primary.</li>
</ol>

<h2>Paso 3 · GHL: códigos y línea anti-empleo</h2>
<p>Sites → Funnels → <b>Orchid · Agendar</b> → paso → <b>Edit</b> → clic en el elemento Custom Code → <b>Open Code Editor</b>. En los códigos, reemplazar <code>AW-XXXXXXXXXX</code> y <code>ETIQUETA</code> por los datos del paso 2 (aparecen 2 veces en P y 3 en Q).</p>
<ol>
<li><b>/book-a-call:</b> pegar el bloque <b>P</b> al principio del código. Con Ctrl+F hacer el cambio <b>R</b>. <b>Save → Publish</b> (si solo abre el panel de SEO, darle Publish otra vez hasta ver "Page published successfully").</li>
<li><b>/book-a-call-thanks:</b> pegar el bloque <b>Q</b> al principio del código. <b>Save → Publish</b>.</li>
<li>No tocar nada más del código: el script actual ya conserva el gclid (solo borra nombre, email y teléfono).</li>
</ol>
{pre("P")}{pre("Q")}{pre("R")}

<h2>Paso 4 · Prueba TEST 59</h2>
<ol>
<li>Instalar la extensión <b>Google Tag Assistant</b> en Chrome (o usar tagassistant.google.com).</li>
<li>Abrir en ventana privada la URL de prueba del bloque <b>S</b>. Tag Assistant debe mostrar la etiqueta <b>AW-</b>.</li>
<li>Agendar con los datos de TEST 59. En la página de gracias debe verse el evento <b>conversion</b> una sola vez.</li>
<li>En GHL, el contacto TEST 59 debe tener utm_source = google. Luego cancelar la cita.</li>
<li>En Google Ads, la conversión puede tardar hasta 24 h en pasar de "Inactive" a "No recent conversions" o "Recording conversions".</li>
</ol>
{pre("S")}

<h2>Paso 5 · Crear las campañas (web de Google Ads)</h2>
<p>Con 4 grupos de anuncios es más seguro crearlas en la web que importar los CSV. Los CSV quedan como alternativa para Google Ads Editor.</p>
<h3>5.1 Campaña Asistente virtual</h3>
<ol>
<li><b>Create (+) → Campaign</b>. Objetivo: <b>Create a campaign without guidance</b> (evita que Google empuje Performance Max). Tipo: <b>Search</b>. Si pregunta por resultados: <b>Website visits</b> con la URL <b>C</b>.</li>
<li>Nombre: bloque <b>A</b>.</li>
<li><b>Bidding:</b> "What do you want to focus on?" → <b>Clicks</b> → marcar <b>Set a maximum cost per click bid limit</b> → <b>$8</b>.</li>
<li><b>Networks:</b> desmarcar <b>Search Network partners</b> y <b>Display Network</b>.</li>
<li><b>Locations:</b> United States. En <b>Location options</b>: <b>Presence: People in or regularly in your included locations</b> (no "presence or interest").</li>
<li><b>Languages:</b> English y Spanish.</li>
<li><b>AI Max</b> (si aparece): apagado. <b>Broad match</b>: apagado. <b>Automatically created assets</b>: apagado (Google podría escribir textos que no aprobamos).</li>
<li><b>More settings:</b>
<ul><li><b>Start and end dates:</b> inicio <b>4 de enero de 2027</b>, sin fecha de fin.</li>
<li><b>Ad schedule:</b> Monday – Friday, 8:00 AM a 7:00 PM.</li>
<li><b>Campaign URL options → Final URL suffix:</b> bloque <b>D</b>.</li></ul></li>
<li><b>Ad groups:</b> crear los 3: <i>VA · Contratar</i>, <i>VA · Bilingüe</i>, <i>VA · Ejecutivo remoto</i>. A cada uno, pegar sus palabras clave (bloques <b>F1–F3</b>; las comillas = frase, los corchetes = exacta).</li>
<li><b>Ads:</b> un anuncio adaptable por grupo. URL final <b>C</b>; Display path según <b>L</b>; títulos <b>J</b> (los 15); descripciones <b>K</b> (las 4). No fijar ("pin") títulos.</li>
<li><b>Assets:</b> Callouts <b>N</b>; Structured snippet con encabezado <b>Services</b> y valores <b>O</b>. Business name <b>Orchid</b> y logo <code>imagenes/gads_logo_orchid_1200x1200.png</code>. Images: las fotos de <code>imagenes/</code> (entry → VA · Contratar, inter → VA · Bilingüe, adv → VA · Ejecutivo remoto; cuadrada y horizontal). Sitelinks: saltar (solo hay una página de destino).</li>
<li><b>Budget:</b> <b>$10</b> diarios. Revisar y <b>Publish</b>. Con la fecha de inicio del 4 ene no gasta antes.</li>
<li>Después de publicar: campaña → <b>Audiences, keywords and content → Search keywords → Negative keywords → +</b> → agregar a la campaña la lista <b>H</b> (una por línea).</li>
</ol>
<h3>5.2 Campaña Marca</h3>
<ol>
<li>Igual que 5.1, con estos cambios: nombre <b>B</b>; tope de CPC <b>$2</b>; sin horario (todos los días, todo el día); sufijo <b>E</b>; un solo grupo <b>Marca</b> con palabras clave <b>G</b>; anuncio con títulos <b>M</b> y descripciones <b>K</b>, Display path free / call; presupuesto <b>$2</b> diarios; negativas <b>I</b>.</li>
</ol>
<h3>5.3 Revisión antes de cerrar</h3>
<ul><li>Las dos campañas dicen <b>Pending</b> o "Not yet started" con inicio el 4 ene.</li>
<li>Los anuncios pasan a <b>Eligible</b> o <b>Approved</b> en 1–2 días. Si alguno sale <b>Disapproved</b>, mándame captura.</li>
<li>Presupuesto total: $12/día.</li></ul>

<h2>Paso 6 · Audiencia de Meta con visitas desde Google</h2>
<ol><li>Meta Ads Manager → <b>Audiences → Create audience → Custom audience → Website</b>.</li>
<li>Fuente: el píxel de Orchid. Evento: <b>People who visited specific web pages</b> → URL contains <code>utm_source=google</code>. Retención: <b>30 días</b>.</li>
<li>Nombre: <b>Web · utm_source=google · 30D</b>. Se usa para retargeting cuando tenga al menos unas 100 personas.</li></ol>

<h2>Paso 7 · Después del lanzamiento</h2>
<ul><li><b>Lun 4 ene:</b> confirmar que las campañas están <b>Eligible</b> y gastando.</li>
<li><b>Cada 2–3 días las 2 primeras semanas:</b> campaña → <b>Insights and reports → Search terms</b>. Lo que sea empleo, software o curiosidad → <b>Add as negative keyword</b>. Mándame captura si hay dudas.</li>
<li><b>No juzgar antes del 18 ene</b> (es la semana de regreso de vacaciones).</li>
<li>Google entra al informe de los lunes desde el 11 ene: gasto, clics, CPC, citas y leads en GHL con utm_source = google.</li>
<li><b>Regla de los 90 días:</b> sin ninguna cita, se apaga. Con calificados a $300 o menos, sube a $600–900/mes.</li></ul>

<h2>Alternativa: importar con Google Ads Editor</h2>
<p>Descargar Google Ads Editor (ads.google.com/editor), iniciar sesión, descargar la cuenta 905-201-2044 y usar <b>Account → Import → From file</b> con los archivos <code>1_campaigns.csv</code> a <code>6_assets.csv</code>, en ese orden. Revisar en Editor ubicación (United States, <i>Presence</i>), redes, fecha de inicio 4 ene, auto-tagging y AI Max antes de <b>Post</b>. Entran en pausa.</p>

<h2>Bloques para copiar</h2>
<p>También están en <code>COPIAR_PEGAR_google_ads.txt</code>, más fácil para copiar.</p>
{pres("A")}{pres("B")}{pres("C")}{pres("D")}{pres("E")}{pres("F")}{pres("G")}{pres("H")}{pres("I")}{pres("J")}{pres("K")}{pres("L")}{pres("M")}{pres("N")}{pres("O")}
"""
CSS = """body{font-family:Lato,Arial,sans-serif;color:#222;max-width:820px;margin:28px auto;padding:0 24px;font-size:13.5px;line-height:1.5}
h1{color:#3d1d7a;font-family:Georgia,serif;margin-bottom:4px}h2{color:#3d1d7a;border-bottom:2px solid #e6def5;padding-bottom:3px;margin-top:26px}
h3{color:#5a3a9a;margin-bottom:4px}.sub{color:#555;margin-top:0}.box{background:#f3eefb;border-left:4px solid #5a2ea6;padding:10px 14px;border-radius:6px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#3d1d7a;color:#fff}
code{background:#f1f1f1;padding:1px 4px;border-radius:3px}.blk{margin:10px 0;page-break-inside:avoid}.bt{font-weight:bold;color:#3d1d7a;font-size:12.5px}
pre{background:#f7f5fb;border:1px solid #ddd2ee;border-radius:6px;padding:8px 10px;white-space:pre-wrap;word-break:break-word;font-size:11.5px;margin:3px 0}
li{margin:3px 0}"""
doc = f"<!DOCTYPE html><html lang='es'><head><meta charset='utf-8'><title>Guía Google Ads · Orchid · ene 2027</title><style>{CSS}</style></head><body>{steps}</body></html>"
hp = os.path.join(OUT, "Guia_Google_Ads_Orchid_ene2027.html")
open(hp, "w", encoding="utf-8").write(doc)
print("ok", len(blocks), "bloques")
