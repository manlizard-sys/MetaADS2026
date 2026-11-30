"""How much of the follower growth lines up with the ads (read-only, nothing is changed in Meta).
Meta does not attribute account-level follows to ads, so this joins, per day:
  - follower growth: build/reports/followers.json (daily IG/FB totals) and, when present,
    build/reports/followers_history.json (IG gained/lost, FB follows; written by followers.py);
  - ads: build/reports/tracker_ads.json (spend, and clicks of the "IG Followers" campaign, which go to the IG profile).
With META_INSIGHTS_TOKEN set it also reads the `follows` metric of each IG post behind a 🟢 ad
(follows that came from that post, paid + organic together).
Writes build/reports/follower_attribution.json and .md.
Usage: python3 follower_attribution.py [--no-api]"""
import datetime as dt, json, os, sys
from pathlib import Path

BUILD = Path(__file__).resolve().parent.parent / "build"
REP = BUILD / "reports"
load = lambda name, default: json.loads((REP / name).read_text()) if (REP / name).exists() else default


def pearson(xs, ys):
    n = len(xs)
    if n < 3:
        return None
    mx, my = sum(xs) / n, sum(ys) / n
    sx = sum((x - mx) ** 2 for x in xs) ** .5
    sy = sum((y - my) ** 2 for y in ys) ** .5
    return round(sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / (sx * sy), 2) if sx and sy else None


def post_follows(notes):
    """IG `follows` per post behind the 🟢 ads; needs META_INSIGHTS_TOKEN (ads token lacks IG insights)."""
    if "--no-api" in sys.argv or not os.environ.get("META_INSIGHTS_TOKEN"):
        notes.append("Follows per post: not read (needs META_INSIGHTS_TOKEN).")
        return []
    from meta import get_all, MetaError
    import followers as f
    media = {}
    for ad in get_all("act_1806647434085082/ads", fields="name,campaign{name},creative{effective_instagram_media_id}", limit=200):
        m = (ad.get("creative") or {}).get("effective_instagram_media_id")
        if m and "🟢" in ad["campaign"]["name"]:
            media.setdefault(m, {"media_id": m, "ads": []})["ads"].append(ad["name"])
    out, unsupported = [], {}
    for m in media.values():
        try:
            info = f.get(m["media_id"], f.TOKEN, fields="permalink,media_product_type,timestamp")
            ins = {x["name"]: x["values"][0]["value"] if "values" in x else x.get("total_value", {}).get("value")
                   for x in f.get(f"{m['media_id']}/insights", f.TOKEN, metric="follows,profile_visits,reach")["data"]}
            out.append({**m, "permalink": info.get("permalink"), "type": info.get("media_product_type"), **ins})
        except MetaError as e:
            msg = str(e)
            key = "does not support" if "does not support" in msg else msg
            unsupported.setdefault(key, []).append(m["media_id"])
    for k, ids in unsupported.items():
        notes.append(f"Follows per post unavailable for {len(ids)} ad post(s): "
                     + ("Meta does not give follows/profile_visits for ad-only (dark) posts" if k == "does not support" else k))
    return sorted(out, key=lambda r: -(r.get("follows") or 0))


