"""Dec 9 2026 (meeting with Josue, Dec 8): two new ad sets in the Leads Dic 2026 campaign.

1. Contadores: only accountants & tax preparers. $20/day until Dec 21. Accounting job titles + Tax
   preparation interest, 35-64, US + CA (no QC), form v3.
2. Six figure: Orchid's own story (six-figure company in 12 months, 100% team in Colombia).
   Same zip-code audience as Hanukkah, 35-64. Starts Dec 13 00:00 ET (after Hanukkah), $35/day
   until Dec 21, form v3. 2 ads: photo (Andrea + Josue) and text-only.

--create   creates everything with ad sets PAUSED (to review previews).
--activate turns both ad sets on, sets v2 age to 35-64 and pauses the v2 Accounting ad.
"""
import copy, json, sys
from meta import get, post, BUILD

ACT, PAGE, IG = "act_1806647434085082", "1132642053254708", "17841430599113385"
P = BUILD / "leads-dic2026.json"
o = json.load(open(P))
FORM = "2199090954333696"  # form v3 (conditional logic)
CLOSE = "Looking for a job instead? This ad is for employers."
CHECKS = """✓ Selected by people, not AI
✓ Ongoing HR support from Orchid
✓ Free replacement if it's not the right fit"""

ACC_BODY = f"""Only for accountants and tax preparers hiring help (not a job post).

Tax season 2027 starts in about 7 weeks. Get help in place now: an Orchid professional handles document collection, client reminders, data entry, scheduling and inbox triage. Bilingual, working your U.S. hours from Colombia.

{CHECKS}
✓ About 60% less than a U.S. hire

Book a free 30-minute call now, so your new help is trained before the rush.

{CLOSE}"""

SIX_BODY = f"""We built a six-figure company in 12 months with 100% of our team in Colombia. Now we help U.S. business owners do the same.

Orchid matches you with a bilingual professional who handles calls, inbox, scheduling, follow-ups and admin during your U.S. hours.

{CHECKS}
✓ Plans from $1,100/month for entry-level roles

Business owners hiring help (not a job post): tap "I'm interested" and book a free 30-minute call.

{CLOSE}"""

ACC_POSITIONS = [
    ("107452832618122", "Certified Public Accountant"), ("347436648798594", "Certified Public Accountant (CPA)"),
    ("146778582007205", "Tax Manager, CPA"), ("1404925849813511", "Tax Preparer"),
    ("799150493499562", "Income Tax Preparer"), ("346943985512525", "Tax Accountant"),
    ("110370332347222", "Accounting & Tax Manager"), ("112926212054966", "Accountant"),
    ("105525432814378", "Chartered accountant"),
]

HORA_BODY = f"""Only for accountants and tax preparers hiring help (not a job post).

A U.S. bookkeeping clerk costs about $24/hr before taxes and benefits. An Orchid entry-level assistant costs under $7/hr, all in: bilingual, working your U.S. hours from Colombia, managed by Orchid.

Hand off document collection, client reminders, data entry, scheduling and inbox triage before tax season 2027.

{CHECKS}

Book a free 30-minute call.

{CLOSE}"""

