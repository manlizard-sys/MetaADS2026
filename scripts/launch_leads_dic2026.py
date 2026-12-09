"""Leads broad + instant form + engagement holiday, Dec 2026 (plan: build/plan_leads_dic2026.md, copy: build/copy_leads_dic2026.md).

Creates everything PAUSED; --activate turns on the two campaigns. IDs are saved to build/leads-dic2026.json.
Token comes from env (never printed). Page token for the form is fetched at run time.
"""
import datetime as dt, json, pathlib, re, sys, requests
from meta import get, post, GRAPH, _handle, BUILD

ACT, PAGE, IG = "act_1806647434085082", "1132642053254708", "17841430599113385"
LEADS_EXCL = "120257005715340196"      # WEB - Leads 180D
DOF_SOURCE_AD_CAMPAIGN = "120257823104710196"
ET = dt.timezone(dt.timedelta(hours=-5))
END_LEADS = dt.datetime(2026, 12, 21, 0, 0, tzinfo=ET)
CR = BUILD / "creatives/dec2026/fixed"
CR0 = BUILD / "creatives/dec2026"
BOOK = ("https://go.orchidpros.com/book-a-call?utm_source=facebook&utm_medium=paid_social"
        "&utm_campaign=leads_dic26_if&utm_content=instant_form_thanks")
URL_TAGS = "utm_source=facebook&utm_medium=paid_social&utm_campaign={campaign}&utm_term={{{{adset.name}}}}&utm_content={{{{ad.name}}}}"

GEO = {"geo_locations": {"countries": ["US", "CA"], "location_types": ["home", "recent"]},
       "excluded_geo_locations": {"regions": [{"key": "535"}]},  # Quebec
       "age_min": 30, "age_max": 65,
       "targeting_automation": {"advantage_audience": 0},
       "publisher_platforms": ["facebook", "instagram"],
       "facebook_positions": ["feed", "profile_feed", "story", "facebook_reels"],
       "instagram_positions": ["stream", "story", "reels", "profile_feed"],
       "device_platforms": ["mobile", "desktop"]}

FORM = {
    "name": "Orchid · Broad · Higher intent · Dic 2026",
    "locale": "EN_US",
    "is_optimized_for_quality": "true",
    "block_display_for_non_targeted_viewer": "true",
    "context_card": json.dumps({"title": "Book a free 30-minute call", "style": "LIST_STYLE", "content": [
        "Bilingual professionals who work your hours",
        "Selected by people, not AI",
        "Ongoing HR support from Orchid",
        "Free replacement if it's not the right fit"]}),
    "questions": json.dumps([
        {"type": "CUSTOM", "key": "hire_or_job", "label": "Are you hiring or looking for a job?",
         "options": [{"key": "hire", "value": "I want to hire."}, {"key": "job", "value": "I'm looking for a job."}]},
        {"type": "CUSTOM", "key": "business_type", "label": "What type of business do you run?",
         "options": [{"key": "healthcare", "value": "Healthcare practice (medical, dental, therapy, chiro)"},
                     {"key": "real_estate", "value": "Real estate or mortgage"},
                     {"key": "accounting", "value": "Accounting, bookkeeping or tax"},
                     {"key": "finance", "value": "Finance or insurance"},
                     {"key": "home_services", "value": "Home services or construction"},
                     {"key": "ecommerce", "value": "E-commerce"},
                     {"key": "professional", "value": "Professional services (legal, consulting, agency)"},
                     {"key": "other", "value": "Other"}]},
        {"type": "CUSTOM", "key": "start_timing", "label": "When would you like help to start?",
         "options": [{"key": "30d", "value": "In the next 30 days"}, {"key": "1_3m", "value": "In 1–3 months"},
                     {"key": "exploring", "value": "Just exploring"}]},
        {"type": "FULL_NAME"}, {"type": "EMAIL"}, {"type": "PHONE"}]),
    "privacy_policy": json.dumps({"url": "https://orchidpros.com/privacy-policy-2/", "link_text": "Privacy Policy"}),
    "thank_you_page": json.dumps({
        "title": "Thanks! Pick a time for your free call",
        "body": "Choose a 30-minute slot that works for you. If you'd rather wait, our team will reach out within one business day.",
        "button_type": "VIEW_WEBSITE", "button_text": "Pick a time", "website_url": BOOK}),
    "follow_up_action_url": BOOK,
}


