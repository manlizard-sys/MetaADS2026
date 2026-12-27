"""Builds the Google Ads Editor import files for the 'Asistente virtual' Search campaign (launch 2027-01-04).
Writes CSVs to build/google_ads/. Checks Google's character limits (headline 30, description 90, path 15, callout 25)."""
import csv, os, sys
OUT = os.path.join(os.path.dirname(__file__), "..", "build", "google_ads")
URL = "https://go.orchidpros.com/book-a-call"
SUFFIX = {"VA": "utm_source=google&utm_medium=cpc&utm_campaign=gads_va_ene27&utm_content={adgroupid}&utm_term={keyword}",
          "Marca": "utm_source=google&utm_medium=cpc&utm_campaign=gads_marca_ene27&utm_content={adgroupid}&utm_term={keyword}"}
C_VA, C_BR = "Orchid · Search · Asistente virtual · Ene 2027", "Orchid · Search · Marca · Ene 2027"

campaigns = [
    # name, daily budget, bid strategy, max cpc cap
    (C_VA, 10, "Maximize clicks", 8.00, SUFFIX["VA"]),
    (C_BR, 2, "Maximize clicks", 2.00, SUFFIX["Marca"]),
]
adgroups = {
    "VA · Contratar": ["hire a virtual assistant", "virtual assistant for small business", "virtual assistant services",
                       "virtual assistant for business owners", "outsource administrative tasks", "hire virtual admin assistant"],
    "VA · Bilingüe": ["bilingual virtual assistant", "spanish speaking virtual assistant", "bilingual executive assistant",
                      "english spanish virtual assistant", "bilingual admin assistant remote"],
    "VA · Ejecutivo remoto": ["remote executive assistant", "virtual executive assistant", "remote personal assistant for business",
                              "personal assistant for business owner", "remote administrative assistant services"],
}
brand_kw = ["orchid pros", "orchidpros", "orchid virtual assistant", "orchid staffing"]

# Negatives at campaign level (phrase). "hiring" is NOT a negative: "hiring a virtual assistant" is buyer intent.
negatives = ["jobs", "job", "work from home", "remote jobs", "salary", "pay rate", "hourly rate jobs", "how to become",
             "become a virtual assistant", "course", "training", "certification", "upwork", "fiverr", "indeed", "glassdoor",
             "career", "resume", "apply", "no experience", "entry level jobs", "free", "alexa", "siri",
             "google assistant", "chatgpt", "ai assistant", "app", "software", "android", "iphone", "samsung", "bixby",
             "cortana", "chatbot", "reddit", "template"]
# Not negatives on purpose: "part time" (Annette wanted part-time) and "philippines"/"india" (offshore buyers comparing prices).

headlines = [
    ("Hire a Bilingual VA", None), ("Virtual Assistant for Your Biz", None), ("Bilingual Virtual Assistants", None),
    ("Remote Executive Assistant", None), ("English & Spanish Support", None), ("Free 30-Minute Discovery Call", None),
    ("For U.S. Business Owners", None), ("We Match the Right Fit", None), ("No Need to Pick the Level", None),
    ("Save $40,000 on Your Next Hire", None), ("Book Your Free Call Today", None), ("Admin, Calls, Email & More", None),
    ("Get Your Time Back", None), ("Hiring Help, Not a Job Post", None), ("Orchid Virtual Assistants", None),
]
promo_headline = "$200 Off Your First Hire"   # only once the landing shows the promo
descriptions = [
    "Bilingual professionals handle admin, calls and email so you can focus on growth.",
    "Tell us what you need. We match the right person and level for your business.",
    "Free 30-minute call over Google Meet. No commitment. For U.S. business owners.",
    "A service for businesses hiring help, not a job posting. Book your free call today.",
]
brand_head = ["Orchid · Official Site", "Bilingual Virtual Assistants", "Free 30-Minute Discovery Call",
              "For U.S. Business Owners", "Book Your Free Call Today", "We Match the Right Fit"]
