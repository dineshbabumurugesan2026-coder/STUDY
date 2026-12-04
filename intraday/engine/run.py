#!/usr/bin/env python3
"""Intraday analysis pipeline.

  python3 intraday/engine/run.py fetch   [--date D]      # live OHLC + fundamentals -> .cache (needs network)
  python3 intraday/engine/run.py screen  [--date D]      # shortlist for the research agents -> data/D-shortlist.json
  python3 intraday/engine/run.py build   [--date D]      # merge research + analyse + history + HTML
  python3 intraday/engine/run.py check   [--date D]      # sanity-check the generated report

D defaults to today's date in IST. Research files written by the agents go to intraday/research/D/*.json.
"""
import argparse
import datetime as dt
import glob
import json
import os
import pickle
import sys
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import analyze  # noqa: E402
import fetch  # noqa: E402
import history  # noqa: E402
import universe as U  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, ".."))
CACHE = os.path.join(ROOT, ".cache")
IST = ZoneInfo("Asia/Kolkata")


def today():
    return dt.datetime.now(IST).date().isoformat()


def cache_path(date):
    return os.path.join(CACHE, f"{date}.pkl")


# ------------------------------------------------------------------ fetch
def cmd_fetch(a):
    os.makedirs(CACHE, exist_ok=True)
    if not fetch.network_ok():
        print(json.dumps({"network": False, "errors": fetch.errors()[:3],
                          "hint": "Yahoo blocked - agents must fill quote/technical/fundamentals via WebSearch"}))
        return
    syms = [s for s, *_ in U.UNIVERSE]
    if a.limit:
        syms = syms[:a.limit]

    def one(sym):
        return sym, fetch.all_frames(U.yahoo_symbol(sym)), (fetch.screener(sym) if not a.no_fund else None)

    data = {}
    with ThreadPoolExecutor(6) as ex:
        for sym, frames, scr in ex.map(one, syms):
            data[sym] = {"frames": frames, "screener": scr}
    idx = {}
    for ysym, name in U.INDICES:
        idx[name] = {"1d": fetch.chart(ysym, "1d", "1y"), "5m": fetch.chart(ysym, "5m", "5d")}
    with open(cache_path(a.date), "wb") as f:
        pickle.dump({"stocks": data, "indices": idx}, f)
    ok = sum(1 for v in data.values() if v["frames"].get("1d") is not None)
    fu = sum(1 for v in data.values() if v["screener"])
    print(json.dumps({"network": True, "stocks_with_prices": ok, "stocks_with_fundamentals": fu, "total": len(syms)}))


def load_cache(date):
    p = cache_path(date)
    if os.path.exists(p):
        with open(p, "rb") as f:
            return pickle.load(f)
    return {"stocks": {}, "indices": {}}


# ------------------------------------------------------------------ research
def load_research(date):
    """Merge every research/D/*.json. Keys: market{...}, stocks{SYM:{...}}, yesterday_ohlc{SYM:{...}}."""
    out = {"market": {}, "stocks": {}, "yesterday_ohlc": {}, "files": []}
    for p in sorted(glob.glob(os.path.join(ROOT, "research", date, "*.json"))):
        try:
            with open(p) as f:
                d = json.load(f)
        except (OSError, json.JSONDecodeError) as e:
            print(f"WARN bad research file {p}: {e}", file=sys.stderr)
            continue
        out["files"].append(os.path.basename(p))
        for k, v in (d.get("market") or {}).items():
            if isinstance(v, list):
                out["market"].setdefault(k, []).extend(v)
            elif v not in (None, ""):
                out["market"][k] = v
        for sym, v in (d.get("stocks") or {}).items():
            cur = out["stocks"].setdefault(sym.upper(), {})
            for k, val in v.items():
                if k == "quote" and isinstance(val, dict):
                    old = cur.get("quote") or {}
                    if str(val.get("as_of", "")) >= str(old.get("as_of", "")):
                        cur["quote"] = dict(val)  # newer quote replaces the old one whole (no mixed dates)
                    continue
                if isinstance(val, list):
                    cur.setdefault(k, []).extend(val)
                elif isinstance(val, dict):
                    cur.setdefault(k, {}).update(val)
                elif val not in (None, ""):
                    cur[k] = val
        out["yesterday_ohlc"].update({k.upper(): v for k, v in (d.get("yesterday_ohlc") or {}).items()})
    return out


