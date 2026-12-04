"""Pick history: yesterday's calls vs what actually happened. Keeps the current week in detail;
when a new week starts the old week is folded into a one-line summary ("weekly leave the history")."""
import datetime as dt
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, "..", "data", "history.json")


def week_of(d):
    y, w, _ = dt.date.fromisoformat(d).isocalendar()
    return f"{y}-W{w:02d}"


def load():
    if os.path.exists(PATH):
        with open(PATH) as f:
            return json.load(f)
    return {"week": None, "days": [], "past_weeks": []}


def save(h):
    with open(PATH, "w") as f:
        json.dump(h, f, indent=1, ensure_ascii=False)


def simulate(pick, bars):
    """bars: list of (open, high, low, close) in time order for the trade day (5m bars or one daily bar).
    Returns status + P&L % (per share, before charges)."""
    side, e, sl, t1 = pick["side"], pick["entry"], pick["sl"], pick["t1"]
    if not bars:
        return {"status": "NO DATA", "pnl_pct": None}
    entered = False
    for o, h, l, c in bars:
        if not entered:
            if (side == "BUY" and h >= e) or (side == "SELL" and l <= e):
                entered = True
            else:
                continue
        hit_sl = l <= sl if side == "BUY" else h >= sl
        hit_t = h >= t1 if side == "BUY" else l <= t1
        if hit_sl and hit_t:  # same bar - be conservative
            return {"status": "SL HIT", "pnl_pct": round(-abs(e - sl) / e * 100, 2), "exit": sl}
        if hit_sl:
            return {"status": "SL HIT", "pnl_pct": round(-abs(e - sl) / e * 100, 2), "exit": sl}
        if hit_t:
            return {"status": "TARGET HIT", "pnl_pct": round(abs(t1 - e) / e * 100, 2), "exit": t1}
    if not entered:
        return {"status": "NOT TRIGGERED", "pnl_pct": 0.0}
    last = bars[-1][3]
    pnl = (last - e) if side == "BUY" else (e - last)
    return {"status": "EXIT 3:15 PM", "pnl_pct": round(pnl / e * 100, 2), "exit": round(last, 2)}


def evaluate_pending(h, bars_for):
    """bars_for(symbol, date) -> bars list. Fills result for days that don't have one yet."""
    for day in h["days"]:
        for p in day["picks"]:
            if p.get("result") and p["result"]["status"] != "NO DATA":
                continue
            p["result"] = simulate(p, bars_for(p["symbol"], day["date"]))
    return h


def roll_week(h, today):
    wk = week_of(today)
    if h["week"] and h["week"] != wk and h["days"]:
        h["past_weeks"].insert(0, summarise(h["days"], h["week"]))
        h["past_weeks"] = h["past_weeks"][:12]
        h["days"] = []
    h["week"] = wk
    return h


def summarise(days, label):
    res = [p["result"] for d in days for p in d["picks"] if p.get("result") and p["result"]["pnl_pct"] is not None
           and p["result"]["status"] != "NOT TRIGGERED"]
    wins = sum(1 for r in res if r["pnl_pct"] > 0)
    return {"week": label, "trades": len(res), "wins": wins, "losses": len(res) - wins,
            "net_pct": round(sum(r["pnl_pct"] for r in res), 2),
            "accuracy": round(wins / len(res) * 100) if res else None}


def add_day(h, date, stocks, top_n=12):
    picks = [s for s in stocks if s["plan"]["side"] in ("BUY", "SELL")]
    picks.sort(key=lambda s: (-s["confidence"], -abs(s["scores"]["final"])))
    entry = {"date": date, "picks": [{"symbol": s["symbol"], "name": s["name"], "sector": s["sector"],
                                      **{k: s["plan"][k] for k in ("side", "entry", "sl", "t1", "t2")},
                                      "score": s["scores"]["final"], "confidence": s["confidence"]}
                                     for s in picks[:top_n]]}
    h["days"] = [d for d in h["days"] if d["date"] != date] + [entry]
    return h


def _done(picks):
    return [p for p in picks if p.get("result") and p["result"].get("pnl_pct") is not None
            and p["result"]["status"] != "NOT TRIGGERED"]


def stats(h, today):
    """Last trading day's per-stock performance + accuracy (last day, this week, overall)."""
    prev = [d for d in h["days"] if d["date"] < today]
    last = prev[-1] if prev else None

    def acc(picks):
        dn = _done(picks)
        w = sum(1 for p in dn if p["result"]["pnl_pct"] > 0)
        return {"trades": len(dn), "wins": w, "losses": len(dn) - w,
                "net": round(sum(p["result"]["pnl_pct"] for p in dn), 2),
                "accuracy": round(w / len(dn) * 100) if dn else None,
                "no_data": sum(1 for p in picks if (p.get("result") or {}).get("status") in (None, "NO DATA")),
                "not_triggered": sum(1 for p in picks if (p.get("result") or {}).get("status") == "NOT TRIGGERED")}

    week = acc([p for d in prev for p in d["picks"]])
    pw_tr = sum(w["trades"] for w in h["past_weeks"]) + week["trades"]
    pw_w = sum(w["wins"] for w in h["past_weeks"]) + week["wins"]
    overall = {"trades": pw_tr, "wins": pw_w, "accuracy": round(pw_w / pw_tr * 100) if pw_tr else None,
               "net": round(sum(w["net_pct"] for w in h["past_weeks"]) + week["net"], 2)}
    out = {"week": week, "overall": overall, "last": None}
    if last:
        out["last"] = {"date": last["date"], **acc(last["picks"]),
                       "rows": [{"symbol": p["symbol"], "side": p["side"], "entry": p["entry"], "sl": p["sl"],
                                 "t1": p["t1"], "status": (p.get("result") or {}).get("status", "pending"),
                                 "exit": (p.get("result") or {}).get("exit"),
                                 "pnl_pct": (p.get("result") or {}).get("pnl_pct")} for p in last["picks"]]}
    return out
