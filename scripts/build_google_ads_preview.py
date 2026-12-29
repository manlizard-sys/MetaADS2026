"""Vista previa (simulada) de los anuncios de búsqueda de Google para revisión interna.
Salida: build/google_ads/Vista_previa_anuncios_Google_Orchid.html / .png / .pdf"""
import os, sys, base64, html
sys.path.insert(0, os.path.dirname(__file__))
import build_google_ads_va as G
E = html.escape
logo = base64.b64encode(open(os.path.join(G.OUT, "..", "creatives", "tiers", "orchid_logo_white.png"), "rb").read()).decode()
H = [h for h, _ in G.headlines]; D = G.descriptions

IMG = os.path.join(G.OUT, "imagenes")
def b64(f): return base64.b64encode(open(os.path.join(IMG, f), "rb").read()).decode()
def ad(heads, descs, path, callouts=True, snippet=False, wide=False, query="", img=None):
    p = " › ".join(path)
    ext = ""
    if callouts: ext += f'<div class="ext">{" · ".join(E(c) for c in G.callouts)}</div>'
    if snippet: ext += f'<div class="ext">Services: {", ".join(E(s) for s in G.snippet[1])}</div>'
    return f'''<div class="serp {'wide' if wide else 'mobile'}">
<div class="q">🔍 {E(query)}</div>
<div class="ad"><div class="spon">Sponsored</div>
<div class="row"><div class="fav"><img src="data:image/png;base64,{logo}"></div><div><div class="biz">Orchid</div><div class="url">go.orchidpros.com › {E(p)}</div></div></div>
<div class="h">{" | ".join(E(h) for h in heads)}</div>
<div class="body"><div class="d">{E(" ".join(descs))}</div>{f'<img class="thumb" src="data:image/jpeg;base64,{b64(img)}">' if img else ""}</div>{ext}</div>
<div class="org"></div><div class="org short"></div></div>'''

cards = [
 ("Grupo VA · Contratar · celular", "Búsqueda: «hire a virtual assistant»",
  ad(["Hire a Bilingual VA", "Free 30-Minute Discovery Call"], [D[0], D[2]], G.paths["VA · Contratar"], query="hire a virtual assistant", img="gads_photo_entry_1200x1200.jpg")),
 ("Grupo VA · Bilingüe · celular", "Búsqueda: «spanish speaking virtual assistant»",
  ad(["Bilingual Virtual Assistants", "English & Spanish Support"], [D[1], D[3]], G.paths["VA · Bilingüe"], query="spanish speaking virtual assistant", img="gads_photo_inter_1200x1200.jpg")),
 ("Grupo VA · Ejecutivo remoto · computador", "Búsqueda: «remote executive assistant»",
  ad(["Remote Executive Assistant", "Save $40,000 on Your Next Hire", "Orchid Virtual Assistants"], [D[0], D[1]], G.paths["VA · Ejecutivo remoto"], snippet=True, wide=True, query="remote executive assistant", img="gads_photo_adv_1200x1200.jpg")),
 ("Campaña Marca · celular", "Búsqueda: «orchid pros»",
  ad(["Orchid · Official Site", "Bilingual Virtual Assistants"], [D[2], D[1]], G.paths["Marca"], query="orchid pros")),
]
imgs = sorted(f for f in os.listdir(IMG) if f.endswith(".jpg"))
gallery = '<div class="gal"><h3>Imágenes para los anuncios (cuadrada 1200×1200 y horizontal 1200×628)</h3><div class="gi">' + "".join(f'<figure><img src="data:image/jpeg;base64,{b64(f)}"><figcaption>{E(f)}</figcaption></figure>' for f in imgs) + '</div><p class="gn">Fotos hechas con IA, de los creativos de Meta: sin texto encima (Google no lo permite en estas imágenes), sin nombres ni testimonios. Google las muestra solo a veces, junto al texto.</p></div>'
grid = "".join(f'<div class="card"><div class="ct">{E(t)}</div><div class="cs">{E(s)}</div>{a}</div>' for t, s, a in cards)
lists = f'''<div class="lists"><div><h3>Los 15 títulos (máx. 30 caracteres)</h3><ol>{"".join(f"<li>{E(h)} <span>{len(h)}</span></li>" for h in H)}</ol></div>
<div><h3>Las 4 descripciones (máx. 90)</h3><ol>{"".join(f"<li>{E(d)} <span>{len(d)}</span></li>" for d in D)}</ol>
<h3>Textos destacados</h3><p>{" · ".join(E(c) for c in G.callouts)}</p>
<h3>Servicios</h3><p>{", ".join(E(s) for s in G.snippet[1])}</p>
<h3>Listo pero apagado</h3><p>“{E(G.promo_headline)}”: entra cuando la página para agendar muestre la promo.</p></div></div>'''

