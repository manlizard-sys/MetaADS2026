"""Drain promo $149 (Dec 26 to Jan 2, 2027). Two photo versions from Slack (a: tech in trench, b: clogged
drain), EN + ES, homeowners only. Added to the services ad set next to the current ads, budget unchanged.
v5 plumbing form (fl). Placement customization 4:5 / 9:16. Images build/ads/dr. Pause Jan 2 23:59 ET.
Resumable (keys dr*). Usage: python3 dr_publish.py [--apply]
"""
import pathlib, sys
import launch_v2 as L
import meta
from v6_publish import CALL

L.APPLY = "--apply" in sys.argv
IMG = pathlib.Path(__file__).resolve().parent.parent / "build" / "ads" / "dr"
FINE = {"en": "*Main line cleaning through an accessible clean-out. Extra charges may apply. Lic. CFC1433145.",
        "es": "*Limpieza de la línea principal por un registro accesible. Pueden aplicar cargos extra. Lic. CFC1433145."}
HOOK = {"a": {"en": "Drains slow after the holidays?", "es": "¿Drenajes lentos después de las fiestas?"},
        "b": {"en": "This is what a clogged drain looks like.", "es": "Así se ve un drenaje tapado."}}
NAME = {"a": "trench", "b": "clogged"}


def copy(v, l):
    if l == "en":
        return {"name": f"DR149{v.upper()} · {NAME[v]} · EN",
                "msg": f"{HOOK[v]['en']} All that cooking and extra guests take a toll. Get them flowing again before the new year: drain cleaning for $149* (kitchen, bath or main line) by licensed plumbers. Book by Jan 2. For homeowners only. {FINE['en']}",
                "head": "Drain cleaning $149", "desc": "Homeowners only · Book by Jan 2"}
    return {"name": f"DR149{v.upper()} · {NAME[v]} · ES",
            "msg": f"{HOOK[v]['es']} Tanta cocina y tantas visitas pasan factura. Déjalos fluyendo antes del año nuevo: limpieza de drenaje por $149* (cocina, baño o línea principal) con plomeros licenciados. Reserva antes del 2 de enero. Solo para dueños de casa. {FINE['es']}",
            "head": "Limpieza de drenaje $149", "desc": "Solo dueños de casa · Reserva antes del 2 de enero"}


def upload(name):
    with open(IMG / f"{name}.png", "rb") as fh:
        r = meta.post(f"{L.ACT}/adimages", files={f"{name}.png": fh})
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
    for v in ("a", "b"):
        for l in ("en", "es"):
            c, n = copy(v, l), f"dr{v}_{l}"
            for f in ("4x5", "9x16"):
                assert (IMG / f"{n}_{f}.png").exists(), n
            h45 = L.once(f"drimg_{n}_45", f"image {n}_4x5", lambda n=n: upload(f"{n}_4x5"))
            h916 = L.once(f"drimg_{n}_916", f"image {n}_9x16", lambda n=n: upload(f"{n}_9x16"))
            form = s[f"form5_fl_{l}"]
            cr = L.once(f"drcr_{n}", f"creative {c['name']}", lambda c=c, form=form, h45=h45, h916=h916, l=l: creative(c, form, h45, h916, l))
            L.once(f"drad_{n}", f"ad {c['name']} (ACTIVE)", lambda c=c, cr=cr: meta.post(
                f"{L.ACT}/ads", adset_id=s["adset_leads"], name=c["name"], status="ACTIVE", creative={"creative_id": cr})["id"])
    print("APPLIED" if L.APPLY else "dry run, nothing created")


if __name__ == "__main__":
    main()