def copy_blocks():
    """Parse the 5 vertical ads from build/copy_leads_dic2026.md."""
    md = (BUILD / "copy_leads_dic2026.md").read_text()
    out = []
    for m in re.finditer(r"## \d · (.+?)\n\*\*Primary text\*\*\n(.+?)\n\n\*\*Headline:\*\* (.+?)\n\*\*Description:\*\* (.+?)\n", md, re.S):
        out.append({"name": m.group(1).split(" (")[0].strip(), "body": m.group(2).strip(), "title": m.group(3).strip(), "desc": m.group(4).strip()})
    assert len(out) == 5, out
    return out


ENGAGE = [
    ("gift_time", CR / "gift_time.png", "Know a business owner who does it all? Tag them. 🎁 The best gift for someone who never stops is a few hours back.", "LEARN_MORE", "https://orchidpros.com/"),
    ("reloj_arena", CR0 / "reloj_arena.png", "All we want for Christmas is time. If you run a business, you know the feeling. What's the first task you'd hand off? 👇", "LEARN_MORE", "https://orchidpros.com/"),
    ("new_year_resolution", CR / "new_year_resolution.png", "What's your business's New Year's resolution? Ours for you: stop answering emails at 10 PM. Book a free 30-minute call and see what you could delegate in 2027.", "BOOK_TRAVEL",
     "https://go.orchidpros.com/book-a-call?utm_source=meta&utm_medium=paid&utm_campaign=engagement_dic26&utm_content=new_year_resolution"),
]
LEAD_IMGS = [CR0 / "40k_less.png", CR / "save_40k.png", CR / "get_help.png",
             CR / "40k_less_9x16.png", CR / "save_40k_9x16.png", CR / "get_help_9x16.png"]

ads_copy = copy_blocks()
for a in ads_copy:
    print(f"- {a['name']}: {a['title']} | {a['desc']} | {len(a['body'])} chars")
if "--apply" not in sys.argv:
    sys.exit("\nVista previa. Nada cambió. --apply crea todo en pausa; --apply --activate lo enciende.")

out = {"created_at": dt.datetime.now(dt.timezone.utc).isoformat()}
# 1) images
hashes = {}
for p in LEAD_IMGS + [e[1] for e in ENGAGE]:
    with open(p, "rb") as f:
        r = post(f"{ACT}/adimages", files={"filename": (p.name, f, "image/png")})
    hashes[p.name] = next(iter(r["images"].values()))["hash"]
out["image_hashes"] = hashes
print(f"Imágenes subidas: {len(hashes)}")

# 2) form
page_token = next(p["access_token"] for p in get("me/accounts", fields="id,access_token")["data"] if p["id"] == PAGE)
r = _handle(requests.post(f"{GRAPH}/{PAGE}/leadgen_forms", headers={"Authorization": f"Bearer {page_token}"}, data=FORM, timeout=60))
out["form_id"] = form_id = r["id"]
print(f"Formulario creado: {form_id}")

src_cr = get(f"{DOF_SOURCE_AD_CAMPAIGN}/ads", fields="creative{id}", limit=1)["data"][0]["creative"]["id"]
dof_src = get(src_cr, fields="degrees_of_freedom_spec")["degrees_of_freedom_spec"]
dof = {"creative_features_spec": dof_src["creative_features_spec"]}

# 3) leads campaign
camp = post(f"{ACT}/campaigns", name="🟢 Orchid · Leads · Broad IF · Dic 2026", objective="OUTCOME_LEADS",
            special_ad_categories=[], status="PAUSED", is_adset_budget_sharing_enabled=False)
