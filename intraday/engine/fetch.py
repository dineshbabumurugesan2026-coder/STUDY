"""Market data fetchers. Every fetcher fails soft (returns None) so the pipeline keeps going
and the agent can fill gaps from WebSearch research.

Sources:
  * Yahoo Finance chart API  -> OHLCV for 5m / 15m / 1h / 1d / 1wk / 1mo
  * Screener.in company page -> fundamentals (P/E, ROE, ROCE, debt, growth, holdings)
"""
import re
import time
import requests
import pandas as pd

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}
S = requests.Session()
S.headers.update(UA)

FRAMES = {  # label: (interval, range)
    "5m": ("5m", "5d"),
    "15m": ("15m", "1mo"),
    "1h": ("60m", "3mo"),
    "1d": ("1d", "2y"),
    "1wk": ("1wk", "5y"),
    "1mo": ("1mo", "10y"),
}

_errors = []


def errors():
    return list(_errors)


def _get(url, **kw):
    for attempt in range(2):
        try:
            r = S.get(url, timeout=15, **kw)
            if r.status_code == 200:
                return r
            _errors.append(f"{url.split('?')[0]} -> HTTP {r.status_code}")
            if r.status_code in (403, 404):
                return None
        except requests.RequestException as e:
            _errors.append(f"{url.split('?')[0]} -> {type(e).__name__}")
            if "ProxyError" in type(e).__name__ or "403" in str(e):
                return None
        time.sleep(1 + attempt)
    return None


def network_ok():
    r = _get("https://query1.finance.yahoo.com/v8/finance/chart/%5ENSEI?range=1d&interval=1d")
    return r is not None


def chart(ysym, interval, rng):
    r = _get(f"https://query1.finance.yahoo.com/v8/finance/chart/{ysym}",
             params={"interval": interval, "range": rng, "includePrePost": "false"})
    if r is None:
        return None
    try:
        res = r.json()["chart"]["result"][0]
        q = res["indicators"]["quote"][0]
        idx = pd.to_datetime(res["timestamp"], unit="s", utc=True).tz_convert("Asia/Kolkata")
        df = pd.DataFrame({k: q[k] for k in ("open", "high", "low", "close", "volume")}, index=idx).dropna()
        df.attrs["meta"] = res.get("meta", {})
        return df if len(df) else None
    except (KeyError, IndexError, TypeError, ValueError):
        return None


def all_frames(ysym):
    out = {}
    for label, (iv, rg) in FRAMES.items():
        out[label] = chart(ysym, iv, rg)
    return out


def _num(t):
    t = t.replace(",", "").replace("₹", "").replace("%", "").replace("Cr.", "").strip()
    m = re.search(r"-?\d+(\.\d+)?", t)
    return float(m.group()) if m else None


def screener(symbol):
    """Parse the key ratios + growth tables from screener.in (consolidated, falls back to standalone)."""
    for path in (f"/company/{symbol}/consolidated/", f"/company/{symbol}/"):
        r = _get("https://www.screener.in" + path)
        if r is None:
            continue
        html = r.text
        out = {}
        for name, val in re.findall(r'<span class="name">\s*([^<]+?)\s*</span>.*?<span class="number">([^<]*)</span>',
                                    html, re.S):
            out[name.strip()] = _num(val)
        for block in ("Compounded Sales Growth", "Compounded Profit Growth", "Return on Equity"):
            m = re.search(block + r".*?</table>", html, re.S)
            if m:
                rows = re.findall(r"<td>([^<]+)</td>\s*<td>([^<]+)</td>", m.group())
                out[block] = {k.strip().rstrip(":"): _num(v) for k, v in rows}
        pros = re.findall(r'<li[^>]*class="[^"]*pros[^"]*".*?</ul>', html, re.S)
        out["pros"] = re.findall(r"<li>([^<]+)</li>", pros[0])[:4] if pros else []
        cons = re.findall(r'class="cons".*?</ul>', html, re.S)
        out["cons"] = re.findall(r"<li>([^<]+)</li>", cons[0])[:4] if cons else []
        if out.get("Stock P/E") is not None or out.get("Current Price") is not None:
            return out
    return None