if "--add-hora" in sys.argv:
    # 2nd ad for Contadores (Dec 9): hourly comparison, entry-level plan $1,100/month (~$6.55/hr).
    h = {}
    for n in ("hora_4x5", "hora_9x16"):
        with open(BUILD / "creatives" / "contadores" / f"{n}.png", "rb") as f:
            r = post(f"{ACT}/adimages", files={"filename": (f"contadores_{n}.png", f, "image/png")})
        h[n] = next(iter(r["images"].values()))["hash"]
    tmpl = get(o["leads_v2"]["ads"][0]["creative_id"], fields="asset_feed_spec,degrees_of_freedom_spec")
    afs = copy.deepcopy(tmpl["asset_feed_spec"])
    feed_lab, vert_lab = afs["images"][0]["adlabels"], afs["images"][1]["adlabels"]
    afs["images"] = [{"hash": h["hora_4x5"], "adlabels": feed_lab}, {"hash": h["hora_9x16"], "adlabels": vert_lab}]
    afs["bodies"], afs["titles"] = [{"text": HORA_BODY}], [{"text": "Admin help for your firm under $7/hr"}]
    afs["descriptions"] = [{"text": "Entry-level plan · $1,100/month"}]
    afs["call_to_actions"] = [{"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}]
    c = post(f"{ACT}/adcreatives", name="Contadores · Under $7/hr", object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
             asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"],
             url_tags="utm_source=facebook&utm_medium=paid_social&utm_campaign=leads_dic26_contadores&utm_content={{ad.name}}")
    ad = post(f"{ACT}/ads", name="Contadores · Under $7/hr", adset_id=o["contadores"]["adset_id"], creative={"creative_id": c["id"]}, status="ACTIVE")
    o["contadores"]["ads"].append({"name": "Contadores · Under $7/hr", "ad_id": ad["id"], "creative_id": c["id"], "form": "v3"})
    o["contadores"]["image_hashes"].update(h)
    json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)
    print("Anuncio", ad["id"])
    sys.exit()

if "--create" in sys.argv:
    h = {}
    for n, path in [("acc", "contadores/contadores_4x5"), ("acc_v", "contadores/contadores_9x16"),
                    ("sf_foto", "six_figure/six_figure_foto_4x5"), ("sf_foto_v", "six_figure/six_figure_foto_9x16"),
                    ("sf_texto", "six_figure/six_figure_texto_4x5"), ("sf_texto_v", "six_figure/six_figure_texto_9x16")]:
        with open(BUILD / "creatives" / f"{path}.png", "rb") as f:
            r = post(f"{ACT}/adimages", files={"filename": (path.split("/")[1] + ".png", f, "image/png")})
        h[n] = next(iter(r["images"].values()))["hash"]
    print("Imágenes:", h)

    base = dict(campaign_id=o["leads"]["campaign_id"], status="PAUSED", billing_event="IMPRESSIONS",
                bid_strategy="LOWEST_COST_WITHOUT_CAP", optimization_goal="LEAD_GENERATION",
                destination_type="ON_AD", promoted_object={"page_id": PAGE}, end_time="2026-12-21T00:00:00-05:00")

    tg = get(o["leads_v2"]["adset_id"], fields="targeting")["targeting"]
    tg.update(age_min=35, age_max=64)
    tg["flexible_spec"] = [{"work_positions": [{"id": i, "name": n} for i, n in ACC_POSITIONS],
                            "interests": [{"id": "6003122830124", "name": "Tax preparation"}]}]
    acc_set = post(f"{ACT}/adsets", name="Contadores · Only accountants & tax preparers · US + CA · 35-64 · Form v3",
                   daily_budget=2000, targeting=tg, **base)
    print("Conjunto contadores:", acc_set["id"])

    tgh = get(o["hanukkah"]["adset_id"], fields="targeting")["targeting"]
    tgh.update(age_min=35, age_max=64)
    sf_set = post(f"{ACT}/adsets", name="Six figure · Zonas + dueños/cargos · US + CA · 35-64 · Form v3",
                  daily_budget=3500, start_time="2026-12-13T00:00:00-05:00", targeting=tgh, **base)
    print("Conjunto six figure:", sf_set["id"])

    tmpl = get(o["leads_v2"]["ads"][0]["creative_id"], fields="asset_feed_spec,degrees_of_freedom_spec")

    def creative(name, img, body, title, desc, campaign_tag):
        afs = copy.deepcopy(tmpl["asset_feed_spec"])
        feed_lab, vert_lab = afs["images"][0]["adlabels"], afs["images"][1]["adlabels"]
        afs["images"] = [{"hash": h[img], "adlabels": feed_lab}, {"hash": h[f"{img}_v"], "adlabels": vert_lab}]
        afs["bodies"], afs["titles"], afs["descriptions"] = [{"text": body}], [{"text": title}], [{"text": desc}]
        afs["call_to_actions"] = [{"type": "SIGN_UP", "value": {"lead_gen_form_id": FORM}}]
        tags = f"utm_source=facebook&utm_medium=paid_social&utm_campaign={campaign_tag}&utm_content={{{{ad.name}}}}"
        return post(f"{ACT}/adcreatives", name=name, object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
                    asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"], url_tags=tags)

    plan = [
        (acc_set, "Contadores · Only accountants", creative("Contadores · Only accountants", "acc", ACC_BODY,
         "Only for accountants & tax preparers", "Bilingual support · Your hours", "leads_dic26_contadores")),
        (sf_set, "Six figure · Foto", creative("Six figure · Foto", "sf_foto", SIX_BODY,
         "Our whole team is in Colombia", "Free 30-min call · No commitment", "leads_dic26_sixfigure")),
        (sf_set, "Six figure · Texto", creative("Six figure · Texto", "sf_texto", SIX_BODY,
         "Build your team the way we built ours", "Free 30-min call · No commitment", "leads_dic26_sixfigure")),
    ]
    out = {"contadores": {"adset_id": acc_set["id"], "ads": []}, "six_figure": {"adset_id": sf_set["id"], "ads": []}}
    for aset, name, c in plan:
        ad = post(f"{ACT}/ads", name=name, adset_id=aset["id"], creative={"creative_id": c["id"]}, status="ACTIVE")
        key = "contadores" if aset is acc_set else "six_figure"
        out[key]["ads"].append({"name": name, "ad_id": ad["id"], "creative_id": c["id"], "form": "v3"})
        print("Anuncio", name, ad["id"])
    for k, v in out.items():
        v["form_id"], v["image_hashes"] = FORM, h
        o[k] = v
    json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)

elif "--activate" in sys.argv:
    post(o["contadores"]["adset_id"], status="ACTIVE"); print("Contadores ACTIVO")
    post(o["six_figure"]["adset_id"], status="ACTIVE"); print("Six figure ACTIVO (arranca el 13 dic)")
    tg = get(o["leads_v2"]["adset_id"], fields="targeting")["targeting"]
    tg.update(age_min=35, age_max=64)
    post(o["leads_v2"]["adset_id"], targeting=tg); print("v2: edad 35-64")
    acc = next(a for a in o["leads_v2"]["ads"] if a["name"] == "Accounting")
    post(acc["ad_id"], status="PAUSED"); acc["status"] = "PAUSED"; print("v2 Accounting PAUSADO")
    json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)
else:
    print(ACC_BODY, "\n-----\n", SIX_BODY)