# ------------------------------------------------------------------ screen
def cmd_screen(a):
    c = load_cache(a.date)
    meta = U.by_symbol()
    rows = []
    for sym, m in meta.items():
        frames = (c["stocks"].get(sym) or {}).get("frames")
        tb = analyze.tech_block(frames, {}) if frames else {"views": {}}
        ts = analyze.tech_score(tb["views"])
        rows.append({**m, "tech": ts, "atr_pct": tb.get("atr_pct"), "vol_ratio": tb.get("vol_ratio")})
    live = any(r["tech"] for r in rows)
    short = []
    for sec in sorted({r["sector"] for r in rows}):
        rs = [r for r in rows if r["sector"] == sec]
        if live:
            rs.sort(key=lambda r: -(abs(r["tech"]) + (r["vol_ratio"] or 0) * 10))
            short += rs[:a.per_sector]
        else:  # no prices: take the big names of each cap bucket per sector
            pri = {"N50": 0, "N100": 1, "MID": 2, "SMALL": 3}
            rs.sort(key=lambda r: pri[r["cap"]])
            picked = rs[:a.per_sector - 1] + [r for r in rs if r["cap"] in ("MID", "SMALL")][:1]
            short += list({r["symbol"]: r for r in picked}.values())
    out = {"date": a.date, "live_prices": live, "shortlist": short,
           "by_sector": {s: [r["symbol"] for r in short if r["sector"] == s] for s in sorted({r["sector"] for r in short})}}
    p = os.path.join(ROOT, "data", f"{a.date}-shortlist.json")
    with open(p, "w") as f:
        json.dump(out, f, indent=1)
    print(json.dumps({"file": os.path.relpath(p, ROOT), "live_prices": live, "count": len(short),
                      "by_sector": out["by_sector"]}, indent=1))


# ------------------------------------------------------------------ build
def index_view(c, research):
    out = []
    for name, fr in (c.get("indices") or {}).items():
        d = fr.get("1d")
        if d is None or len(d) < 2:
            continue
        v = analyze.T.frame_view(d, "1d") if len(d) >= 30 else {}
        last, prev = float(d.close.iloc[-1]), float(d.close.iloc[-2])
        out.append({"name": name, "price": round(last, 2), "change_pct": round((last - prev) / prev * 100, 2),
                    "trend": (v or {}).get("trend"), "rsi": (v or {}).get("rsi")})
    if not out:
        out = research["market"].get("indices", [])
    return out


def bars_for_factory(c, research):
    def bars_for(sym, date):
        fr = (c["stocks"].get(sym) or {}).get("frames") or {}
        i5 = fr.get("5m")
        if i5 is not None:
            d = i5[i5.index.date == dt.date.fromisoformat(date)]
            if len(d):
                return [tuple(map(float, r)) for r in d[["open", "high", "low", "close"]].values]
        d1 = fr.get("1d")
        if d1 is not None:
            d = d1[d1.index.date == dt.date.fromisoformat(date)]
            if len(d):
                return [tuple(map(float, d[["open", "high", "low", "close"]].values[0]))]
        y = research["yesterday_ohlc"].get(sym)
        if y and y.get("date", date) == date and all(y.get(k) for k in ("open", "high", "low", "close")):
            return [(y["open"], y["high"], y["low"], y["close"])]
        return []
    return bars_for


def cmd_build(a):
    c = load_cache(a.date)
    research = load_research(a.date)
    stocks = []
    for sym, m in U.by_symbol().items():
        raw = c["stocks"].get(sym) or {}
        r = research["stocks"].get(sym, {})
        if not raw.get("frames") and not r.get("quote") and not r.get("news"):
            continue  # nothing known about this stock today
        stocks.append(analyze.analyse(m, raw.get("frames"), raw.get("screener"), r, a.date))
    # stocks researched but not in the universe
    for sym, r in research["stocks"].items():
        if sym not in U.by_symbol() and r.get("quote"):
            m = {"symbol": sym, "name": r.get("name", sym), "sector": r.get("sector", "Others"), "cap": r.get("cap", "MID")}
            stocks.append(analyze.analyse(m, None, None, r, a.date))
    stocks.sort(key=lambda s: -abs(s["scores"]["final"]))

    h = history.load()
    h = history.evaluate_pending(h, bars_for_factory(c, research))
    h = history.roll_week(h, a.date)
    prev_days = [d for d in h["days"] if d["date"] < a.date]
    h = history.add_day(h, a.date, stocks)
    history.save(h)

    live = any(s["tech"]["mode"] == "live" for s in stocks)
    report = {
        "date": a.date, "generated_at": dt.datetime.now(IST).strftime("%Y-%m-%d %H:%M IST"),
        "data_mode": "live" if live else "research",
        "market": research["market"], "indices": index_view(c, research),
        "stocks": stocks, "history": {"week": h["week"], "days": prev_days, "past_weeks": h["past_weeks"]},
        "today_picks": next(d for d in h["days"] if d["date"] == a.date)["picks"],
        "history_full": h, "perf": history.stats(h, a.date),
        "research_files": research["files"], "fetch_errors": fetch.errors()[:5],
        "reports": sorted([os.path.basename(p)[:-5] for p in glob.glob(os.path.join(ROOT, "reports", "*.html")) if not p.endswith("-summary.html")]
                          + [a.date], reverse=True),
    }
    report["reports"] = sorted(set(report["reports"]), reverse=True)[:30]
    with open(os.path.join(ROOT, "data", f"{a.date}.json"), "w") as f:
        json.dump(report, f, ensure_ascii=False, default=str)
    import render
    html = render.render(report)
    for p in (os.path.join(ROOT, "reports", f"{a.date}.html"), os.path.join(ROOT, "index.html")):
        with open(p, "w") as f:
            f.write(html)
    full_url = None
    art = os.path.join(ROOT, "artifact.json")
    if os.path.exists(art):
        full_url = json.load(open(art)).get("url")
    small = render.render_summary(report, full_url)
    for p in (os.path.join(ROOT, "reports", f"{a.date}-summary.html"), os.path.join(ROOT, "summary.html")):
        with open(p, "w") as f:
            f.write(small)
    print(json.dumps({"stocks": len(stocks), "picks": len(report["today_picks"]), "mode": report["data_mode"],
                      "report": f"intraday/reports/{a.date}.html", "latest": "intraday/index.html", "summary": "intraday/summary.html"}))


