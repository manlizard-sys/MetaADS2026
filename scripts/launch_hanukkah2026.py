"""Hanukkah 2026 test (Dec 3-12): new ad set in the Leads Dic 2026 campaign.

Geo: 53 zip/FSA codes (build/geo_hanukkah2026.json) + v2 owner/job-title targeting + form v2.
No religion targeting (Meta policy): neighborhoods only. Copy celebrates the holiday without
addressing the viewer's religion. 3 ads: 2 single-image PAC (4:5 feed / 9:16 vert) + 1 carousel.
Creates everything PAUSED; --activate turns the ad set on.
"""
import copy, json, sys
from meta import get, post, BUILD

ACT, PAGE, IG = "act_1806647434085082", "1132642053254708", "17841430599113385"
P = BUILD / "leads-dic2026.json"
o = json.load(open(P))
FORM = o["leads_v2"]["form_id"]
GEO = json.load(open(BUILD / "geo_hanukkah2026.json"))
IMG = BUILD / "creatives" / "hanukkah2026"
CLOSE = "Looking for a job instead? This ad is for employers."
TAGS = "utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_hanukkah&utm_content={{ad.name}}"

A_BODY = f"""Happy Hanukkah from Orchid. 8 nights, 8 tasks off your plate:

1. Answering every call yourself
2. Sorting a full inbox
3. Booking and rescheduling meetings
4. Chasing follow-ups
5. Updating your CRM
6. Sending invoices
7. Organizing documents
8. Working late to catch up

A bilingual virtual assistant who works your U.S. hours can take all eight, for about 60% less than a U.S. hire.

Business owners hiring help (not a job post): tap "I'm interested" and pick a time for a free 30-minute call.

{CLOSE}"""
B_BODY = f"""Business owners hiring help (not a job post): this season, give yourself the gift of time.

Orchid matches you with a bilingual professional who takes the calls, inbox, scheduling, follow-ups and invoices, during your U.S. hours.

✓ Selected by people, not AI
✓ Ongoing HR support from Orchid
✓ Free replacement if it's not the right fit
✓ About 60% less than a U.S. hire

Tap "I'm interested" and book a free 30-minute call. Happy Hanukkah from all of us at Orchid.

{CLOSE}"""
C_BODY = f"""Happy Hanukkah from Orchid. 8 nights, 8 tasks you could hand off: calls, inbox, meetings, follow-ups, CRM, invoices, documents, and those late nights catching up.

A bilingual VA who works your U.S. hours can take all eight. Swipe to see how, then tap "I'm interested" for a free 30-minute call.

Business owners hiring help, not a job post. {CLOSE}"""

if "--apply" not in sys.argv:
    for b in (A_BODY, B_BODY, C_BODY):
        print(b, "\n-----")
    sys.exit("Vista previa. Nada cambió.")

h = {}
for n in ("8nights_1", "8nights_2", "8nights_1_9x16", "8nights_2_9x16"):
    with open(IMG / f"{n}.png", "rb") as f:
        r = post(f"{ACT}/adimages", files={"filename": (f"hanukkah_{n}.png", f, "image/png")})
    h[n] = next(iter(r["images"].values()))["hash"]
print("Imágenes:", h)

tg = get(o["leads_v2"]["adset_id"], fields="targeting")["targeting"]
tg["geo_locations"] = GEO
tg.pop("excluded_geo_locations", None)
aset = post(f"{ACT}/adsets", name="Hanukkah · Zonas + dueños/cargos · US + CA · Form v2",
            campaign_id=o["leads"]["campaign_id"], daily_budget=1500, end_time="2026-12-13T00:00:00-05:00",
            status="PAUSED", billing_event="IMPRESSIONS", bid_strategy="LOWEST_COST_WITHOUT_CAP",
            optimization_goal="LEAD_GENERATION", destination_type="ON_AD", promoted_object={"page_id": PAGE}, targeting=tg)
print("Conjunto:", aset["id"])

tmpl = get(o["leads_v2"]["ads"][0]["creative_id"], fields="asset_feed_spec,degrees_of_freedom_spec")
ads = []


def single(name, img, body, title, desc):
    afs = copy.deepcopy(tmpl["asset_feed_spec"])
    feed_lab, vert_lab = afs["images"][0]["adlabels"], afs["images"][1]["adlabels"]
    afs["images"] = [{"hash": h[img], "adlabels": feed_lab}, {"hash": h[f"{img}_9x16"], "adlabels": vert_lab}]
    afs["bodies"], afs["titles"], afs["descriptions"] = [{"text": body}], [{"text": title}], [{"text": desc}]
    afs["call_to_actions"] = [{"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}]
    return post(f"{ACT}/adcreatives", name=f"Hanukkah · {name}", object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
                asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"], url_tags=TAGS)


creatives = [
    ("A · 8 tasks", single("A · 8 tasks", "8nights_1", A_BODY, "8 nights. 8 tasks off your plate.", "Free 30-min call · No commitment")),
    ("B · Take all eight", single("B · Take all eight", "8nights_2", B_BODY, "A bilingual VA can take all eight", "Free 30-min call · No commitment")),
]
cta = {"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}
car = post(f"{ACT}/adcreatives", name="Hanukkah · C · Carrusel", url_tags=TAGS, object_story_spec={
    "page_id": PAGE, "instagram_user_id": IG,
    "link_data": {"link": "http://fb.me/", "message": C_BODY, "call_to_action": cta, "multi_share_end_card": False,
                  "multi_share_optimized": False, "child_attachments": [
                      {"link": "http://fb.me/", "image_hash": h["8nights_1"], "name": "8 nights. 8 tasks off your plate.",
                       "description": "Free 30-min call", "call_to_action": cta},
                      {"link": "http://fb.me/", "image_hash": h["8nights_2"], "name": "A bilingual VA can take all eight",
                       "description": "60% less than a U.S. hire", "call_to_action": cta}]}})
creatives.append(("C · Carrusel", car))

for name, c in creatives:
    ad = post(f"{ACT}/ads", name=f"Hanukkah · {name}", adset_id=aset["id"], creative={"creative_id": c["id"]}, status="ACTIVE")
    ads.append({"name": name, "ad_id": ad["id"], "creative_id": c["id"], "status": "ACTIVE"})
    print("Anuncio", name, ad["id"])

o["hanukkah"] = {"form_id": FORM, "adset_id": aset["id"], "image_hashes": h, "ads": ads}
json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)
if "--activate" in sys.argv:
    post(aset["id"], status="ACTIVE"); print("Conjunto ACTIVO")
