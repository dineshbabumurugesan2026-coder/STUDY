"""Turns raw market data + agent research into a per-stock analysis, score and intraday trade plan.

Score parts (each -100..+100):
  tech   multi-timeframe technical bias (5m..1mo, higher frames weigh more)
  fund   fundamentals quality/valuation
  news   news sentiment from research (-1..1)
  crowd  forum / trader chatter sentiment from research (-1..1)
final = 0.50*tech + 0.15*fund + 0.25*news + 0.10*crowd
"""
import math
import technicals as T

TF_WEIGHT = {"5m": 0.5, "15m": 1.0, "1h": 1.5, "1d": 2.0, "1wk": 1.0, "1mo": 0.5}
TF_NAME = {"5m": "5 Min", "15m": "15 Min", "1h": "1 Hour", "1d": "Daily", "1wk": "Weekly", "1mo": "Monthly"}


def r2(x):
    return None if x is None or (isinstance(x, float) and math.isnan(x)) else round(float(x), 2)


def tick(x):
    """Round to NSE tick size 0.05."""
    return None if x is None else round(round(float(x) / 0.05) * 0.05, 2)


# ---------------------------------------------------------------- fundamentals
def norm_fund(scr, research_f):
    """Normalise screener dict and/or research dict into one flat fundamentals dict."""
    f = {}
    if scr:
        hl = None
        f.update({
            "mcap_cr": scr.get("Market Cap"), "price": scr.get("Current Price"),
            "pe": scr.get("Stock P/E"), "book_value": scr.get("Book Value"),
            "div_yield": scr.get("Dividend Yield"), "roce": scr.get("ROCE"), "roe": scr.get("ROE"),
            "face_value": scr.get("Face Value"),
            "sales_growth_3y": (scr.get("Compounded Sales Growth") or {}).get("3 Years"),
            "profit_growth_3y": (scr.get("Compounded Profit Growth") or {}).get("3 Years"),
            "pros": scr.get("pros", []), "cons": scr.get("cons", []),
        })
        if f.get("price") and f.get("book_value"):
            f["pb"] = round(f["price"] / f["book_value"], 2)
    for k, v in (research_f or {}).items():
        if v not in (None, "", []):
            f[k] = v
    return {k: v for k, v in f.items() if v is not None}


def fund_score(f):
    if not f:
        return 0, []
    s, notes = 0, []
    pe, roe, roce, de = f.get("pe"), f.get("roe"), f.get("roce"), f.get("debt_equity")
    pg, sg = f.get("profit_growth_3y"), f.get("sales_growth_3y")
    if pe is not None:
        if 0 < pe <= 20:
            s += 20; notes.append(f"P/E {pe} – valuation cheap-a irukku 👍")
        elif pe <= 40:
            s += 5; notes.append(f"P/E {pe} – fair valuation")
        elif pe > 40:
            s -= 15; notes.append(f"P/E {pe} – costly valuation, growth expectations romba high ⚠️")
        else:
            s -= 20; notes.append("P/E negative – company loss-la irukku ❌")
    if roe is not None:
        s += 20 if roe >= 18 else (8 if roe >= 12 else -10)
        notes.append(f"ROE {roe}% – " + ("shareholders money-a nalla use pannuraanga 💪" if roe >= 18 else
                                         "average return" if roe >= 12 else "weak return on equity"))
    if roce is not None:
        s += 15 if roce >= 18 else (5 if roce >= 12 else -10)
    if de is not None:
        s += 10 if de < 0.5 else (-15 if de > 1.5 else 0)
        notes.append(f"Debt/Equity {de} – " + ("kadan kammi ✅" if de < 0.5 else "kadan adhigam ⚠️" if de > 1.5 else "kadan manageable"))
    if pg is not None:
        s += 20 if pg >= 20 else (8 if pg >= 10 else -10)
        notes.append(f"3Y profit growth {pg}%")
    if sg is not None:
        s += 10 if sg >= 15 else (3 if sg >= 8 else -5)
    return max(-100, min(100, s)), notes


