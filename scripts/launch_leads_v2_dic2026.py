"""Leads Dic 2026 v2 (plan: build/plan_leads_v2_dic2026.md).

New anti job-seeker form, "not a job post" copy, owner/job-title targeting, new ad set in the same campaign,
5 PAC ads (4:5 feed / 9:16 stories-reels). Creates the ad set PAUSED; --activate turns it on.
"""
import copy, json, re, sys, requests
from meta import get, post, GRAPH, _handle, BUILD

ACT, PAGE, IG = "act_1806647434085082", "1132642053254708", "17841430599113385"
P = BUILD / "leads-dic2026.json"
o = json.load(open(P))
FLEX = json.load(open(BUILD / "targeting_v2_dic2026.json"))
v1form = o["form_id"]
BOOK = ("https://go.orchidpros.com/book-a-call?utm_source=facebook&utm_medium=paid_social"
        "&utm_campaign=leads_dic26_if_v2&utm_content=instant_form_thanks")
CLOSE = "Looking for a job instead? This ad is for employers."
FIRST = {
    "Entrepreneurs": "Business owners hiring help (not a job post): you didn't start a company to answer emails at 10 PM.",
    "Realtors": "Realtors and team leads hiring help (not a job post): every hour on admin is an hour you're not showing homes.",
    "Healthcare": "U.S. practice owners hiring front-desk help (not a job post): your front desk shouldn't depend on one overworked person.",
    "Finance": "Advisors hiring admin help (not a job post): the admin around every client is eating the time you should spend with them.",
    "Accounting": "Firm owners hiring help (not a job post): tax season is about 8 weeks away.",
}
PAIR = {"Entrepreneurs": "get_help", "Realtors": "40k_less", "Healthcare": "40k_less", "Finance": "save_40k", "Accounting": "save_40k"}

md = (BUILD / "copy_leads_dic2026.md").read_text()
copies = {m.group(1).split(" (")[0].strip(): (m.group(2).strip(), m.group(3).strip(), m.group(4).strip())
          for m in re.finditer(r"## \d · (.+?)\n\*\*Primary text\*\*\n(.+?)\n\n\*\*Headline:\*\* (.+?)\n\*\*Description:\*\* (.+?)\n", md, re.S)}
V2 = {}
for k, (body, title, desc) in copies.items():
    rest = body.split("\n\n", 1)[1]
    V2[k] = (f"{FIRST[k]}\n\n{rest}\n\n{CLOSE}", title, desc)

for k, (b, t, d) in V2.items():
    print(f"--- {k} · {PAIR[k]} · {t}\n{b}\n")
if "--apply" not in sys.argv:
    sys.exit("Vista previa. Nada cambió.")

# form v2
pt = next(p["access_token"] for p in get("me/accounts", fields="id,access_token")["data"] if p["id"] == PAGE)
H = {"Authorization": f"Bearer {pt}"}
old = _handle(requests.get(f"{GRAPH}/{v1form}", headers=H, params={"fields": "questions,privacy_policy_url,thank_you_page"}))
q_old = {q["key"]: q for q in old["questions"]}
biz = q_old["business_type"]; tim = q_old["start_timing"]
questions = [
    {"type": "CUSTOM", "key": "hire_or_job", "label": "Are you a business owner hiring help, or looking for a job?",
     "options": [{"key": "hire", "value": "I want to hire."}, {"key": "job", "value": "I'm looking for a job."}]},
    {"type": "CUSTOM", "key": "business_type", "label": biz["label"], "options": [{"key": x["key"], "value": x["value"]} for x in biz["options"]]},
    {"type": "CUSTOM", "key": "start_timing", "label": tim["label"], "options": [{"key": x["key"], "value": x["value"]} for x in tim["options"]]},
    {"type": "CUSTOM", "key": "business_name", "label": "Business name or website"},
    {"type": "FULL_NAME"}, {"type": "EMAIL"}, {"type": "PHONE"}]