def cmd_restore(a):
    """Restore history.json from a page's DATA JSON (summary or full report) when git could not keep it.
    Keeps whichever history has the latest day; merges days by date."""
    with open(a.file) as f:
        d = json.load(f)
    src = d.get("history_full") or d.get("history")
    if not src:
        print(json.dumps({"restored": False, "reason": "no history in file"}))
        return
    h = history.load()
    days = {x["date"]: x for x in h["days"]}
    for x in src.get("days", []):
        cur = days.get(x["date"])
        known = lambda dd: sum(1 for p in dd["picks"] if (p.get("result") or {}).get("status") not in (None, "NO DATA"))
        if cur is None or known(x) > known(cur):
            days[x["date"]] = x
    if d.get("today_picks") and d.get("date") and d["date"] not in days:
        days[d["date"]] = {"date": d["date"], "picks": d["today_picks"]}
    h["days"] = [days[k] for k in sorted(days)]
    h["week"] = h.get("week") or src.get("week")
    if len(src.get("past_weeks", [])) > len(h["past_weeks"]):
        h["past_weeks"] = src["past_weeks"]
    history.save(h)
    print(json.dumps({"restored": True, "days": [x["date"] for x in h["days"]]}))


def cmd_resummary(a):
    """Re-check pending picks with research/D/*.json yesterday_ohlc and re-render the small page
    from an existing summary DATA JSON (a.file) without a full rebuild."""
    research = load_research(a.date)
    h = history.evaluate_pending(history.load(), bars_for_factory(load_cache(a.date), research))
    history.save(h)
    with open(a.file) as f:
        d = json.load(f)
    d["perf"] = history.stats(h, a.date)
    d["history_full"] = h
    import render
    html = render.render_summary_data(d)
    for p in (os.path.join(ROOT, "reports", f"{a.date}-summary.html"), os.path.join(ROOT, "summary.html")):
        with open(p, "w") as f:
            f.write(html)
    print(json.dumps({"perf": d["perf"]["last"] and {k: d["perf"]["last"][k] for k in ("date", "trades", "wins", "losses", "net", "accuracy", "no_data")}}))


def cmd_check(a):
    p = os.path.join(ROOT, "reports", f"{a.date}.html")
    problems = []
    if not os.path.exists(p):
        problems.append("report missing")
    else:
        html = open(p).read()
        for must in ("Disclaimer", "Yesterday", "Sector", "id=\"DATA\""):
            if must not in html:
                problems.append(f"missing section: {must}")
        d = json.load(open(os.path.join(ROOT, "data", f"{a.date}.json")))
        if not d["stocks"]:
            problems.append("no stocks analysed")
        if not d["market"].get("important_news"):
            problems.append("market.important_news empty (news scout did not run?)")
        for s in d["stocks"]:
            pl = s["plan"]
            if pl["side"] == "BUY" and not (pl["sl"] < pl["entry"] < pl["t1"] <= pl["t2"]):
                problems.append(f"{s['symbol']} BUY levels out of order")
            if pl["side"] == "SELL" and not (pl["sl"] > pl["entry"] > pl["t1"] >= pl["t2"]):
                problems.append(f"{s['symbol']} SELL levels out of order")
            if not s.get("price"):
                problems.append(f"{s['symbol']} has no price")
        no_news = [s["symbol"] for s in d["stocks"] if not s["news"]]
        if len(no_news) > len(d["stocks"]) // 2:
            problems.append(f"{len(no_news)} stocks have no news")
    print(json.dumps({"ok": not problems, "problems": problems}, indent=1))
    sys.exit(1 if problems else 0)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["fetch", "screen", "build", "check", "restore", "resummary"])
    ap.add_argument("--date", default=today())
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--per-sector", type=int, default=3)
    ap.add_argument("--no-fund", action="store_true")
    ap.add_argument("--file")
    a = ap.parse_args()
    {"fetch": cmd_fetch, "screen": cmd_screen, "build": cmd_build, "check": cmd_check,
     "restore": cmd_restore, "resummary": cmd_resummary}[a.cmd](a)


if __name__ == "__main__":
    main()
