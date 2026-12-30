"""Enero 2027 (aprobado por Manuel el 30 dic): awareness, interacción y retargeting siempre activas desde el 1 ene;
leads (Entrepreneurs + Contadores) desde el 4 ene. Solo EE. UU., sin Advantage+, presupuesto por conjunto.
Idempotente por nombre: si una campaña ya existe, no la vuelve a crear."""
import json, sys, meta
A = "act_1806647434085082"; PAGE = "1132642053254708"; IG = "17841430599113385"
T1 = "2027-01-01T00:00:00-0500"; T4 = "2027-01-04T00:00:00-0500"; CONT_END = "2027-04-15T23:59:00-0400"
POS = {"publisher_platforms": ["facebook", "instagram"], "facebook_positions": ["feed", "story", "facebook_reels", "profile_feed"],
       "instagram_positions": ["stream", "story", "reels", "profile_feed"], "device_platforms": ["mobile", "desktop"],
       "targeting_automation": {"advantage_audience": 0}}
US = {"countries": ["US"], "location_types": ["home", "recent"]}
LEADS_180 = {"id": "120257005715340196"}
WARM = [{"id": i} for i in ("120257825633920196", "120257005754220196", "120257005748740196", "120257579616750196")]

# IG organic posts by shortcode
AW_POSTS = [("Small firm", "DfaWrHjCLOJ"), ("Delegate darling", "DfiXVS0iKmn"), ("Every place is an office", "DhGgkdpxOCW"),
            ("Quick intro", "DfYPMtGDXx5"), ("Monday 9am", "DgdGFa2Jzl-")]
EN_POSTS = [("Robot representative", "DhQk_zyRaqd"), ("Flexible schedule", "Dgvh49qiJYY"), ("Documentary overseas", "DgYBl-WC7ij"), ("Trust small things", "Df7bf0vxO2-"),
            ("Great hire", "DfX0GDfix40"), ("Less overwhelm", "Dg77JIOEQlZ")]
EN_FB = [("New Year resolution", f"{PAGE}_122104865816555964")]
RT_FB = [("Six figure · Foto", f"{PAGE}_122104989566555964"), ("Entrepreneurs · get_help", f"{PAGE}_122104891592555964"),
         ("Finance · save_40k", f"{PAGE}_122104891784555964")]
ENT_FB = [("Entrepreneurs · get_help", f"{PAGE}_122104891592555964"), ("Realtors · 40k_less", f"{PAGE}_122104891634555964"),
          ("Finance · save_40k", f"{PAGE}_122104891784555964"), ("Six figure · Foto", f"{PAGE}_122104989566555964"),
          ("Six figure · Texto", f"{PAGE}_122104989620555964")]
CONT_FB = [("Entry · Foto", f"{PAGE}_122105015348555964"), ("Intermedio · Foto", f"{PAGE}_122105015384555964"),
           ("Avanzado · Foto", f"{PAGE}_122105015414555964"), ("Save $30,000+", f"{PAGE}_122105015456555964"),
           ("Carrusel niveles", f"{PAGE}_122105015678555964")]

DRY = "--go" not in sys.argv
log = []

def ig_media():
    out, url = {}, f"{IG}/media"
    data = meta.get(url, fields="id,permalink", limit=100)
    for m in data["data"]:
        out[m["permalink"].rstrip("/").split("/")[-1]] = m["id"]
    return out

existing = {c["name"]: c["id"] for c in meta.get_all(f"{A}/campaigns", fields="name", limit=200)}

def campaign(name, objective):
    if name in existing:
        log.append(f"existe: {name}"); return existing[name], False
    if DRY: log.append(f"[dry] campaña {name} ({objective})"); return "DRY", True
    r = meta.post(f"{A}/campaigns", name=name, objective=objective, status="ACTIVE", special_ad_categories=[],
                  is_adset_budget_sharing_enabled=False)
    log.append(f"campaña {name}: {r['id']}"); return r["id"], True

def adset(cid, name, budget, start, targeting, goal, billing="IMPRESSIONS", dest=None, promoted=None, end=None):
    p = dict(campaign_id=cid, name=name, daily_budget=budget, start_time=start, targeting=targeting,
             optimization_goal=goal, billing_event=billing, bid_strategy="LOWEST_COST_WITHOUT_CAP", status="ACTIVE")
    if dest: p["destination_type"] = dest
    if promoted: p["promoted_object"] = promoted
    if end: p["end_time"] = end
    if DRY: log.append(f"[dry]   conjunto {name} ${budget/100:.0f}/día desde {start[:10]}" + (f" hasta {end[:10]}" if end else "")); return "DRY"
    r = meta.post(f"{A}/adsets", **p); log.append(f"  conjunto {name}: {r['id']}"); return r["id"]

