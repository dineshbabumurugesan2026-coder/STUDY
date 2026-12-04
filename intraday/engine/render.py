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
    return {"date": report["date"], "generated_at": report["generated_at"], "data_mode": report["data_mode"],
            "picks": picks, "watch_buy": [s["symbol"] for s in watch if s["plan"]["bias"] == "BUY"],
            "watch_sell": [s["symbol"] for s in watch if s["plan"]["bias"] == "SELL"],
            "news": [{"title": n.get("title"), "tanglish": None} for n in news],
            "market": {k: m.get(k) for k in ("levels", "gift_nifty", "fii_dii")},
            "perf": report.get("perf"), "history_full": report.get("history_full"),
            "full_url": full_url}


def render_summary(report, full_url=None):
    return render_summary_data(summary_data(report, full_url))


def render_summary_data(d):
    with open(os.path.join(HERE, "summary_template.html")) as f:
        tpl = f.read()
    data = json.dumps(d, ensure_ascii=False, default=str).replace("</", "<\\/")
    return tpl.replace("__DATE__", d["date"]).replace("__DATA__", data)
