"""Refresh v6 (2026-12-13, approved by the user): IAQ "musty house" (iguana) and Guest-Ready with the
team photo, EN + ES, all marked homeowners only. Added to the services ad set next to the current ads
(Meta shifts spend to the better one). v5 forms. Placement customization 4:5 / 9:16. Images build/ads/v6.
Resumable (keys v6*). Usage: python3 v6_publish.py [--apply]
"""
import pathlib, sys
import launch_v2 as L
import meta

L.APPLY = "--apply" in sys.argv
IMG = pathlib.Path(__file__).resolve().parent.parent / "build" / "ads" / "v6"
CALL = {"en": "Call 305-239-4987 or tap Book now.", "es": "Llama al 305-239-4987 o toca Reserva ya."}

ADS = {
  "iaq6": {"form": "iaq", "adset": "adset_leads", "en": {
      "name": "IAQ6 · Does your house smell musty? · EN",
      "msg": "Does your house smell musty? Miami humidity breeds mold and dust inside your AC. Our Indoor Air Quality visit starts with a humidity, dust and airflow test, then the right fix: UV light, better filters or a whole-home dehumidifier. Limited-time $49 visit, NATE-certified techs (Lic. CAC1823405). For homeowners only.",
      "head": "Air quality test · $49 visit", "desc": "Homeowners only · Lic. CAC1823405"},
    "es": {
      "name": "IAQ6 · ¿Tu casa huele a humedad? · ES",
      "msg": "¿Tu casa huele a humedad? La humedad de Miami llena tu aire acondicionado de moho y polvo. Nuestra visita de calidad del aire empieza con una prueba de humedad, polvo y flujo de aire, y luego la solución correcta: luz UV, mejores filtros o un deshumidificador para toda la casa. Visita de $49 por tiempo limitado, técnicos certificados NATE (Lic. CAC1823405). Solo para dueños de casa.",
      "head": "Prueba de calidad del aire · Visita $49", "desc": "Solo dueños de casa · Lic. CAC1823405"}},
  "gr6": {"form": "fl", "adset": "adset_leads", "en": {
      "name": "GR6 · Family is coming (team) · EN",
      "msg": "Family is coming for the holidays. Is your house ready? Our Guest-Ready Package covers a water heater flush and a drain cleaning so there's hot water for every shower and drains that keep up with the crowd. $229 (reg. $596). Book by Dec 24. For homeowners only. *Tank water heaters; tankless +$100. Main line cleaning through an accessible clean-out. Extra charges may apply. Lic. CFC1433145.",
      "head": "Guest-Ready Package $229", "desc": "Homeowners only · Book by Dec 24"},
    "es": {
      "name": "GR6 · Llega la familia (equipo) · ES",
      "msg": "Llega la familia en Navidad. ¿Tu casa está lista? Nuestro Paquete Visitas incluye limpieza del calentador y limpieza de drenaje, para que haya agua caliente para todos y los drenajes aguanten la casa llena. $229 (antes $596). Reserva antes del 24 de diciembre. Solo para dueños de casa. *Calentadores de tanque; sin tanque +$100. Limpieza de la línea principal por un registro accesible. Pueden aplicar cargos extra. Lic. CFC1433145.",
      "head": "Paquete Visitas $229", "desc": "Solo dueños de casa · Reserva antes del 24"}},
}


def upload(name):
    with open(IMG / f"{name}.png", "rb") as fh:
        r = meta.post(f"{L.ACT}/adimages", files={f"v6_{name}.png": fh})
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
            h45 = L.once(f"v6img_{k}_{l}_45", f"image {k}_{l}_4x5", lambda k=k, l=l: upload(f"{k}_{l}_4x5"))
            h916 = L.once(f"v6img_{k}_{l}_916", f"image {k}_{l}_9x16", lambda k=k, l=l: upload(f"{k}_{l}_9x16"))
            form = s[f"form5_{spec['form']}_{l}"]
            cr = L.once(f"v6cr_{k}_{l}", f"creative {c['name']}", lambda c=c, form=form, h45=h45, h916=h916, l=l: creative(c, form, h45, h916, l))
            L.once(f"v6ad_{k}_{l}", f"ad {c['name']} (ACTIVE)", lambda c=c, cr=cr, spec=spec: meta.post(
                f"{L.ACT}/ads", adset_id=s[spec["adset"]], name=c["name"], status="ACTIVE", creative={"creative_id": cr})["id"])
    print("APPLIED" if L.APPLY else "dry run, nothing created")


if __name__ == "__main__":
    main()