CSS = """*{box-sizing:border-box}body{margin:0;background:#f4f1fa;font-family:Arial,Helvetica,sans-serif;color:#202124}
.wrap{width:1240px;margin:0 auto;padding:36px 40px}
h1{font-family:Georgia,serif;color:#3d1d7a;font-size:34px;margin:0}.lead{color:#555;font-size:15px;margin:6px 0 4px}
.note{display:inline-block;background:#fff4d6;border:1px solid #f0d58a;color:#6b5100;font-size:12.5px;padding:5px 10px;border-radius:6px;margin:6px 0 22px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}.card{background:#fff;border-radius:14px;padding:18px;box-shadow:0 2px 10px rgba(61,29,122,.08)}
.card:nth-child(3){grid-column:1 / span 2}.ct{font-weight:bold;color:#3d1d7a;font-size:16px}.cs{color:#777;font-size:12.5px;margin:2px 0 12px}
.serp{border:1px solid #e3e3e3;border-radius:12px;padding:14px 16px;background:#fff}.serp.mobile{max-width:420px;margin:0 auto}
.q{border:1px solid #dfe1e5;border-radius:24px;padding:9px 16px;font-size:14px;color:#3c4043;margin-bottom:14px}
.spon{font-weight:bold;font-size:13px;margin-bottom:8px}.row{display:flex;gap:10px;align-items:center;margin-bottom:6px}
.fav{width:28px;height:28px;border-radius:50%;background:#43207f;display:flex;align-items:center;justify-content:center;overflow:hidden}.fav img{width:22px}
.biz{font-size:14px}.url{font-size:12px;color:#4d5156}.h{color:#1a0dab;font-size:20px;line-height:1.3;margin:4px 0}.wide .h{font-size:20px}
.d{font-size:14px;line-height:1.55;color:#4d5156}.ext{font-size:13px;color:#4d5156;margin-top:5px}
.org{height:10px;background:#eee;border-radius:5px;margin:18px 0 8px;width:85%}.org.short{width:60%;margin-top:0}
.lists{display:grid;grid-template-columns:1fr 1fr;gap:22px;background:#fff;border-radius:14px;padding:18px 24px;margin-top:22px;box-shadow:0 2px 10px rgba(61,29,122,.08)}
h3{color:#3d1d7a;font-size:15px;margin:10px 0 6px}ol{margin:0;padding-left:22px;font-size:13.5px;line-height:1.7}li span{color:#aaa;font-size:11px}p{font-size:13.5px;margin:0 0 6px}
.body{display:flex;gap:12px;align-items:flex-start}.body .d{flex:1}.thumb{width:92px;height:92px;border-radius:8px;object-fit:cover;flex:none}
.gal{background:#fff;border-radius:14px;padding:18px 24px;margin-top:22px;box-shadow:0 2px 10px rgba(61,29,122,.08)}.gi{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;align-items:end}
.gi figure{margin:0}.gi img{width:100%;border-radius:8px;display:block}.gi figcaption{font-size:10px;color:#888;margin-top:3px;word-break:break-all}.gn{color:#666;font-size:12.5px;margin-top:10px}
.foot{color:#888;font-size:12px;margin-top:16px}"""
doc = f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Vista previa · Anuncios de Google · Orchid</title><style>{CSS}</style></head><body><div class="wrap">
<h1>Así se verán los anuncios de Orchid en Google</h1>
<div class="lead">Campaña de búsqueda “Asistente virtual” y campaña de marca · arranque lunes 4 ene 2027 · $12/día en total</div>
<div class="note">Simulación para revisión interna. Google arma cada anuncio combinando los títulos y descripciones de abajo, así que el aspecto real puede variar.</div>
<div class="grid">{grid}</div>{gallery}{lists}
<div class="foot">Destino de todos los anuncios: go.orchidpros.com/book-a-call (llamada gratis de 30 minutos). Anuncios de texto con imagen opcional; sin videos.</div>
</div></body></html>"""
hp = os.path.join(G.OUT, "Vista_previa_anuncios_Google_Orchid.html"); open(hp, "w", encoding="utf-8").write(doc); print(hp)
