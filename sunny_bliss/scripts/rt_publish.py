"""Retargeting campaign (approved by the user on Dec 30, 2026). "SB · Retargeting · Dec 2026", $20/day:
  A) Jake's Electric customers list, $8/day, jk ads (free HVAC tune-up + free Bronze plan), v5 tune-up form (tu)
  B) Sunny Bliss customers (PCust) + website visitors 180d, $12/day, sb ads (now electrical too), v5 panel form (pn)
Florida, 25+, Advantage audience off, past leads (90d) excluded, same placements as the services ad set.
Awareness ad set $17 -> $7/day so the total stays under the $3,000/month cap. Images build/ads/rt.
Resumable (keys rt*). Usage: python3 rt_publish.py [--apply]
"""
import pathlib, sys
import launch_v2 as L
import meta
from v6_publish import CALL

L.APPLY = "--apply" in sys.argv
IMG = pathlib.Path(__file__).resolve().parent.parent / "build" / "ads" / "rt"
JAKES, PCUST, WEB180, EXCL = "120255632642820640", "120244124467200640", "120253643074120640", "120254170491030640"
PLACE = {"publisher_platforms": ["facebook", "instagram"], "facebook_positions": ["feed", "marketplace", "story", "search", "facebook_reels"],
         "instagram_positions": ["stream", "story", "reels"], "device_platforms": ["mobile", "desktop"]}
SETS = {"A": {"name": "RT A · Jake's Electric customers · $8", "budget": 800, "aud": [JAKES], "ads": "jk", "form": "tu"},
        "B": {"name": "RT B · SB customers + web visitors 180d · $12", "budget": 1200, "aud": [PCUST, WEB180], "ads": "sb", "form": "pn"}}
COPY = {
  "jk": {"en": {"name": "RT · Jake's is now Sunny Bliss · EN",
                "msg": "Jake's Electric is now Sunny Bliss. Same honest service you trust, now with AC and plumbing too. As a welcome gift for Jake's Electric customers: a FREE HVAC tune-up plus a free Bronze Maintenance Plan. Subject to voucher terms. Lic. CAC1823405.",
                "head": "FREE HVAC tune-up for Jake's customers", "desc": "Plus a free Bronze Maintenance Plan"},
         "es": {"name": "RT · Jake's ahora es Sunny Bliss · ES",
                "msg": "Jake's Electric ahora es Sunny Bliss. El mismo servicio honesto de siempre, ahora también con A/C y plomería. Como regalo de bienvenida para clientes de Jake's Electric: mantenimiento de A/C GRATIS más un Plan de Mantenimiento Bronze gratis. Sujeto a los términos del cupón. Lic. CAC1823405.",
                "head": "Mantenimiento de A/C GRATIS para clientes de Jake's", "desc": "Más un Plan Bronze gratis"}},
  "sb": {"en": {"name": "RT · Now we do electrical too · EN",
                "msg": "Now we do electrical too. Jake's Electric, 30+ years of trusted work, is now part of Sunny Bliss. Panels and breakers, EV chargers, lights and outlets, from the same team you already trust for AC and plumbing.",
                "head": "Sunny Bliss now does electrical", "desc": "Panels · EV chargers · Lights & outlets"},
         "es": {"name": "RT · Ahora también electricidad · ES",
                "msg": "Ahora también hacemos electricidad. Jake's Electric, más de 30 años de buen trabajo, ahora es parte de Sunny Bliss. Paneles y breakers, cargadores EV, luces y tomas, con el mismo equipo en el que ya confías para tu A/C y plomería.",
                "head": "Sunny Bliss ahora hace electricidad", "desc": "Paneles · Cargadores EV · Luces y tomas"}}}


def upload(name):
    with open(IMG / f"{name}.png", "rb") as fh:
        r = meta.post(f"{L.ACT}/adimages", files={f"rt_{name}.png": fh})
    return next(iter(r["images"].values()))["hash"]