def ad(asid, name, creative):
    if DRY: log.append(f"[dry]     anuncio {name}"); return
    try:
        cr = meta.post(f"{A}/adcreatives", name=name, **creative)
        r = meta.post(f"{A}/ads", adset_id=asid, name=name, creative={"creative_id": cr["id"]}, status="ACTIVE")
        log.append(f"    anuncio {name}: {r['id']}")
    except meta.MetaError as e:
        msg = json.loads(str(e)).get("error_user_msg") or json.loads(str(e)).get("message")
        log.append(f"    OMITIDO {name}: {msg}")

igm = ig_media()
ig_cr = lambda code: {"object_id": PAGE, "instagram_user_id": IG, "source_instagram_media_id": igm[code]}
fb_cr = lambda pid: {"object_story_id": pid, "instagram_user_id": IG}
for _, c in AW_POSTS + EN_POSTS:
    assert c in igm, f"no encuentro el post de IG {c}"

# 1. Awareness
cid, new = campaign("🟢 Orchid · Awareness · Siempre activa · 2027", "OUTCOME_AWARENESS")
if new:
    s = adset(cid, "AW · EE. UU. · 25-65 · Posts IG", 700, T1, {"geo_locations": US, "age_min": 25, "age_max": 65, **POS}, "REACH")
    for n, c in AW_POSTS: ad(s, f"AW · {n}", ig_cr(c))
# 2. Interacción
cid, new = campaign("🟢 Orchid · Interacción · Siempre activa · 2027", "OUTCOME_ENGAGEMENT")
if new:
    s = adset(cid, "INT · EE. UU. · 30-65 · Posts", 500, T1, {"geo_locations": US, "age_min": 30, "age_max": 65, **POS}, "POST_ENGAGEMENT", dest="ON_POST")
    for n, c in EN_POSTS: ad(s, f"INT · {n}", ig_cr(c))
    for n, p in EN_FB: ad(s, f"INT · {n}", fb_cr(p))
if not new and not DRY and "--resume-int" in sys.argv:
    s = "120258525007740196"
    done = {a["name"] for a in meta.get_all(f"{s}/ads", fields="name", limit=50)}
    for n, c in EN_POSTS:
        if f"INT · {n}" not in done: ad(s, f"INT · {n}", ig_cr(c))
    for n, p in EN_FB:
        if f"INT · {n}" not in done: ad(s, f"INT · {n}", fb_cr(p))
# 3. Retargeting
cid, new = campaign("🟢 Orchid · Retargeting · Siempre activa · 2027", "OUTCOME_LEADS")
if new:
    s = adset(cid, "RT · Video 60D + FB/IG 365D + Web 180D · Form", 700, T1,
              {"geo_locations": US, "age_min": 25, "age_max": 65, "custom_audiences": WARM, "excluded_custom_audiences": [LEADS_180], **POS},
              "LEAD_GENERATION", dest="ON_AD", promoted={"page_id": PAGE})
    for n, p in RT_FB: ad(s, f"RT · {n}", fb_cr(p))
# 4. Leads
cid, new = campaign("🟢 Orchid · Leads · Ene 2027", "OUTCOME_LEADS")
if new:
    v2 = meta.get("120258106837030196", fields="targeting")["targeting"] if not DRY or True else None
    fs = v2["flexible_spec"][0]
    extra = [("103640009694588", "Attorney"), ("115441128471874", "Attorney at Law"), ("112696438745118", "Lawyer"),
             ("149072445110317", "Chiropractor/Owner"), ("109551855731369", "General contractor"), ("140408392657564", "Independent Insurance Agent")]
    have = {w["id"] for w in fs["work_positions"]}
    fs["work_positions"] += [{"id": i, "name": n} for i, n in extra if i not in have]
    s = adset(cid, "Entrepreneurs · Dueños, attorneys, realtors, servicios · EE. UU. · 35-64", 2000, T4,
              {"geo_locations": US, "age_min": 35, "age_max": 64, "flexible_spec": [fs], "excluded_custom_audiences": [LEADS_180], **POS},
              "LEAD_GENERATION", dest="ON_AD", promoted={"page_id": PAGE})
    for n, p in ENT_FB: ad(s, f"ENT · {n}", fb_cr(p))
    s = adset(cid, "🟣 Contadores · Accounting · EE. UU. · 35-64", 1200, T4,
              {"geo_locations": US, "age_min": 35, "age_max": 64, "flexible_spec": [{"interests": [{"id": "6003138589139", "name": "Accounting"}]}],
               "excluded_custom_audiences": [LEADS_180], **POS},
              "LEAD_GENERATION", dest="ON_AD", promoted={"page_id": PAGE}, end=CONT_END)
    for n, p in CONT_FB: ad(s, f"🟣 Contadores · {n}", fb_cr(p))

print("\n".join(log))
if not DRY:
    json.dump(log, open("/home/user/MetaADS2026/build/launch_ene2027_log.json", "w"), ensure_ascii=False, indent=1)
