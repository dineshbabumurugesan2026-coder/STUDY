# 📈 Intraday Analysis Agent (Indian stock market, Tanglish)

Type **`/intraday`** in Claude Code. The agent builds a daily interactive HTML report for intraday trading:

| Step | What happens |
|---|---|
| 1. Data | `engine/run.py fetch` pulls 5m / 15m / 1h / daily / weekly / monthly candles (Yahoo Finance) and fundamentals (Screener) for ~120 stocks: Nifty 50, Nifty Next 50 (=Nifty 100), Midcap, Smallcap, in 14 sectors (`engine/universe.py`). |
| 2. Screen | `run.py screen` shortlists the strongest movers per sector. |
| 3. Research (parallel agents) | `intraday-market-scout`: very important news, GIFT Nifty, global cues, FII/DII, events, sector notes. `intraday-stock-researcher` (per sector batch): news (past, recent, upcoming), future plans, why up / risks, traders & forum talk, analyst/forum target prices, fundamentals. |
| 4. Score | Technical 50% (RSI, MACD, EMA 9/20/50/200, Supertrend, ADX, Bollinger, VWAP, CPR, pivots, Camarilla, swing S/R, candle patterns, volume) + News 25% + Fundamentals 15% (P/E, P/B, ROE, ROCE, debt, growth) + Traders talk 10%. |
| 5. Plan | BUY / SELL / WAIT with entry, stop loss, target 1 & 2, risk:reward, confidence ★, fair price (fundamental Graham number vs forum average target vs technical pivot). |
| 6. History | Yesterday's picks are checked against the real candles: target hit / SL hit / not triggered / 3:15 exit, P&L %. Detail is kept for the current week; at the start of a new week it folds into a weekly summary line. |
| 7. Report | `summary.html` (small daily list: picks, watch list, top news, yesterday result) + `index.html` (full report) + `reports/<date>.html` (archive), published as a private Claude artifact link and pushed to git. |

Tabs in the page: 🏠 Today (very important news, market mood, top picks, position-size calculator) ·
🏭 Sector wise (filter by Nifty 50 / 100 / Midcap / Smallcap) · 📋 All Stocks (search, filter, sort) ·
📰 News & Traders Talk · 📅 Yesterday / History · 📚 Guide. Click any stock for full analysis.

## Data modes
- **live**: Yahoo Finance + Screener reachable → real candles, all indicators computed.
- **research**: those hosts are blocked by the network → the agents take the last available quote,
  levels and fundamentals from web search (with "as of" date). The page shows a warning banner.
  To get live mode in Claude Code cloud, allow these hosts in the environment's network settings:
  `query1.finance.yahoo.com`, `query2.finance.yahoo.com`, `www.screener.in`.

## Schedule
A scheduled task runs `/intraday` Monday–Friday at 8:13 AM IST so the list is ready before 9:00 AM (skips NSE holidays).

## Manual run
```bash
python3 intraday/engine/run.py fetch            # needs network
python3 intraday/engine/run.py screen
# agents write intraday/research/<date>/*.json  (schema: .claude/skills/intraday-research/SKILL.md)
python3 intraday/engine/run.py build
python3 intraday/engine/run.py check
```

> ⚖️ Education only – not SEBI-registered investment advice. Verify on your broker chart before trading.
