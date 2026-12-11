#!/usr/bin/env python3
"""Hotel stay finder engine.

  python3 hotel/engine/run.py new --json '<request json>'   -> creates hotel/trips/<id>/request.json, prints id
  python3 hotel/engine/run.py build --trip <id>             -> merges research, scores, writes the pages
  python3 hotel/engine/run.py check --trip <id>             -> validates the research and the built data

Research files: hotel/trips/<id>/research/*.json, each {"hotels": [...]} (schema in
.claude/skills/hotel-research/SKILL.md).
"""
import argparse
import datetime as dt
import glob
import json
import math
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # hotel/
TRIPS = os.path.join(ROOT, "trips")
REPORTS = os.path.join(ROOT, "reports")
TEMPLATE = os.path.join(ROOT, "engine", "template.html")

AMENITIES = ["pool", "breakfast", "wifi", "ac", "parking", "restaurant", "room_service", "gym", "spa", "kids",
             "view", "beach", "bathtub", "kitchen", "hot_water", "lift", "power_backup", "pet", "couple",
             "free_cancel", "airport", "bonfire"]
SHARING = ["single", "double", "triple", "family", "dorm", "any"]


def ist_now():
    return dt.datetime.now(dt.timezone.utc).replace(tzinfo=None) + dt.timedelta(hours=5, minutes=30)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40] or "trip"


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def save(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)


# ---------------------------------------------------------------- new
def normalize_request(r):
    req = {
        "place": str(r.get("place", "")).strip(),
        "area": str(r.get("area", "")).strip(),
        "check_in": str(r.get("check_in", "")),
        "check_out": str(r.get("check_out", "")),
        "adults": int(r.get("adults") or 2),
        "children": int(r.get("children") or 0),
        "rooms": int(r.get("rooms") or 1),
        "sharing": r.get("sharing") if r.get("sharing") in SHARING else "any",
        "budget_per_night": int(float(r.get("budget_per_night") or 0)),
        "currency": r.get("currency") or "INR",
        "min_rating": float(r.get("min_rating") or 0),
        "stay_type": r.get("stay_type") or "any",
        "amenities_must": [a for a in r.get("amenities_must", []) if a in AMENITIES],
        "amenities_nice": [a for a in r.get("amenities_nice", []) if a in AMENITIES],
        "notes": str(r.get("notes", "")).strip(),
    }
    errs = []
    if not req["place"]:
        errs.append("place missing")
    try:
        a = dt.date.fromisoformat(req["check_in"])
        b = dt.date.fromisoformat(req["check_out"])
        req["nights"] = (b - a).days
        if req["nights"] < 1:
            errs.append("check_out must be after check_in")
    except ValueError:
        errs.append("dates must be YYYY-MM-DD")
    if req["budget_per_night"] <= 0:
        errs.append("budget_per_night missing")
    req["amenities_nice"] = [a for a in req["amenities_nice"] if a not in req["amenities_must"]]
    return req, errs


def cmd_new(args):
    raw = json.loads(args.json)
    req, errs = normalize_request(raw)
    if errs:
        print(json.dumps({"ok": False, "errors": errs}))
        sys.exit(1)
    tid = args.id or f"{slug(req['place'])}-{req['check_in']}"
    req["id"] = tid
    req["created_at"] = ist_now().strftime("%Y-%m-%d %H:%M IST")
    path = os.path.join(TRIPS, tid, "request.json")
    save(path, req)
    os.makedirs(os.path.join(TRIPS, tid, "research"), exist_ok=True)
    print(json.dumps({"ok": True, "id": tid, "request": path, "nights": req["nights"]}))


# ---------------------------------------------------------------- build
def norm_name(n):
    return re.sub(r"[^a-z0-9]", "", n.lower().replace("hotel", "").replace("resort", ""))


def merge_hotels(lists):
    out = {}
    for h in lists:
        k = norm_name(h.get("name", ""))
        if not k:
            continue
        if k not in out:
            out[k] = h
            continue
        o = out[k]
        o.setdefault("prices", []).extend(h.get("prices", []))
        o.setdefault("reviews", []).extend(h.get("reviews", []))
        for a, v in (h.get("amenities") or {}).items():
            if o.setdefault("amenities", {}).get(a) is None:
                o["amenities"][a] = v
        for f in ("pros", "cons"):
            o[f] = list(dict.fromkeys((o.get(f) or []) + (h.get(f) or [])))
    return list(out.values())


def amen_value(v):
    return {True: 1.0, "paid": 0.5, False: 0.0}.get(v, 0.3)  # None / unknown -> 0.3