callouts = ["English & Spanish", "Free Discovery Call", "No Commitment", "Matched to Your Needs"]
snippet = ("Services", ["Admin support", "Customer service", "Scheduling", "Email management", "Bookkeeping"])
paths = {"VA · Contratar": ("virtual", "assistant"), "VA · Bilingüe": ("bilingual", "assistant"),
         "VA · Ejecutivo remoto": ("executive", "assistant"), "Marca": ("free", "call")}

errs = []
def chk(t, n, what):
    if len(t) > n: errs.append(f"{what} '{t}' = {len(t)} > {n}")
for h, _ in headlines: chk(h, 30, "headline")
chk(promo_headline, 30, "headline")
for h in brand_head: chk(h, 30, "headline")
for d in descriptions: chk(d, 90, "description")
for c in callouts: chk(c, 25, "callout")
for p in paths.values():
    for x in p: chk(x, 15, "path")
if errs: sys.exit("\n".join(errs))

def w(name, header, rows):
    with open(os.path.join(OUT, name), "w", newline="", encoding="utf-8") as f:
        cw = csv.writer(f); cw.writerow(header); cw.writerows(rows)

w("1_campaigns.csv", ["Campaign", "Campaign Type", "Networks", "Budget", "Budget type", "Bid Strategy Type", "Max CPC Bid Limit",
                      "Languages", "Location", "Ad Schedule", "Final URL suffix", "Campaign Status"],
  [[n, "Search", "Google search", b, "Daily", s, cap, "en;es", "United States",
    ";".join(f"({d}[08:00-19:00])" for d in ["Monday","Tuesday","Wednesday","Thursday","Friday"]) if n == C_VA else "", sfx, "Paused"] for n, b, s, cap, sfx in campaigns])
w("2_adgroups.csv", ["Campaign", "Ad Group", "Ad Group Status"],
  [[C_VA, g, "Enabled"] for g in adgroups] + [[C_BR, "Marca", "Enabled"]])
kw = []
for g, ks in adgroups.items():
    for k in ks:
        kw += [[C_VA, g, k, "Phrase", "Enabled"], [C_VA, g, k, "Exact", "Enabled"]]
for k in brand_kw:
    kw += [[C_BR, "Marca", k, "Phrase", "Enabled"], [C_BR, "Marca", k, "Exact", "Enabled"]]
w("3_keywords.csv", ["Campaign", "Ad Group", "Keyword", "Criterion Type", "Status"], kw)
w("4_negatives.csv", ["Campaign", "Keyword", "Criterion Type"],
  [[C_VA, n, "Campaign Negative Phrase"] for n in negatives] + [[C_BR, n, "Campaign Negative Phrase"] for n in ["jobs", "job", "salary", "flower", "orchid care", "orchids", "plant"]])
H = [f"Headline {i}" for i in range(1, 16)]; D = [f"Description {i}" for i in range(1, 5)]
ads = []
for g in adgroups:
    hs = [h for h, _ in headlines]
    ads.append([C_VA, g, "Responsive search ad", *hs, *descriptions, URL, *paths[g], "Enabled"])
bh = brand_head + [""] * (15 - len(brand_head))
ads.append([C_BR, "Marca", "Responsive search ad", *bh, *descriptions, URL, *paths["Marca"], "Enabled"])
w("5_ads.csv", ["Campaign", "Ad Group", "Ad type", *H, *D, "Final URL", "Path 1", "Path 2", "Status"], ads)
w("6_assets.csv", ["Campaign", "Asset type", "Text", "Values"],
  [[C_VA, "Callout", c, ""] for c in callouts] + [[C_VA, "Structured snippet", snippet[0], ";".join(snippet[1])]] +
  [[C_BR, "Callout", c, ""] for c in callouts])
print("ok", len(kw), "keywords,", len(negatives), "negatives,", len(ads), "ads")
for h, _ in headlines + [(promo_headline, 0)]: print(f"{len(h):>2}  {h}")
for d in descriptions: print(f"{len(d):>2}  {d}")
