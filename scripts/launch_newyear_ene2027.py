"""Reemplaza los 3 creativos navideños de leads/retargeting por versiones New Year (aprobado por Manuel el 30 dic).
Clona el asset_feed_spec del anuncio navideño (mismo formulario y reglas de ubicación) y cambia imágenes y título."""
import json, copy, meta
A="act_1806647434085082"; D="/home/user/MetaADS2026/build/creatives/newyear2027/"
ENT="120258525011880196"; RT="120258525011480196"
OLD={"save":("120258525015020196","120258525014450196"),"help":("120258525014740196","120258525014230196"),"less":("120258525014930196",None)}
GENERIC_BODY=("Business owners hiring help (not a job post): make 2027 the year you stop doing everything yourself.\n\n"
 "Orchid matches you with a bilingual professional from Colombia who works your U.S. hours. Inbox, calendar, follow-ups, "
 "CRM and paperwork: off your plate.\n\n✓ Bilingual (English and Spanish)\n✓ Verified U.S. experience\n"
 "✓ Free replacement if it's not the right fit\n✓ About 60% less than a U.S. hire\n\n"
 "Book a free 30-minute call and we'll show you what to delegate first.\n\nLooking for a job instead? This ad is for employers.")
SPEC={"save":("ny_save_40k","New year, smarter hire",None),
      "help":("ny_get_help","Resolution #1: finally get help",None),
      "less":("ny_40k_less","Your 2027 resolution: a better hire",GENERIC_BODY)}
log=[]
def up(fn):
    with open(D+fn,"rb") as f:
        r=meta.post(f"{A}/adimages", files={"filename":(fn,f,"image/png")})
    return list(r["images"].values())[0]["hash"]
for key,(img,title,body) in SPEC.items():
    hf, hv = up(img+".png"), up(img+"_9x16.png")
    old_ent, old_rt = OLD[key]
    src=meta.get(old_ent, fields="creative{object_story_spec,asset_feed_spec}")["creative"]
    afs=copy.deepcopy(src["asset_feed_spec"])
    for im in afs["images"]:
        im["hash"]= hf if im["adlabels"][0]["name"]=="feed" else hv
    afs["titles"]=[{"text":title}]
    if body: afs["bodies"]=[{"text":body}]
    for b in afs["bodies"]: b["text"]=b["text"].replace("(U.S. and Canadian time zones)","(U.S. time zones)")
    for k in ("optimization_type","reasons_to_shop","shops_bundle"): afs.pop(k,None)
    cr=meta.post(f"{A}/adcreatives", name=f"NY27 · {img}", object_story_spec={"page_id":src["object_story_spec"]["page_id"],"instagram_user_id":src["object_story_spec"]["instagram_user_id"]}, asset_feed_spec=afs)
    targets=[(ENT,"ENT",old_ent)]+([(RT,"RT",old_rt)] if old_rt else [])
    for asid,pre,old in targets:
        ad=meta.post(f"{A}/ads", adset_id=asid, name=f"{pre} · NY27 · {title}", creative={"creative_id":cr["id"]}, status="ACTIVE")
        meta.post(old, status="PAUSED")
        log.append(f"{pre}: nuevo {ad['id']} ({title}); pausado {old}")
meta.post("120258525011130196", status="PAUSED"); log.append("INT: pausado Less overwhelm (gorro de Santa) 120258525011130196")
print("\n".join(log))
json.dump(log, open("/home/user/MetaADS2026/build/launch_newyear_ene2027_log.json","w"), ensure_ascii=False, indent=1)
