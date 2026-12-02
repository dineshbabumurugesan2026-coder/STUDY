"""Technical indicators, computed with pandas only (no TA library needed).

Every function takes a DataFrame with columns open, high, low, close, volume (ascending time index).
"""
import math
import pandas as pd


def ema(s, n):
    return s.ewm(span=n, adjust=False).mean()


def rsi(close, n=14):
    d = close.diff()
    up = d.clip(lower=0).ewm(alpha=1 / n, adjust=False).mean()
    dn = (-d.clip(upper=0)).ewm(alpha=1 / n, adjust=False).mean()
    rs = up / dn.replace(0, float("nan"))
    return (100 - 100 / (1 + rs)).fillna(50)


def macd(close, fast=12, slow=26, sig=9):
    line = ema(close, fast) - ema(close, slow)
    signal = ema(line, sig)
    return line, signal, line - signal


def atr(df, n=14):
    pc = df.close.shift()
    tr = pd.concat([df.high - df.low, (df.high - pc).abs(), (df.low - pc).abs()], axis=1).max(axis=1)
    return tr.ewm(alpha=1 / n, adjust=False).mean()


def bollinger(close, n=20, k=2):
    m = close.rolling(n).mean()
    sd = close.rolling(n).std()
    return m - k * sd, m, m + k * sd


def supertrend(df, n=10, mult=3):
    a = atr(df, n)
    hl2 = (df.high + df.low) / 2
    up, dn = hl2 + mult * a, hl2 - mult * a
    trend = [1] * len(df)
    fu, fd = up.copy(), dn.copy()
    for i in range(1, len(df)):
        fu.iloc[i] = up.iloc[i] if up.iloc[i] < fu.iloc[i - 1] or df.close.iloc[i - 1] > fu.iloc[i - 1] else fu.iloc[i - 1]
        fd.iloc[i] = dn.iloc[i] if dn.iloc[i] > fd.iloc[i - 1] or df.close.iloc[i - 1] < fd.iloc[i - 1] else fd.iloc[i - 1]
        if df.close.iloc[i] > fu.iloc[i - 1]:
            trend[i] = 1
        elif df.close.iloc[i] < fd.iloc[i - 1]:
            trend[i] = -1
        else:
            trend[i] = trend[i - 1]
    line = [fd.iloc[i] if trend[i] == 1 else fu.iloc[i] for i in range(len(df))]
    return trend[-1], line[-1]


def adx(df, n=14):
    up = df.high.diff()
    dn = -df.low.diff()
    pdm = ((up > dn) & (up > 0)) * up
    ndm = ((dn > up) & (dn > 0)) * dn
    a = atr(df, n)
    pdi = 100 * pdm.ewm(alpha=1 / n, adjust=False).mean() / a
    ndi = 100 * ndm.ewm(alpha=1 / n, adjust=False).mean() / a
    dx = 100 * (pdi - ndi).abs() / (pdi + ndi).replace(0, float("nan"))
    return dx.ewm(alpha=1 / n, adjust=False).mean().fillna(0), pdi, ndi


def vwap(df):
    """Session VWAP of the last trading day in an intraday frame."""
    last_day = df.index[-1].date()
    d = df[df.index.date == last_day]
    tp = (d.high + d.low + d.close) / 3
    vol = d.volume.replace(0, float("nan"))
    if vol.isna().all():
        return float(tp.mean())
    return float((tp * vol).sum() / vol.sum())


def pivots(h, l, c):
    """Classic floor pivots + CPR from the previous day's H/L/C."""
    p = (h + l + c) / 3
    bc = (h + l) / 2
    tc = 2 * p - bc
    return {
        "P": p, "R1": 2 * p - l, "S1": 2 * p - h,
        "R2": p + (h - l), "S2": p - (h - l),
        "R3": h + 2 * (p - l), "S3": l - 2 * (h - p),
        "CPR_top": max(tc, bc), "CPR_bottom": min(tc, bc),
        "CPR_width_pct": abs(tc - bc) / p * 100,
        "camarilla_H3": c + (h - l) * 1.1 / 4, "camarilla_L3": c - (h - l) * 1.1 / 4,
        "camarilla_H4": c + (h - l) * 1.1 / 2, "camarilla_L4": c - (h - l) * 1.1 / 2,
    }


