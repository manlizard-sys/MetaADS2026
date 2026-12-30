"""Silver Plan New Year promo (Jan 1-31, 2027, approved by the user on Dec 30). $150/yr (reg. $300). Two photo
versions (a: tech with customer, b: tech brazing an air handler), EN + ES, homeowners only, logo kept off faces.
Leads ad set, budget unchanged, v5 Silver form (si). Created PAUSED; activated Jan 1, paused Jan 31 23:59 ET.
Resumable (keys si7*). Usage: python3 si_publish.py [--apply]
"""
import pathlib, sys
import launch_v2 as L
import meta
from v6_publish import CALL

L.APPLY = "--apply" in sys.argv
IMG = pathlib.Path(__file__).resolve().parent.parent / "build" / "ads" / "si"
NAME = {"a": "tech + customer", "b": "brazing"}
COPY = {
  "en": {"msg": "Start 2027 worry-free. New Year special: the Silver Maintenance Plan is 50% off, $150 a year (reg. $300). It covers two AC tune-ups a year, one plumbing visit, no dispatch fee and 10% off repairs. January only. For homeowners only. Lic. CAC1823405 · CFC1433145.",
         "head": "Silver Plan 50% off: $150/yr", "desc": "Homeowners only · January only"},
  "es": {"msg": "Empieza el 2027 sin preocupaciones. Especial de Año Nuevo: el Plan de Mantenimiento Silver a mitad de precio, $150 al año (antes $300). Incluye dos mantenimientos de A/C al año, una visita de plomería, sin cargo por visita y 10% menos en reparaciones. Solo en enero. Solo para dueños de casa. Lic. CAC1823405 · CFC1433145.",
         "head": "Plan Silver a mitad de precio: $150/año", "desc": "Solo dueños de casa · Solo en enero"}}


def copy(v, l):
    return {"name": f"SI7{v.upper()} · New Year {NAME[v]} · {l.upper()}", **COPY[l]}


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
            c, n = copy(v, l), f"si{v}_{l}"
            for f in ("4x5", "9x16"):
                assert (IMG / f"{n}_{f}.png").exists(), n
            h45 = L.once(f"si7img_{n}_45", f"image {n}_4x5", lambda n=n: upload(f"{n}_4x5"))
            h916 = L.once(f"si7img_{n}_916", f"image {n}_9x16", lambda n=n: upload(f"{n}_9x16"))
            form = s[f"form5_si_{l}"]
            cr = L.once(f"si7cr_{n}", f"creative {c['name']}", lambda c=c, form=form, h45=h45, h916=h916, l=l: creative(c, form, h45, h916, l))
            L.once(f"si7ad_{n}", f"ad {c['name']} (PAUSED)", lambda c=c, cr=cr: meta.post(
                f"{L.ACT}/ads", adset_id=s["adset_leads"], name=c["name"], status="PAUSED", creative={"creative_id": cr})["id"])
    print("APPLIED" if L.APPLY else "dry run, nothing created")


if __name__ == "__main__":
    main()