def score_hotel(h, req):
    budget = req["budget_per_night"]
    prices = [p for p in h.get("prices", []) if isinstance(p.get("per_night"), (int, float)) and p["per_night"] > 0]
    # one price per site: keep the lowest
    by_site = {}
    canon = {}
    for p in prices:
        p["site"] = canon.setdefault(p.get("site", "?").strip().lower(), p.get("site", "?").strip())
        s = p.get("site", "?")
        if s not in by_site or p["per_night"] < by_site[s]["per_night"]:
            by_site[s] = p
    h["prices"] = sorted(by_site.values(), key=lambda p: p["per_night"])
    if not h["prices"]:
        return None
    best = h["prices"][0]
    h["best_price"] = best["per_night"]
    h["best_site"] = best.get("site", "")
    h["stay_total"] = best["per_night"] * req["nights"] * req["rooms"]

    # reviews -> weighted average out of 5 (weight grows with review count)
    revs = []
    for r in h.get("reviews", []):
        try:
            rating, scale = float(r["rating"]), float(r.get("scale") or 5)
        except (KeyError, TypeError, ValueError):
            continue
        if scale <= 0 or rating <= 0:
            continue
        revs.append((rating / scale * 5, int(r.get("count") or 0)))
    if revs:
        w = [math.log10(c + 10) for _, c in revs]
        h["avg_rating"] = round(sum(r * wi for (r, _), wi in zip(revs, w)) / sum(w), 2)
    else:
        h["avg_rating"] = None
    h["review_count"] = sum(c for _, c in revs)

    am = h.setdefault("amenities", {})
    must, nice = req["amenities_must"], req["amenities_nice"]
    must_s = sum(amen_value(am.get(a)) for a in must) / len(must) if must else 1.0
    nice_s = sum(amen_value(am.get(a)) for a in nice) / len(nice) if nice else 1.0
    wanted = must + nice
    h["amen_score"] = round(sum(amen_value(am.get(a)) for a in wanted) / len(wanted), 3) if wanted else 1.0
    h["missing_must"] = [a for a in must if am.get(a) is False]

    price = h["best_price"]
    if price <= budget:
        budget_s = 0.85 + 0.15 * (budget - price) / budget
        h["budget_status"] = "within"
    else:
        over = (price - budget) / budget
        budget_s = max(0.0, 0.85 - over * 1.7)
        h["budget_status"] = "slightly over" if over <= 0.15 else "over"
    rating_s = 0.4 if h["avg_rating"] is None else min(1.0, max(0.0, (h["avg_rating"] - 3.0) / 2.0))
    trust = min(1.0, math.log10(h["review_count"] + 1) / 3)  # 1000+ reviews -> full trust
    rating_s = rating_s * (0.75 + 0.25 * trust)

    score = 0.35 * rating_s + 0.30 * budget_s + 0.25 * must_s + 0.10 * nice_s
    if h["missing_must"]:
        score *= 0.6
    if req["min_rating"] and h["avg_rating"] is not None and h["avg_rating"] < req["min_rating"]:
        score *= 0.75
    h["score"] = round(score, 4)
    h["value"] = (h["avg_rating"] or 3.5) / price  # rating per rupee
    return h


def why_line(h, req):
    bits = []
    if h["budget_status"] == "within":
        bits.append(f"budget-ku {round((1 - h['best_price'] / req['budget_per_night']) * 100)}% kammi")
    else:
        bits.append(f"budget-a vida ₹{h['best_price'] - req['budget_per_night']:,} adhigam")
    if h["avg_rating"]:
        bits.append(f"{h['avg_rating']:.1f}/5 rating ({h['review_count']:,} reviews)")
    have = [a for a in req["amenities_must"] + req["amenities_nice"] if h["amenities"].get(a) is True]
    if have:
        bits.append(f"{len(have)}/{len(req['amenities_must']) + len(req['amenities_nice'])} amenities irukku")
    if h["missing_must"]:
        bits.append("aana oru must-have illa")
    return ", ".join(bits) + "."


def render(data, trips, out_path, href_prefix):
    with open(TEMPLATE, encoding="utf-8") as f:
        html = f.read()
    j = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    tl = [dict(t, href=f"{href_prefix}{t['id']}.html") for t in trips]
    html = html.replace("/*__DATA__*/null", j(data)).replace("/*__TRIPS__*/[]", j(tl))
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)


def trip_index():
    out = []
    for p in sorted(glob.glob(os.path.join(TRIPS, "*", "results.json"))):
        d = load(p)
        r = d["request"]
        out.append({"id": r["id"], "place": r["place"], "check_in": r["check_in"], "check_out": r["check_out"],
                    "hotels": len(d["hotels"]), "top": d["hotels"][0]["name"] if d["hotels"] else "",
                    "generated_at": d["generated_at"], "demo": d.get("demo", False)})
    out.sort(key=lambda t: t["generated_at"], reverse=True)
    return out


