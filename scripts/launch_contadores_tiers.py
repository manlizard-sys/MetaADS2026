"""Contadores ad set, final structure (approved Dec 10 2026): 5 ads at $25/day.

Bookkeeper rates from Josue (Dec 10): entry from $13.70/hr, intermediate $20/hr, advanced (5+ yrs) $25.60/hr.
U.S. comparison: BLS OEWS May 2025, SOC 43-3031 hourly wage (25th pct $20.92, median $24.36, 75th pct $29.55),
always labeled "wage only, plus taxes & benefits". No "all-in" or % savings claim until Orchid confirms it.

--create : 3 photo ads (one per tier) + 1 carousel (3 tiers, Orchid style); pauses "Under $7/hr" and the
           old "Save $40,000" ad; ad set budget to $25/day. The ad set stays as it is (PAUSED until activation).
Ad 5 ("Save $30,000+") is NOT created here: the yearly saving only holds if Orchid's rates are all-in.
Activation (ad sets on, v2 age 35-64, v2 Accounting paused): scripts/launch_contadores_sixfigure.py --activate
"""
import copy, json, sys
from meta import get, post, BUILD

ACT, PAGE, IG = "act_1806647434085082", "1132642053254708", "17841430599113385"
P = BUILD / "leads-dic2026.json"
o = json.load(open(P))
FORM = "2199090954333696"  # form v3
IMG = BUILD / "creatives" / "tiers"
TAGS = "utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_contadores&utm_content={{ad.name}}"
CLOSE = "Looking for a job instead? This ad is for employers."
CHECKS = """✓ Selected by people, not AI
✓ Ongoing HR support from Orchid
✓ Free replacement if it's not the right fit"""

TIERS = {
    "entry": ("Entry", "An entry-level bookkeeper from Orchid starts at $13.70/hr. In the U.S., an entry-level bookkeeper earns about $20.92/hr in wages alone (BLS), before payroll taxes and benefits.",
              "Entry-level bookkeeper from $13.70/hr"),
    "inter": ("Intermedio", "An experienced bookkeeper from Orchid costs $20/hr. In the U.S., a mid-level bookkeeper earns about $24.36/hr in wages alone (BLS median), before payroll taxes and benefits.",
              "Experienced bookkeeper, $20/hr"),
    "adv": ("Avanzado", "A senior Orchid bookkeeper with 5+ years of experience costs $25.60/hr. In the U.S., a senior bookkeeper earns about $29.55/hr in wages alone (BLS), before payroll taxes and benefits.",
            "Senior bookkeeper, 5+ years, $25.60/hr"),
}


def body(line):
    return f"""Only for accountants and tax preparers hiring help (not a job post).

{line}

Your bookkeeper handles data entry, reconciliations, document collection and client reminders. Bilingual, working your U.S. hours from Colombia.

{CHECKS}

Book a free 30-minute call before tax season 2027.

{CLOSE}"""


CAR_BODY = f"""Only for accountants and tax preparers hiring help (not a job post).

Pick the level your firm needs: entry level from $13.70/hr, intermediate $20/hr, or advanced (5+ years) $25.60/hr. Bilingual bookkeepers working your U.S. hours, vetted and supported by Orchid.

Swipe, then tap "I'm interested" for a free 30-minute call. {CLOSE}"""

if "--create" not in sys.argv:
    for k, (_, line, title) in TIERS.items():
        print(title, "\n", body(line), "\n-----")
    print(CAR_BODY)
    sys.exit("Vista previa. Nada cambió.")

c = o["contadores"]
h = {}
for k in TIERS:
    for f in (f"photo_{k}_4x5", f"photo_{k}_9x16", f"brand_{k}_1x1"):
        with open(IMG / f"{f}.png", "rb") as fh:
            r = post(f"{ACT}/adimages", files={"filename": (f"contadores_{f}.png", fh, "image/png")})
        h[f] = next(iter(r["images"].values()))["hash"]
print("Imágenes:", h)

tmpl = get(o["leads_v2"]["ads"][0]["creative_id"], fields="asset_feed_spec,degrees_of_freedom_spec")
cta = {"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}
new = []
for k, (label, line, title) in TIERS.items():
    afs = copy.deepcopy(tmpl["asset_feed_spec"])
    feed_lab, vert_lab = afs["images"][0]["adlabels"], afs["images"][1]["adlabels"]
    afs["images"] = [{"hash": h[f"photo_{k}_4x5"], "adlabels": feed_lab}, {"hash": h[f"photo_{k}_9x16"], "adlabels": vert_lab}]
    afs["bodies"], afs["titles"] = [{"text": body(line)}], [{"text": title}]
    afs["descriptions"] = [{"text": "Bilingual · Your U.S. hours"}]
    afs["call_to_actions"] = [cta]
    name = f"Contadores · {label} · Foto"
    cr = post(f"{ACT}/adcreatives", name=name, object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
              asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"], url_tags=TAGS)
    new.append((name, cr["id"]))

cards = [("entry", "Entry level · from $13.70/hr", "U.S. wage: $20.92/hr + benefits"),
         ("inter", "Intermediate · $20/hr", "U.S. wage: $24.36/hr + benefits"),
         ("adv", "Advanced, 5+ years · $25.60/hr", "U.S. wage: $29.55/hr + benefits")]
car = post(f"{ACT}/adcreatives", name="Contadores · Carrusel niveles", url_tags=TAGS, object_story_spec={
    "page_id": PAGE, "instagram_user_id": IG,
    "link_data": {"link": "http://fb.me/", "message": CAR_BODY, "call_to_action": cta, "multi_share_end_card": False,
                  "multi_share_optimized": False, "child_attachments": [
                      {"link": "http://fb.me/", "image_hash": h[f"brand_{k}_1x1"], "name": n, "description": d,
                       "call_to_action": cta} for k, n, d in cards]}})
new.append(("Contadores · Carrusel niveles", car["id"]))

for name, cid in new:
    ad = post(f"{ACT}/ads", name=name, adset_id=c["adset_id"], creative={"creative_id": cid}, status="ACTIVE")
    c["ads"].append({"name": name, "ad_id": ad["id"], "creative_id": cid, "form": "v3", "status": "ACTIVE"})
    print("Anuncio", name, ad["id"])

for a in c["ads"]:
    if a["name"] in ("Contadores · Only accountants", "Contadores · Under $7/hr"):
        post(a["ad_id"], status="PAUSED"); a["status"] = "PAUSED"; print("Pausado:", a["name"])

post(c["adset_id"], daily_budget=2500); print("Contadores: $25/día")
c["image_hashes"].update(h)
json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)