def fair_values(price, f, research):
    """Fair price by 3 schools: fundamental (Graham number), forums/analysts (avg target), technical (pivot band)."""
    out = {}
    pe, bv = f.get("pe"), f.get("book_value")
    if price and pe and pe > 0 and bv and bv > 0:
        eps = price / pe
        out["fundamental"] = r2(math.sqrt(22.5 * eps * bv))
    targets = [t.get("target") for t in (research.get("targets") or []) if isinstance(t.get("target"), (int, float))]
    if targets:
        out["forum_avg"] = r2(sum(targets) / len(targets))
        out["forum_high"], out["forum_low"], out["forum_count"] = r2(max(targets)), r2(min(targets)), len(targets)
    return out


# ---------------------------------------------------------------- technicals
def tech_block(frames, research):
    views = {}
    for tf in TF_WEIGHT:
        df = (frames or {}).get(tf)
        v = T.frame_view(df, tf) if df is not None else None
        if v:
            views[tf] = v
    d = (frames or {}).get("1d")
    out = {"views": views, "mode": "live" if views else "research"}
    if d is not None and len(d) >= 30:
        prev = d.iloc[-1]
        out["pivots"] = {k: r2(v) for k, v in T.pivots(prev.high, prev.low, prev.close).items()}
        out["atr"] = r2(T.atr(d).iloc[-1])
        out["atr_pct"] = r2(out["atr"] / prev.close * 100)
        sup, res = T.swing_levels(d)
        out["support"], out["resistance"] = [r2(x) for x in sup], [r2(x) for x in res]
        out["prev"] = {"open": r2(prev.open), "high": r2(prev.high), "low": r2(prev.low), "close": r2(prev.close),
                       "volume": int(prev.volume), "date": str(d.index[-1].date())}
        out["prev_close2"] = r2(d.close.iloc[-2])
        out["vol_ratio"] = r2(prev.volume / max(d.volume.tail(21).head(20).mean(), 1))
        out["spark"] = [r2(x) for x in d.close.tail(60)]
        out["hi52"], out["lo52"] = r2(d.high.tail(250).max()), r2(d.low.tail(250).min())
    i5 = (frames or {}).get("5m")
    if i5 is not None and len(i5):
        out["vwap"] = r2(T.vwap(i5))
    # research fallback / enrichment (from WebSearch when Yahoo is blocked)
    rt = research.get("technical") or {}
    q = research.get("quote") or {}
    if "prev" not in out and q.get("price"):
        p = q["price"]
        h, l = q.get("day_high") or p, q.get("day_low") or p
        out["pivots"] = {k: r2(v) for k, v in T.pivots(h, l, p).items()}
        out["prev"] = {"open": q.get("open"), "high": h, "low": l, "close": p, "date": q.get("as_of")}
        out["prev_close2"] = q.get("prev_close")
        atr_pct = rt.get("atr_pct") or (abs(h - l) / p * 100 if h != l else 1.8)
        out["atr_pct"], out["atr"] = r2(atr_pct), r2(p * atr_pct / 100)
        out["hi52"], out["lo52"] = q.get("hi52"), q.get("lo52")
    for k in ("support", "resistance"):
        if not out.get(k) and rt.get(k):
            out[k] = rt[k]
    if not views and rt:
        b = {"strong bullish": 2, "bullish": 1, "neutral": 0, "bearish": -1, "strong bearish": -2}.get(
            str(rt.get("trend", "neutral")).lower(), 0)
        views["1d"] = {"tf": "1d", "trend": rt.get("trend", "Sideways"), "bias": b, "rsi": rt.get("rsi"),
                       "macd": rt.get("macd", "-"), "supertrend": rt.get("supertrend", "-"), "adx": rt.get("adx"),
                       "ema20": rt.get("ema20"), "ema50": rt.get("ema50"), "ema200": rt.get("ema200"),
                       "pattern": rt.get("pattern", ""), "close": q.get("price")}
    out["summary_note"] = rt.get("summary")
    return out


