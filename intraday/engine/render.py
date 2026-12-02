"""Render the report dict into one self-contained interactive HTML page (no external assets)."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def render(report):
    with open(os.path.join(HERE, "template.html")) as f:
        tpl = f.read()
    data = json.dumps(report, ensure_ascii=False, default=str).replace("</", "<\\/")
    return (tpl.replace("__DATE__", report["date"])
               .replace("__DATA__", data))


def summary_data(report, full_url=None):
    """Small daily message: picks, watch list, top news, market lines, yesterday's result."""
    picks = []
    for p in report["today_picks"]:
        picks.append({**p, "warn": None})
    watch = [s for s in report["stocks"] if s["plan"].get("bias") in ("BUY", "SELL")]
    m = report.get("market") or {}
    news = [n for n in m.get("important_news", []) if str(n.get("impact", "high")).lower() in ("high", "critical")][:5]
    y = None
    days = report["history"]["days"]
    if days:
        d = days[-1]
        res = [p["result"] for p in d["picks"] if p.get("result") and p["result"].get("pnl_pct") is not None
               and p["result"]["status"] != "NOT TRIGGERED"]
        wins = sum(1 for r in res if r["pnl_pct"] > 0)
        y = {"date": d["date"], "trades": len(res), "wins": wins, "losses": len(res) - wins,
             "net": round(sum(r["pnl_pct"] for r in res), 2)}
    return {"date": report["date"], "generated_at": report["generated_at"], "data_mode": report["data_mode"],
            "picks": picks, "watch_buy": [s["symbol"] for s in watch if s["plan"]["bias"] == "BUY"],
            "watch_sell": [s["symbol"] for s in watch if s["plan"]["bias"] == "SELL"],
            "news": [{"title": n.get("title"), "tanglish": None} for n in news],
            "market": {k: m.get(k) for k in ("levels", "gift_nifty", "fii_dii")}, "yesterday": y,
            "full_url": full_url}


def render_summary(report, full_url=None):
    with open(os.path.join(HERE, "summary_template.html")) as f:
        tpl = f.read()
    data = json.dumps(summary_data(report, full_url), ensure_ascii=False, default=str).replace("</", "<\\/")
    return tpl.replace("__DATE__", report["date"]).replace("__DATA__", data)
