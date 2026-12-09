"""Bookkeeper tier ads for accounting firms (Dec 10 2026). Orchid rates from Josue; U.S. = BLS OEWS May 2025, SOC 43-3031."""
import json, pathlib
T = {
 "entry": dict(tier="Entry level", head="An entry-level bookkeeper<br>for your firm", price="$13.70", pre="from ",
               us="$20.92", us_lbl="U.S. entry-level bookkeeper", pct="25th percentile", photo="photo_entry.png"),
 "inter": dict(tier="Intermediate", head="An experienced bookkeeper<br>for your firm", price="$20", pre="",
               us="$24.36", us_lbl="U.S. mid-level bookkeeper", pct="median", photo="photo_inter.png"),
 "adv": dict(tier="Advanced · 5+ years", head="A senior bookkeeper,<br>5+ years' experience", price="$25.60", pre="",
             us="$29.55", us_lbl="U.S. senior bookkeeper", pct="75th percentile", photo="photo_adv.png"),
}
FINE = ("U.S.: BLS OEWS May 2025 hourly wage, bookkeeping, accounting &amp; auditing clerks (SOC 43-3031), {pct}, "
        "before payroll taxes and benefits. Orchid: {tier} bookkeeper rate, full time, all in. Rates vary by experience.")
CSS = open("style.css").read()
def page(k, style, H):
    t = T[k]; fine = FINE.format(pct=t["pct"], tier=t["tier"].split(" ·")[0].lower())
    cards = f'''<div class="cols"><div class="c us"><h2>{t["us_lbl"]}</h2><div class="price">{t["us"]}<small>/hr</small></div>
<div class="per">wage only ({t["pct"]}),<br>plus taxes &amp; benefits</div></div>
<div class="c or"><h2>Orchid · {t["tier"]}</h2><div class="price"><span class="pre">{t["pre"]}</span>{t["price"]}<small>/hr</small></div>
<div class="per">all in, bilingual,<br>your U.S. hours</div></div></div>'''
    chips = '<div class="chips"><span class="chip">VETTED BY PEOPLE</span><span class="chip">HR SUPPORT</span><span class="chip">FREE REPLACEMENT</span></div>'
    body = f'''<div class="pill">ONLY FOR ACCOUNTANTS &amp; TAX PREPARERS</div><h1>{t["head"]}</h1>{cards}{chips}
<div class="cta">Book a free call →</div><div class="fine">{fine}</div>'''
    if style == "brand":
        inner = f'<div class="brand"><img class="logo" src="orchid_logo_white.png">{body}</div>'
    else:
        inner = f'<div class="photo" style="background-image:url({t["photo"]})"><img class="logo" src="orchid_logo_white.png"></div><div class="panel">{body}</div>'
    return f'<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,800&family=Figtree:wght@500;600;700;800&display=swap" rel="stylesheet"><style>{CSS}</style></head><body class="st-{style} h{H}" style="height:{H}px">{inner}</body></html>'
jobs = []
for k in T:
    for style in ("brand", "photo"):
        for H, tag in ((1350, "4x5"), (1920, "9x16")) + (((1080, "1x1"),) if style == "brand" else ()):
            f = f"{style}_{k}_{tag}.html"; open(f, "w").write(page(k, style, H)); jobs.append([f, H])
json.dump(jobs, open("jobs.json", "w"))