def swing_levels(df, lookback=60, k=3):
    """Nearest support/resistance from swing highs/lows."""
    d = df.tail(lookback)
    highs, lows = [], []
    for i in range(k, len(d) - k):
        win = d.iloc[i - k:i + k + 1]
        if d.high.iloc[i] == win.high.max():
            highs.append(float(d.high.iloc[i]))
        if d.low.iloc[i] == win.low.min():
            lows.append(float(d.low.iloc[i]))
    c = float(d.close.iloc[-1])
    res = sorted([h for h in highs if h > c])[:2]
    sup = sorted([x for x in lows if x < c], reverse=True)[:2]
    return sup, res


def candle_pattern(df):
    if len(df) < 3:
        return ""
    o, h, l, c = (float(df[x].iloc[-1]) for x in ("open", "high", "low", "close"))
    po, pc = float(df.open.iloc[-2]), float(df.close.iloc[-2])
    body, rng = abs(c - o), max(h - l, 1e-9)
    if body / rng < 0.1:
        return "Doji (indecision)"
    if c > o and pc < po and c > po and o < pc:
        return "Bullish Engulfing"
    if c < o and pc > po and c < po and o > pc:
        return "Bearish Engulfing"
    if (min(o, c) - l) > 2 * body and (h - max(o, c)) < body:
        return "Hammer" if c >= o else "Hanging Man"
    if (h - max(o, c)) > 2 * body and (min(o, c) - l) < body:
        return "Shooting Star" if c <= o else "Inverted Hammer"
    if body / rng > 0.8:
        return "Marubozu (strong " + ("bull" if c > o else "bear") + ")"
    return ""


def frame_view(df, label):
    """Summary of one timeframe: trend, RSI, MACD, EMAs, ADX, supertrend, bias (-2..+2)."""
    if df is None or len(df) < 30:
        return None
    c = df.close
    e9, e20, e50 = ema(c, 9).iloc[-1], ema(c, 20).iloc[-1], ema(c, 50).iloc[-1]
    e200 = ema(c, 200).iloc[-1] if len(df) >= 200 else None
    r = float(rsi(c).iloc[-1])
    ml, ms, mh = macd(c)
    ax, pdi, ndi = adx(df)
    st_dir, st_line = supertrend(df)
    lb, mb, ub = bollinger(c)
    last = float(c.iloc[-1])
    score = 0
    score += 1 if last > e20 else -1
    score += 1 if e9 > e20 > e50 else (-1 if e9 < e20 < e50 else 0)
    score += 1 if ml.iloc[-1] > ms.iloc[-1] else -1
    score += 1 if st_dir == 1 else -1
    score += 0.5 if 50 < r < 70 else (-0.5 if 30 < r < 50 else 0)
    bias = max(-2, min(2, round(score / 2)))
    trend = {2: "Strong Up", 1: "Up", 0: "Sideways", -1: "Down", -2: "Strong Down"}[bias]
    return {
        "tf": label, "close": last, "trend": trend, "bias": bias,
        "rsi": round(r, 1),
        "macd": "Bullish" if ml.iloc[-1] > ms.iloc[-1] else "Bearish",
        "macd_hist": round(float(mh.iloc[-1]), 2),
        "ema9": round(float(e9), 2), "ema20": round(float(e20), 2), "ema50": round(float(e50), 2),
        "ema200": round(float(e200), 2) if e200 is not None else None,
        "adx": round(float(ax.iloc[-1]), 1),
        "supertrend": "Buy" if st_dir == 1 else "Sell", "supertrend_line": round(float(st_line), 2),
        "bb_pos": round(float((last - lb.iloc[-1]) / max(ub.iloc[-1] - lb.iloc[-1], 1e-9) * 100), 0)
        if not math.isnan(lb.iloc[-1]) else None,
        "pattern": candle_pattern(df),
    }
