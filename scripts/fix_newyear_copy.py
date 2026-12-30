"""Coherencia imagen-texto en 2 anuncios NY27 (30 dic, pedido de Manuel: 'creativos y copy coherentes').
- 'Your 2027 resolution' ($40,000 less): título igual al titular de la imagen; quitar descripción de realtors.
- 'New year, smarter hire' (tabla Save $40,000): texto era para asesores financieros; pasa a texto general que repite la tabla.
Las campañas aún no arrancan (leads 4 ene, RT 1 ene), así que no se pierde aprendizaje."""
import json, copy, meta
A="act_1806647434085082"; ENT="120258525011880196"; RT="120258525011480196"
SAVE_BODY=("Business owners hiring help (not a job post): new year, smarter hire.\n\n"
 "Compare a U.S. hire with an Orchid professional:\n"
 "• Cost: full salary + taxes vs. about $40,000 less per year\n"
 "• Time to hire: months vs. about 20 days\n"
 "• Wrong fit: pay to hire again vs. free replacement\n"
 "• Language: English only vs. English + Spanish\n\n"
 "Your Orchid professional works your U.S. hours from Colombia: inbox, calendar, follow-ups, CRM and admin.\n\n"
 "Book a free 30-minute call and we'll show you what to delegate first.\n\n"
 "Looking for a job instead? This ad is for employers.")
FIX={"ENT · NY27 · Your 2027 resolution: a better hire":
        dict(title="A hire that costs $40,000 less", desc="Free 30-min call · No commitment", body=None, sets=[ENT]),
     "ENT · NY27 · New year, smarter hire":
        dict(title="New year, smarter hire", desc="Free 30-min call · No commitment", body=SAVE_BODY, sets=[ENT, RT])}
ads={}
for s in (ENT,RT):
    for a in meta.get_all(f"{s}/ads", fields="name,effective_status,creative{object_story_spec,asset_feed_spec}", limit=30):
        ads[(s,a["name"])]=a
log=[]
for name,f in FIX.items():
    src=ads[(ENT,name)]["creative"]
    afs=copy.deepcopy(src["asset_feed_spec"])
    afs["titles"]=[{"text":f["title"]}]; afs["descriptions"]=[{"text":f["desc"]}]
    if f["body"]: afs["bodies"]=[{"text":f["body"]}]
    for k in ("optimization_type",): afs.pop(k,None)
    oss={k:src["object_story_spec"][k] for k in ("page_id","instagram_user_id")}
    cr=meta.post(f"{A}/adcreatives", name=f"NY27 v2 · {f['title']}", object_story_spec=oss, asset_feed_spec=afs)
    for s in f["sets"]:
        pre="ENT" if s==ENT else "RT"
        old=ads[(s, name.replace("ENT ·", pre+" ·"))]
        new=meta.post(f"{A}/ads", adset_id=s, name=f"{pre} · NY27 · {f['title']}", creative={"creative_id":cr["id"]}, status="ACTIVE")
        meta.post(old["id"], status="PAUSED")
        log.append(f"{pre}: {old['name']} ({old['id']}) → {new['id']} [{f['title']}]")
print("\n".join(log))