aset = post(f"{ACT}/adsets", name="Broad · US + CA (sin QC) · 30-65 · Form higher intent",
            campaign_id=camp["id"], daily_budget=5500, end_time=END_LEADS.isoformat(), status="ACTIVE",
            billing_event="IMPRESSIONS", bid_strategy="LOWEST_COST_WITHOUT_CAP",
            optimization_goal="LEAD_GENERATION", destination_type="ON_AD", promoted_object={"page_id": PAGE},
            targeting={**GEO, "excluded_custom_audiences": [{"id": LEADS_EXCL}]})
out["leads"] = {"campaign_id": camp["id"], "adset_id": aset["id"], "ads": []}
for a in ads_copy:
    spec = dict(
        name=f"Leads Dic26 · {a['name']}",
        object_story_spec={"page_id": PAGE, "instagram_user_id": IG, "link_data": {
            "link": "http://fb.me/", "message": a["body"], "name": a["title"], "description": a["desc"],
            "call_to_action": {"type": "SIGN_UP", "value": {"lead_gen_form_id": form_id}}}},
        asset_feed_spec={"images": [{"hash": hashes[p.name]} for p in LEAD_IMGS],
                         "bodies": [{"text": a["body"]}], "titles": [{"text": a["title"]}],
                         "descriptions": [{"text": a["desc"]}], "optimization_type": "DEGREES_OF_FREEDOM"},
        degrees_of_freedom_spec=dof,
        url_tags=URL_TAGS.format(campaign="leads_dic26_if"))
    c = post(f"{ACT}/adcreatives", **spec)
    ad = post(f"{ACT}/ads", name=f"{a['name']} · 3 morados", adset_id=aset["id"], creative={"creative_id": c["id"]}, status="ACTIVE")
    out["leads"]["ads"].append({"name": a["name"], "ad_id": ad["id"], "creative_id": c["id"]})
    print(f"Anuncio {a['name']}: {ad['id']}")

# 4) engagement campaign
ecamp = post(f"{ACT}/campaigns", name="🟢 Orchid · Engagement · Holiday · Dic 2026", objective="OUTCOME_ENGAGEMENT",
             special_ad_categories=[], status="PAUSED", is_adset_budget_sharing_enabled=False)
easet = post(f"{ACT}/adsets", name="US + CA (sin QC) · 30-65 · Interacción", campaign_id=ecamp["id"], daily_budget=600,
             status="ACTIVE", billing_event="IMPRESSIONS", bid_strategy="LOWEST_COST_WITHOUT_CAP",
             optimization_goal="POST_ENGAGEMENT", destination_type="ON_POST", targeting=GEO)
out["engagement"] = {"campaign_id": ecamp["id"], "adset_id": easet["id"], "ads": []}
for name, path, text, cta, link in ENGAGE:
    c = post(f"{ACT}/adcreatives", name=f"Engagement Dic26 · {name}",
             object_story_spec={"page_id": PAGE, "instagram_user_id": IG, "link_data": {
                 "link": link, "message": text, "image_hash": hashes[path.name],
                 "call_to_action": {"type": cta, "value": {"link": link}}}},
             degrees_of_freedom_spec=dof)
    ad = post(f"{ACT}/ads", name=name, adset_id=easet["id"], creative={"creative_id": c["id"]}, status="ACTIVE")
    out["engagement"]["ads"].append({"name": name, "ad_id": ad["id"], "creative_id": c["id"]})
    print(f"Engagement {name}: {ad['id']}")

(BUILD / "leads-dic2026.json").write_text(json.dumps(out, indent=2, ensure_ascii=False))
if "--activate" in sys.argv:
    post(camp["id"], status="ACTIVE"); post(ecamp["id"], status="ACTIVE")
    print("Campañas ACTIVAS")
else:
    print("Todo creado en PAUSA (campañas). Revisa y ejecuta la activación.")
