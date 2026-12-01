"""Holiday Guest-Ready ads (2026-12-01, prices approved by Mehdi on WhatsApp): water heater flush + drain
cleaning through the clean-out, $229 (reg. $596), tank water heaters only (tankless +$100). Runs Dec 1-24 in
the services ad set with the v5 water heater flush forms (GHL tag meta-fl-*). Same placement customization
as c6 (9:16 in Stories/Reels, 4:5 in feeds). Resumable (keys gr*). Usage: python3 gr_publish.py [--apply]
"""
import pathlib, sys
import launch_v2 as L
import meta

L.APPLY = "--apply" in sys.argv
IMG = pathlib.Path(__file__).resolve().parent.parent / "build" / "ads" / "gr"
CALL = {"en": "Call 305-239-4987 or tap Book now.", "es": "Llama al 305-239-4987 o toca Reserva ya."}

ADS = {
  "gr": {"form": "fl", "adset": "adset_leads", "en": {
      "name": "GR · Guest-Ready Package $229 · EN",
      "msg": "Family coming for the holidays? Get the house guest-ready before they arrive: a water heater flush so there's hot water for everyone, plus a drain cleaning so the sinks and showers keep up. Guest-Ready Package $229 (reg. $596). Book by Dec 24. *Tank water heaters; tankless +$100. Main line cleaning through an accessible clean-out. Extra charges may apply. Lic. CFC1433145.",
      "head": "Guest-Ready Package $229", "desc": "Holiday special · Book by Dec 24"},
    "es": {
      "name": "GR · Paquete Visitas $229 · ES",
      "msg": "¿Llega la familia en Navidad? Prepara la casa antes de que lleguen: limpieza del calentador para que haya agua caliente para todos y limpieza de drenaje para que lavamanos y duchas no se tapen. Paquete Visitas $229 (antes $596). Reserva antes del 24 de diciembre. *Calentadores de tanque; sin tanque +$100. Limpieza de la línea principal por un registro accesible. Pueden aplicar cargos extra. Lic. CFC1433145.",
      "head": "Paquete Visitas $229", "desc": "Especial de fiestas · Reserva antes del 24"}},
}


def upload(name):
    with open(IMG / f"{name}.png", "rb") as fh:
        r = meta.post(f"{L.ACT}/adimages", files={f"gr_{name}.png": fh})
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
    for k, spec in ADS.items():
        for l in ("en", "es"):
            c = spec[l]
            h45 = L.once(f"grimg_{l}_45", f"image {k}_{l}_4x5", lambda k=k, l=l: upload(f"gr_{l}_4x5"))
            h916 = L.once(f"grimg_{l}_916", f"image {k}_{l}_9x16", lambda k=k, l=l: upload(f"gr_{l}_9x16"))
            form = s[f"form5_{spec['form']}_{l}"]
            cr = L.once(f"grcr_{l}", f"creative {c['name']}", lambda c=c, form=form, h45=h45, h916=h916, l=l: creative(c, form, h45, h916, l))
            L.once(f"grad_{l}", f"ad {c['name']} (ACTIVE)", lambda c=c, cr=cr, spec=spec: meta.post(
                f"{L.ACT}/ads", adset_id=s[spec["adset"]], name=c["name"], status="ACTIVE", creative={"creative_id": cr})["id"])
    print("APPLIED" if L.APPLY else "dry run, nothing created")


if __name__ == "__main__":
    main()