def main():
    notes = []
    snaps = {s["date"]: s for s in load("followers.json", [])}
    hist = {d["date"]: d for d in load("followers_history.json", {}).get("days", [])}
    ads = {}
    for r in load("tracker_ads.json", {"rows": []})["rows"]:
        a = ads.setdefault(r["date"], {"spend": 0.0, "ig_campaign_spend": 0.0, "ig_profile_clicks": 0, "ad_follows": 0})
        a["spend"] += r["spend"]
        a["ad_follows"] += r.get("follows", 0)
        if r["market"] == "Seguidores IG":
            a["ig_campaign_spend"] += r["spend"]
            a["ig_profile_clicks"] += r["link_clicks"] + r.get("profile_visits", 0)

    days, prev = [], None
    for d in sorted(set(snaps) | set(hist)):
        s, h, a = snaps.get(d), hist.get(d, {}), ads.get(d, {})
        p = snaps.get(prev) if prev else None
        row = {"date": d, "ig_total": s and s["ig"], "fb_total": s and s["fb"],
               # growth: insights history wins; otherwise the difference between daily snapshots
               "ig_new": h.get("ig_new_followers", (s["ig"] - p["ig"]) if s and p else None),
               "ig_gained": h.get("ig_follows"), "ig_lost": h.get("ig_unfollows"),
               "fb_new": h.get("fb_follows", (s["fb"] - p["fb"]) if s and p else None), "fb_lost": h.get("fb_unfollows"),
               "spend": round(a.get("spend", 0), 2), "ig_campaign_spend": round(a.get("ig_campaign_spend", 0), 2),
               "ig_profile_clicks": a.get("ig_profile_clicks", 0), "ad_follows": a.get("ad_follows", 0)}
        days.append(row)
        prev = d if s else prev

    valid = [r for r in days if r["ig_new"] is not None and r["date"] in ads]
    ig_new = sum(r["ig_new"] for r in valid)
    clicks = sum(r["ig_profile_clicks"] for r in valid)
    ig_spend = sum(r["ig_campaign_spend"] for r in valid)
    summary = {
        "period": f"{valid[0]['date']} → {valid[-1]['date']}" if valid else None,
        "ig_new_followers": ig_new, "fb_new_followers": sum(r["fb_new"] or 0 for r in valid),
        "ig_profile_clicks_from_ads": clicks, "ig_campaign_spend": round(ig_spend, 2),
        "total_ad_spend": round(sum(r["spend"] for r in valid), 2),
        "follows_reported_by_ads": sum(r["ad_follows"] for r in valid),
        "followers_per_100_profile_clicks": round(100 * ig_new / clicks, 1) if clicks else None,
        "ig_campaign_cost_per_new_follower_max": round(ig_spend / ig_new, 2) if ig_new > 0 else None,
        "corr_ig_new_vs_profile_clicks": pearson([r["ig_profile_clicks"] for r in valid], [r["ig_new"] for r in valid]),
        "corr_ig_new_vs_total_spend": pearson([r["spend"] for r in valid], [r["ig_new"] for r in valid]),
    }
    if not hist:
        notes.append("No followers_history.json: growth comes from daily snapshots (net change; gained/lost unknown).")
    if summary["follows_reported_by_ads"] == 0:
        notes.append("Meta reports 0 page/IG follows as ad actions: the ads API does not attribute follows; "
                     "the IG Followers campaign is optimised for link clicks to the profile.")
    posts = post_follows(notes)

    upd = dt.datetime.now(dt.timezone.utc).isoformat(timespec="minutes")
    (REP / "follower_attribution.json").write_text(json.dumps(
        {"updated": upd, "summary": summary, "days": days, "posts": posts, "notes": notes}, ensure_ascii=False, indent=1))

    f = lambda v: "—" if v is None else v
    md = [f"# Seguidores vs. anuncios ({summary['period']})", "", f"Actualizado {upd}", "",
          "| Fecha | IG total | IG nuevos | IG ganados | IG perdidos | FB total | FB nuevos | Gasto total $ | Gasto camp. IG $ | Clics al perfil IG |",
          "|---|---|---|---|---|---|---|---|---|---|"]
    md += [f"| {r['date']} | {f(r['ig_total'])} | {f(r['ig_new'])} | {f(r['ig_gained'])} | {f(r['ig_lost'])} | {f(r['fb_total'])} | "
           f"{f(r['fb_new'])} | {r['spend']} | {r['ig_campaign_spend']} | {r['ig_profile_clicks']} |" for r in days]
    md += ["", "## Resumen", ""] + [f"- **{k}**: {f(v)}" for k, v in summary.items()]
    if posts:
        md += ["", "## Seguidores por publicación promocionada (pago + orgánico)", "", "| Post | Tipo | Follows | Visitas perfil | Alcance | Anuncios |", "|---|---|---|---|---|---|"]
        md += [f"| {p.get('permalink')} | {p.get('type')} | {f(p.get('follows'))} | {f(p.get('profile_visits'))} | {f(p.get('reach'))} | {len(p['ads'])} |" for p in posts]
    md += ["", "## Notas", ""] + [f"- {n}" for n in notes]
    (REP / "follower_attribution.md").write_text("\n".join(md) + "\n")
    print(REP / "follower_attribution.json", json.dumps(summary, ensure_ascii=False))


if __name__ == "__main__":
    main()