FORM = {
    "name": "Orchid · Business owners · Higher intent · Dic 2026 v2", "locale": "EN_US",
    "is_optimized_for_quality": "true", "block_display_for_non_targeted_viewer": "true",
    "context_card": json.dumps({"title": "For business owners hiring help", "style": "LIST_STYLE", "content": [
        "This is not a job application", "Bilingual professionals who work your hours",
        "Ongoing HR support from Orchid", "Free replacement if it's not the right fit"]}),
    "questions": json.dumps(questions),
    "privacy_policy": json.dumps({"url": "https://orchidpros.com/privacy-policy-2/", "link_text": "Privacy Policy"}),
    "thank_you_page": json.dumps({"title": "Thanks! Pick a time for your free call",
        "body": "Choose a 30-minute slot that works for you. If you'd rather wait, our team will reach out within one business day.",
        "button_type": "VIEW_WEBSITE", "button_text": "Pick a time", "website_url": BOOK}),
    "follow_up_action_url": BOOK}
form_id = _handle(requests.post(f"{GRAPH}/{PAGE}/leadgen_forms", headers=H, data=FORM, timeout=60))["id"]
print("Formulario v2:", form_id)

# ad set v2
src = get(o["leads"]["adset_id"], fields="targeting")["targeting"]
tg = copy.deepcopy(src)
tg["flexible_spec"] = [{"behaviors": FLEX["behaviors"], "work_positions": FLEX["work_positions"]}]
aset = post(f"{ACT}/adsets", name="v2 · Dueños + cargos · US + CA (sin QC) · 30-65 · Form anti-empleo",
            campaign_id=o["leads"]["campaign_id"], daily_budget=5500, end_time="2026-12-21T00:00:00-05:00", status="PAUSED",
            billing_event="IMPRESSIONS", bid_strategy="LOWEST_COST_WITHOUT_CAP", optimization_goal="LEAD_GENERATION",
            destination_type="ON_AD", promoted_object={"page_id": PAGE}, targeting=tg)
print("Conjunto v2:", aset["id"])

# reuse a v1 PAC creative as template
tmpl = get(next(a for a in o["leads"]["ads"] if a.get("status") == "ACTIVE")["creative_id"],
           fields="asset_feed_spec,degrees_of_freedom_spec,url_tags")
h = o["image_hashes"]
ads = []
for k, (b, t, d) in V2.items():
    img = PAIR[k]
    afs = copy.deepcopy(tmpl["asset_feed_spec"])
    afs["images"] = [{"hash": h[f"{img}.png"], "adlabels": [{"name": "feed"}]}, {"hash": h[f"{img}_9x16.png"], "adlabels": [{"name": "vert"}]}]
    afs["bodies"], afs["titles"], afs["descriptions"] = [{"text": b}], [{"text": t}], [{"text": d}]
    afs["call_to_actions"] = [{"type": "SIGN_UP", "value": {"lead_gen_form_id": form_id}}]
    for key in ("bodies", "titles", "descriptions", "link_urls"):
        for x in afs.get(key, []):
            x.pop("adlabels", None)
    for r in afs.get("asset_customization_rules", []):
        for f in ("body_label", "title_label", "description_label", "link_url_label"):
            r.pop(f, None)
    c = post(f"{ACT}/adcreatives", name=f"Leads Dic26 v2 · {k} · {img}", object_story_spec={"page_id": PAGE, "instagram_user_id": IG},
             asset_feed_spec=afs, degrees_of_freedom_spec=tmpl["degrees_of_freedom_spec"],
             url_tags=tmpl["url_tags"].replace("leads_dic26_if", "leads_dic26_if_v2"))
    ad = post(f"{ACT}/ads", name=f"v2 · {k} · {img}", adset_id=aset["id"], creative={"creative_id": c["id"]}, status="ACTIVE")
    ads.append({"name": k, "image": img, "ad_id": ad["id"], "creative_id": c["id"], "status": "ACTIVE"})
    print("Anuncio", k, ad["id"])

o["leads_v2"] = {"form_id": form_id, "adset_id": aset["id"], "ads": ads}
json.dump(o, open(P, "w"), indent=2, ensure_ascii=False)
if "--activate" in sys.argv:
    post(aset["id"], status="ACTIVE"); print("Conjunto v2 ACTIVO")
