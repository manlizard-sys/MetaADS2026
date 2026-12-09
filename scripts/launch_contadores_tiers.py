"""Contadores ad set, final structure (approved Dec 10 2026): 5 ads at $25/day.

Bookkeeper rates from Josue (Dec 10): entry from $13.70/hr, intermediate $20/hr, advanced (5+ yrs) $25.60/hr.
U.S. comparison: BLS OEWS May 2025, SOC 43-3031 hourly wage (25th pct $20.92, median $24.36, 75th pct $29.55);
total cost = wage / 0.685 (BLS ECEC June 2026, full-time private industry). Orchid confirmed its rates are all in
and that $1,100/month still applies to a general assistant (Dec 10).
Every ad has its own copy and opens with "Not a job post".

--mark   : adds 🟣 to the Contadores and Six figure ad sets and ads (already created ones).
--create : 3 photo ads (one per tier), 1 carousel (3 tiers, Orchid style) and "Save $30,000+"; pauses
           "Under $7/hr" and the old "Save $40,000" ad; ad set budget to $25/day. Ad set stays PAUSED.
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

NOT_JOB = "Not a job post: this ad is for accounting and tax firms hiring help."
BENEFITS = """✓ Bilingual, working your U.S. hours from Colombia
✓ Selected by people, not AI
✓ HR support and free replacement from Orchid"""
CTA_LINE = 'Tap "I\'m interested" to book a free 30-minute call.'

COPY = {
    "entry": ("Entry", "Entry-level bookkeeper from $13.70/hr", "All in · About 55% less", f"""{NOT_JOB}

Tax season 2027 is coming. An entry-level Orchid bookkeeper takes the routine work off your desk: data entry, document collection, client reminders and scheduling.

From $13.70/hr, all in. A U.S. entry-level bookkeeper costs about $30.54/hr once payroll taxes and benefits are added (BLS). That's about 55% less.

{BENEFITS}

{CTA_LINE}

{CLOSE}"""),
    "inter": ("Intermedio", "Experienced bookkeeper, $20/hr all in", "All in · About 44% less", f"""{NOT_JOB}

You need someone who already knows the work. An intermediate Orchid bookkeeper handles reconciliations, accounts payable and receivable, and keeps client books current between your reviews.

$20/hr, all in. A mid-level U.S. bookkeeper costs about $35.56/hr once payroll taxes and benefits are added (BLS). That's about 44% less.

{BENEFITS}

{CTA_LINE}

{CLOSE}"""),
    "adv": ("Avanzado", "Senior bookkeeper, 5+ years, $25.60/hr", "All in · About 41% less", f"""{NOT_JOB}

5+ years of experience, ready for your busiest season. An advanced Orchid bookkeeper can run full-cycle bookkeeping, month-end close and payroll prep, so you can focus on review and advisory work.

$25.60/hr, all in. A senior U.S. bookkeeper costs about $43.14/hr once payroll taxes and benefits are added (BLS). That's about 41% less.

{BENEFITS}

{CTA_LINE}

{CLOSE}"""),
}

CAR_BODY = f"""{NOT_JOB}

How much experience does your firm need this tax season? Pick the level:
• Entry level: from $13.70/hr
• Intermediate: $20/hr
• Advanced, 5+ years: $25.60/hr

All in, bilingual, working your U.S. hours. Swipe to compare each level with what it costs in the U.S., then tap "I'm interested" for a free 30-minute call.

{CLOSE}"""

SAVE_BODY = f"""{NOT_JOB}

A full-time bookkeeper in the U.S. costs $30 to $43 an hour once payroll taxes and benefits are added (BLS). Orchid bookkeepers cost $13.70 to $25.60 an hour, all in. That's $30,000+ saved per year on one full-time hire.

Choose the level you need, from entry level to 5+ years of experience.

{BENEFITS}

Book a free 30-minute call and have help in place before tax season.

{CLOSE}"""

if "--mark" in sys.argv:
    # Purple circle on the Contadores and Six figure ad sets and all their ads, to spot them in Ads Manager.
    for key in ("contadores", "six_figure"):
        ids = [o[key]["adset_id"]] + [a["ad_id"] for a in o[key]["ads"]]
        for i in ids:
            name = get(i, fields="name")["name"]
            if not name.startswith("🟣"):
                post(i, name=f"🟣 {name}"); print("🟣", name)
    sys.exit()

if "--create" not in sys.argv:
    for k, (_, title, desc, b) in COPY.items():
        print(f"## {title} | {desc}\n{b}\n-----")
    print(CAR_BODY, "\n-----\n", SAVE_BODY)
    sys.exit("Vista previa. Nada cambió.")

c = o["contadores"]
h = {}
for k in COPY:
    for f in (f"photo_{k}_4x5", f"photo_{k}_9x16", f"brand_{k}_1x1"):
        with open(IMG / f"{f}.png", "rb") as fh:
            r = post(f"{ACT}/adimages", files={"filename": (f"contadores_{f}.png", fh, "image/png")})
        h[f] = next(iter(r["images"].values()))["hash"]
for f in ("save_4x5", "save_9x16"):
    with open(IMG / f"{f}.png", "rb") as fh:
        r = post(f"{ACT}/adimages", files={"filename": (f"contadores_{f}.png", fh, "image/png")})
    h[f] = next(iter(r["images"].values()))["hash"]
print("Imágenes:", h)

tmpl = get(o["leads_v2"]["ads"][0]["creative_id"], fields="asset_feed_spec,degrees_of_freedom_spec")
cta = {"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}
new = []
def pac(name, feed, vert, b, title, desc):
    afs = copy.deepcopy(tmpl["asset_feed_spec"])
    feed_lab, vert_lab = afs["images"][0]["adlabels"], afs["images"][1]["adlabels"]
    afs["images"] = [{"hash": h[feed], "adlabels": feed_lab}, {"hash": h[vert], "adlabels": vert_lab}]
    afs["bodies"], afs["titles"], afs["descriptions"] = [{"text": b}], [{"text": title}], [{"text": desc}]
    afs["call_to_actions"] = [cta]
    cr = post(f"{ACT}/adcreatives", name=name, object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
              asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"], url_tags=TAGS)
    new.append((name, cr["id"]))


for k, (label, title, desc, b) in COPY.items():
    pac(f"🟣 Contadores · {label} · Foto", f"photo_{k}_4x5", f"photo_{k}_9x16", b, title, desc)
pac("🟣 Contadores · Save $30,000+", "save_4x5", "save_9x16", SAVE_BODY,
    "Save $30,000+ a year on a bookkeeper", "Entry to 5+ years · All in")

cards = [("entry", "Entry level · from $13.70/hr", "All in · ~55% less than U.S. cost"),
         ("inter", "Intermediate · $20/hr", "All in · ~44% less than U.S. cost"),
         ("adv", "Advanced, 5+ years · $25.60/hr", "All in · ~41% less than U.S. cost")]
car = post(f"{ACT}/adcreatives", name="🟣 Contadores · Carrusel niveles", url_tags=TAGS, object_story_spec={
    "page_id": PAGE, "instagram_user_id": IG,
    "link_data": {"link": "http://fb.me/", "message": CAR_BODY, "call_to_action": cta, "multi_share_end_card": False,
                  "multi_share_optimized": False, "child_attachments": [
                      {"link": "http://fb.me/", "image_hash": h[f"brand_{k}_1x1"], "name": n, "description": d,
                       "call_to_action": cta} for k, n, d in cards]}})
new.append(("🟣 Contadores · Carrusel niveles", car["id"]))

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