def creative(c, form, h45, h916, lang):
    afs = {"images": [{"hash": h45, "adlabels": [{"name": "r45"}]}, {"hash": h916, "adlabels": [{"name": "r916"}]}],
           "bodies": [{"text": f"{c['msg']}\n\n{CALL[lang]}"}], "titles": [{"text": c["head"]}],
           "descriptions": [{"text": c["desc"]}], "link_urls": [{"website_url": "http://fb.me/"}],
           "call_to_action_types": ["BOOK_TRAVEL"], "ad_formats": ["SINGLE_IMAGE"],
           "call_to_actions": [{"type": "BOOK_TRAVEL", "value": {"lead_gen_form_id": form}}],
           "asset_customization_rules": [
               {"customization_spec": {"publisher_platforms": ["facebook", "instagram"], "facebook_positions": ["story", "facebook_reels"],
                                       "instagram_positions": ["story", "reels"]}, "image_label": {"name": "r916"}, "priority": 1},
               {"customization_spec": {"publisher_platforms": ["facebook", "instagram"], "facebook_positions": ["feed", "marketplace", "search"],
                                       "instagram_positions": ["stream"]}, "image_label": {"name": "r45"}, "priority": 2}]}
    return meta.post(f"{L.ACT}/adcreatives", name=c["name"], object_story_spec={"page_id": L.PAGE, "instagram_user_id": L.IG},
                     asset_feed_spec=afs)["id"]


def main():
    s = L.state
    camp = L.once("rt_camp", "campaign SB · Retargeting · Dec 2026 (PAUSED until all is built)", lambda: meta.post(
        f"{L.ACT}/campaigns", name="SB · Retargeting · Dec 2026", objective="OUTCOME_LEADS", status="PAUSED",
        special_ad_categories=[], is_adset_budget_sharing_enabled=False, buying_type="AUCTION")["id"])
    for k, st in SETS.items():
        tg = {"age_min": 25, "geo_locations": {"regions": [{"key": "3852"}]}, "custom_audiences": [{"id": a} for a in st["aud"]],
              "excluded_custom_audiences": [{"id": EXCL}], "targeting_automation": {"advantage_audience": 0}, **PLACE}
        aset = L.once(f"rt_adset_{k}", f"ad set {st['name']}", lambda st=st, tg=tg: meta.post(
            f"{L.ACT}/adsets", campaign_id=camp, name=st["name"], status="ACTIVE", daily_budget=st["budget"],
            optimization_goal="LEAD_GENERATION", billing_event="IMPRESSIONS", destination_type="ON_AD",
            bid_strategy="LOWEST_COST_WITHOUT_CAP", promoted_object={"page_id": L.PAGE}, targeting=tg)["id"])
        for l in ("en", "es"):
            c, n = COPY[st["ads"]][l], f"{st['ads']}_{l}"
            h45 = L.once(f"rtimg_{n}_45", f"image {n}_4x5", lambda n=n: upload(f"{n}_4x5"))
            h916 = L.once(f"rtimg_{n}_916", f"image {n}_9x16", lambda n=n: upload(f"{n}_9x16"))
            form = s[f"form5_{st['form']}_{l}"]
            cr = L.once(f"rtcr_{n}", f"creative {c['name']}", lambda c=c, form=form, h45=h45, h916=h916, l=l: creative(c, form, h45, h916, l))
            L.once(f"rtad_{n}", f"ad {c['name']} (ACTIVE)", lambda c=c, cr=cr, aset=aset: meta.post(
                f"{L.ACT}/ads", adset_id=aset, name=c["name"], status="ACTIVE", creative={"creative_id": cr})["id"])
    L.once("rt_aware_7", "awareness ad set $17 -> $7/day", lambda: meta.post(s["adset_aware"], daily_budget=700) and "700")
    L.once("rt_camp_on", "campaign SB · Retargeting -> ACTIVE", lambda: meta.post(camp, status="ACTIVE") and "on")
    print("APPLIED" if L.APPLY else "dry run, nothing created")


if __name__ == "__main__":
    main()