def tech_score(views):
    if not views:
        return 0
    tot = sum(TF_WEIGHT[k] * v["bias"] for k, v in views.items())
    w = sum(TF_WEIGHT[k] for k in views)
    return round(tot / w / 2 * 100)


def tech_notes(tb):
    notes = []
    v = tb["views"].get("1d") or next(iter(tb["views"].values()), None)
    if v:
        r = v.get("rsi")
        if r is not None:
            notes.append(f"Daily RSI {r} – " + ("overbought zone, profit booking varalaam 🔥" if r >= 70 else
                                               "momentum strong-a irukku 💪" if r >= 55 else
                                               "neutral zone" if r >= 45 else
                                               "weakness theriyudhu" if r > 30 else "oversold – bounce chance irukku 🔄"))
        if v.get("supertrend") in ("Buy", "Sell"):
            notes.append(f"Supertrend {v['supertrend']} signal kudukudhu")
        if v.get("macd") in ("Bullish", "Bearish"):
            notes.append(f"MACD {v['macd']} crossover side-la irukku")
        if v.get("adx"):
            notes.append(f"ADX {v['adx']} – " + ("trend strong" if v["adx"] >= 25 else "trend weak / range-bound"))
        if v.get("pattern"):
            notes.append(f"Last candle: {v['pattern']}")
    if tb.get("vol_ratio"):
        vr = tb["vol_ratio"]
        notes.append(f"Volume {vr}x of 20-day avg – " + ("big players active 🐳" if vr >= 1.5 else "normal volume"))
    if tb["mode"] == "live" and tb.get("pivots", {}).get("CPR_width_pct") is not None:
        w = tb["pivots"]["CPR_width_pct"]
        notes.append(f"CPR width {w:.2f}% – " + ("narrow CPR, trending day expect pannalaam 🚀" if w < 0.25 else
                                                 "wide CPR, sideways day chance" if w > 0.6 else "normal CPR"))
    return notes


# ---------------------------------------------------------------- plan
def trade_plan(score, tb, price):
    pv, atr = tb.get("pivots") or {}, tb.get("atr")
    if not price or not atr or not pv:
        return {"side": "WAIT", "reason": "Data podhumaana alavu illa – skip pannunga"}
    side = "BUY" if score >= 25 else "SELL" if score <= -25 else "WAIT"
    if side == "BUY":
        entry = tick(max(price, pv["CPR_top"]) * 1.001)
        sl = tick(max(pv["S1"], entry - 0.5 * atr) if pv["S1"] < entry else entry - 0.5 * atr)
        t1 = tick(entry + 0.6 * atr)
        t2 = tick(max(pv["R2"], entry + 1.0 * atr) if pv["R2"] > t1 else entry + 1.0 * atr)
        how = f"₹{entry} mela 15-min candle close aana BUY. SL ₹{sl}. Target 1 ₹{t1}, Target 2 ₹{t2}."
    elif side == "SELL":
        entry = tick(min(price, pv["CPR_bottom"]) * 0.999)
        sl = tick(min(pv["R1"], entry + 0.5 * atr) if pv["R1"] > entry else entry + 0.5 * atr)
        t1 = tick(entry - 0.6 * atr)
        t2 = tick(min(pv["S2"], entry - 1.0 * atr) if pv["S2"] < t1 else entry - 1.0 * atr)
        how = f"₹{entry} keezha 15-min candle close aana SELL (short). SL ₹{sl}. Target 1 ₹{t1}, Target 2 ₹{t2}."
    else:
        return {"side": "WAIT", "watch_above": tick(pv["R1"]), "watch_below": tick(pv["S1"]),
                "reason": f"Clear direction illa. ₹{tick(pv['R1'])} break aana buy try, ₹{tick(pv['S1'])} break aana sell try – illana skip."}
    if abs(entry - sl) < 0.25 * atr:  # never keep a stop inside normal noise
        sl = tick(entry - 0.25 * atr if side == "BUY" else entry + 0.25 * atr)
        how = how.split(" SL ")[0] + f" SL ₹{sl}. Target 1 ₹{t1}, Target 2 ₹{t2}."
    risk, reward = abs(entry - sl), abs(t1 - entry)
    return {"side": side, "entry": entry, "sl": sl, "t1": t1, "t2": t2,
            "rr": round(reward / risk, 2) if risk else None,
            "risk_pct": round(risk / entry * 100, 2), "reason": how}