def cmd_build(args):
    tdir = os.path.join(TRIPS, args.trip)
    req = load(os.path.join(tdir, "request.json"))
    raw = []
    for p in sorted(glob.glob(os.path.join(tdir, "research", "*.json"))):
        raw.extend(load(p).get("hotels", []))
    hotels = [h for h in (score_hotel(h, req) for h in merge_hotels(raw)) if h]
    hotels.sort(key=lambda h: h["score"], reverse=True)
    if hotels:
        hotels[0].setdefault("tags", []).append("Best overall")
        min(hotels, key=lambda h: h["best_price"]).setdefault("tags", []).append("Cheapest")
        rated = [h for h in hotels if h["avg_rating"]]
        if rated:
            max(rated, key=lambda h: (h["avg_rating"], h["review_count"])).setdefault("tags", []).append("Top rated")
        ok = [h for h in hotels if not h["missing_must"]]
        if ok:
            max(ok, key=lambda h: h["value"]).setdefault("tags", []).append("Best value")
    for h in hotels:
        h["tags"] = list(dict.fromkeys(h.get("tags", [])))
        h["why"] = why_line(h, req)
        h.pop("value", None)
    sites = sorted({p["site"].lower(): p["site"] for h in hotels for p in h["prices"]}.values(), key=str.lower)
    data = {"request": req, "hotels": hotels, "sites": sites, "demo": bool(req.get("demo")),
            "generated_at": ist_now().strftime("%Y-%m-%d %H:%M IST")}
    save(os.path.join(tdir, "results.json"), data)
    trips = trip_index()
    render(data, trips, os.path.join(REPORTS, f"{args.trip}.html"), "")
    # index.html shows the newest real search (demo only if there is nothing else)
    latest = next((t for t in trips if not t["demo"]), trips[0] if trips else None)
    if latest:
        render(load(os.path.join(TRIPS, latest["id"], "results.json")), trips, os.path.join(ROOT, "index.html"), "reports/")
    print(json.dumps({"ok": True, "hotels": len(hotels), "sites": sites,
                      "top3": [(h["name"], h["best_price"], h["avg_rating"]) for h in hotels[:3]],
                      "report": f"hotel/reports/{args.trip}.html", "index": "hotel/index.html"}, ensure_ascii=False))


# ---------------------------------------------------------------- check
def cmd_check(args):
    tdir = os.path.join(TRIPS, args.trip)
    problems, warns = [], []
    files = sorted(glob.glob(os.path.join(tdir, "research", "*.json")))
    if not files:
        problems.append("no research files")
    for p in files:
        try:
            d = load(p)
        except json.JSONDecodeError as e:
            problems.append(f"{os.path.basename(p)}: bad JSON ({e})")
            continue
        for h in d.get("hotels", []):
            n = h.get("name", "?")
            if not h.get("prices"):
                problems.append(f"{n}: no prices")
            for pr in h.get("prices", []):
                if not isinstance(pr.get("per_night"), (int, float)) or pr["per_night"] <= 0:
                    problems.append(f"{n}/{pr.get('site')}: bad per_night")
                if not pr.get("url") and not d.get("demo"):
                    warns.append(f"{n}/{pr.get('site')}: no source url")
                if not pr.get("as_of"):
                    warns.append(f"{n}/{pr.get('site')}: no as_of date")
            if not h.get("reviews"):
                warns.append(f"{n}: no reviews")
            for a in (h.get("amenities") or {}):
                if a not in AMENITIES:
                    warns.append(f"{n}: unknown amenity key '{a}'")
    res = os.path.join(tdir, "results.json")
    if os.path.exists(res):
        d = load(res)
        if len(d["hotels"]) < 5:
            problems.append(f"only {len(d['hotels'])} hotels with prices (need 5+)")
        if len(d["sites"]) < 3:
            warns.append(f"only {len(d['sites'])} booking sites compared")
        if d["hotels"] and not any(h["budget_status"] == "within" for h in d["hotels"]):
            warns.append("no hotel within budget")
    else:
        problems.append("results.json missing: run build first")
    print(json.dumps({"ok": not problems, "problems": problems, "warnings": warns[:40]}, ensure_ascii=False, indent=1))
    sys.exit(0 if not problems else 1)


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("new"); a.add_argument("--json", required=True); a.add_argument("--id")
    b = sub.add_parser("build"); b.add_argument("--trip", required=True)
    c = sub.add_parser("check"); c.add_argument("--trip", required=True)
    args = ap.parse_args()
    {"new": cmd_new, "build": cmd_build, "check": cmd_check}[args.cmd](args)


if __name__ == "__main__":
    main()