def analyse(meta, frames, scr, research, as_of):
    research = research or {}
    tb = tech_block(frames, research)
    f = norm_fund(scr, research.get("fundamentals"))
    q = research.get("quote") or {}
    price = None
    if frames and frames.get("1d") is not None:
        price = r2(frames["1d"].close.iloc[-1])
    price = price or q.get("price") or f.get("price")
    ts = tech_score(tb["views"])
    fs, fnotes = fund_score(f)
    ns = round(float(research.get("news_sentiment", 0) or 0) * 100)
    cs = round(float(research.get("crowd_sentiment", 0) or 0) * 100)
    final = round(0.50 * ts + 0.15 * fs + 0.25 * ns + 0.10 * cs)
    as_of_px = tb.get("prev", {}).get("date") or q.get("as_of")
    stale_days = None  # trading sessions (weekdays) missing between the price date and the report date
    try:
        import datetime as _dt
        a, b = _dt.date.fromisoformat(str(as_of_px)[:10]), _dt.date.fromisoformat(as_of)
        stale_days = sum(1 for i in range(1, (b - a).days) if (a + _dt.timedelta(i)).weekday() < 5)
    except (TypeError, ValueError):
        stale_days = 99
    if stale_days is not None and stale_days >= 1:
        plan = {"side": "WAIT", "bias": "BUY" if final >= 25 else "SELL" if final <= -25 else "NEUTRAL",
                "reason": f"Price {as_of_px} date-oda ({stale_days} session miss aagirukku) – entry/SL/target podala. "
                          f"Bias: {'BUY' if final >= 25 else 'SELL' if final <= -25 else 'neutral'}. "
                          "9:15-ku live chart paathu levels confirm pannunga."}
    else:
        plan = trade_plan(final, tb, price)
    conf = 1 + sum([abs(final) >= 25, abs(final) >= 40, abs(final) >= 55,
                    bool(plan.get("rr") and plan["rr"] >= 1.2 and tb["mode"] == "live")])
    if tb["mode"] != "live":
        conf = min(conf, 2)  # levels from web-quoted day ranges, not real candles
    chg = None
    if price and tb.get("prev_close2"):
        chg = r2((price - tb["prev_close2"]) / tb["prev_close2"] * 100)
    return {
        **meta, "price": price, "stale_days": stale_days, "change_pct": chg, "price_as_of": tb.get("prev", {}).get("date") or q.get("as_of") or as_of,
        "price_source": "Yahoo Finance (live)" if tb["mode"] == "live" else q.get("source", "web research"),
        "scores": {"tech": ts, "fund": fs, "news": ns, "crowd": cs, "final": final},
        "confidence": conf, "plan": plan, "tech": tb, "tech_notes": tech_notes(tb),
        "fund": f, "fund_notes": fnotes, "fair": fair_values(price, f, research),
        "news": research.get("news", []), "chatter": research.get("chatter", []),
        "targets": research.get("targets", []),
        "why_up": research.get("why_up", ""), "risks": research.get("risks", ""),
        "future_plans": research.get("future_plans", ""), "tomorrow_view": research.get("tomorrow_view", ""),
        "events": research.get("events", []),
    }
