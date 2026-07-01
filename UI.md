# THESYS — Trading Dashboard UI Master Spec

> Extracted from reference screenshot. Use this as the master design/layout reference for rebuilding the dashboard.

---

## 1. Brand & Theme

- **Product name:** THESYS — tagline "Trade the Probability."
- **Theme:** Dark mode only (near-black background, high-contrast neon accents)
- **Mood:** Institutional / quant trading terminal (Bloomberg-terminal-like density)

### Color Palette

| Token | Hex (approx) | Usage |
|---|---|---|
| `bg-base` | `#0B0E11` | App background |
| `bg-panel` | `#12161C` | Card / panel background |
| `bg-panel-alt` | `#161B22` | Nested widget background |
| `border-subtle` | `#232830` | Card borders / dividers |
| `text-primary` | `#F5F6F7` | Headings, primary values |
| `text-secondary` | `#8B93A1` | Labels, captions |
| `accent-green` | `#1FCB6B` | Positive/bullish values, buy actions |
| `accent-red` | `#F0465C` | Negative/bearish values, sell actions |
| `accent-amber` | `#E8A33D` | Warning / moderate risk state |
| `accent-blue` | `#3B82F6` | Links, active nav, primary CTA (secondary) |
| `accent-purple/indigo` | `#7C6CF0` | AI-related UI accents (AI badge, AI assistant) |
| `sankey-green` | `#1FCB6B` | Money flow inflow (BTC/ETH) |
| `sankey-red` | `#F0465C` | Money flow (stablecoin/altcoin) |

### Typography

- **Font family:** Sans-serif, geometric/grotesk (e.g., Inter / Söhne-style)
- **Numerals:** Tabular figures for all price/stat values (alignment-critical)
- Hierarchy:
  - H1 (greeting "Good morning, Ryan.") — ~28px, semi-bold
  - Card big value (Net Worth, Daily PnL, etc.) — ~24–26px, bold
  - Card label (NET WORTH, DAILY PNL) — ~11px, uppercase, letter-spaced, secondary color
  - Body/table text — ~13px
  - Micro text (timestamps, sublabels) — ~11px, secondary color

---

## 2. Global Layout Grid

```
┌───────────┬─────────────────────────────────────────────────────────┬───────────────┐
│           │  Top Bar (search, notifications, theme toggle, quote)   │               │
│           ├─────────────────────────────────────────────────────────┤               │
│  Left     │  Stat Cards Row (6 KPI cards)                           │               │
│  Sidebar  ├─────────────────────────────────────────────────────────┤   Right       │
│  (nav)    │  Market Overview ticker strip                           │   Rail        │
│           ├───────────────────────────┬─────────────────────────────┤   (news,      │
│           │  Main Chart (candlestick) │  Money Flow (Sankey)         │   calendar,   │
│           │  + RSI + MACD sub-panels  │  Market Heatmap grid         │   sentiment,  │
│           ├───────────────────────────┴─────────────────────────────┤   AI chat)    │
│           │  AI Trade Explanation | Trade Exec Plan | Open Positions │               │
│           │                            + Daily PnL chart              │               │
├───────────┴─────────────────────────────────────────────────────────┴───────────────┤
│  Bottom Ticker Bar (scrolling index/asset quotes) + Custom Layout button              │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

- 3-column overall shell: **fixed left nav (~200px)**, **fluid center**, **fixed right rail (~330px)**
- Consistent **12–16px gutter** between cards; **8px corner radius** on all panels
- Cards use `bg-panel` with a 1px `border-subtle` outline; subtle drop shadow

---

## 3. Left Sidebar (Navigation)

- Logo top-left: angular "flag" icon + "THESYS" wordmark + tagline "Trade the Probability."
- Vertical nav list with icon + label, active item highlighted with filled green pill background:
  1. Dashboard (active)
  2. Markets
  3. Scanner
  4. Signals
  5. Portfolio
  6. Positions
  7. Orders
  8. Analytics
  9. Research
  10. Polymarket
  11. Journal
  12. Automation
  13. AI Assistant
  14. Settings
- **User profile card** (bottom of sidebar): avatar, name "Ryan", "Pro Trader" badge (green "Pro" pill), chevron for dropdown
- **Quote-of-the-day card** below profile: italic quote + attribution (e.g., Mark Douglas quote), rotates
- **Market status row**: green dot + "LIVE" + local timestamp (UTC+7)

---

## 4. Top Bar

- Left: Greeting `"Good morning, {user}."` with live status dot, subtext tagline (e.g. "Today the market rewards patience, not prediction.")
- Center: Global search input with icon + placeholder "Search markets, assets, or ideas" + `⌘K` shortcut hint
- Right icon cluster: AI sparkle icon+label, notification bell (with unread dot), light/dark toggle
- Far right: **Quote-of-the-day banner card** with background photo, quotation mark glyph, italic quote text + attribution

---

## 5. KPI Stat Card Row (6 cards, equal width)

Each card: label (uppercase, small icon top-right) → big value → delta line (colored, small icon).

1. **Net Worth** — `$128,745.62` · Δ `▲2.35% ($2,946.21)` (green)
2. **Daily PnL** — `$2,946.21` · Δ `▲2.35%` (green) + small sparkline icon
3. **Monthly Return** — `+18.42%` · Δ `▲16.67%` (green)
4. **Win Rate** — `64.8%` · Δ `▲8.2% vs last 30D` (green)
5. **Risk Score** — `42/100` · label "Moderate" (amber) + mini gauge/sparkline
6. **Exposure** — `68.3%` · "5 Assets" subtext + icon

---

## 6. Market Overview Strip

Horizontal row of compact ticker chips, each: colored symbol dot/icon, pair name, price, % change (colored), tiny inline sparkline.

Assets shown: `BTC/USDT`, `ETH/USDT`, `SOL/USDT`, `SPX`, `NASDAQ`, `DXY`, `GOLD`, `OIL`

---

## 7. Main Chart Panel (largest widget, left-center)

**Header row:**
- Symbol icon + pair `BTC/USDT` + favorite star
- Price `67,154.40` + change `▼-0.45%`
- Timeframe tabs: `1m 5m 15m 1H 4H 1D 1W` (1H active/underlined)
- Right-aligned controls: Indicators dropdown, Alert button, Replay button, icon toolbar (screenshot, fullscreen, kebab menu)

**Chart body:**
- Candlestick chart (green/red candles) with overlay EMA lines (EMA 20/50/200 legend top-left) and VWMA
- OHLC readout line: `O / H / L / C` with change value
- Floating price tag on right edge showing last price + time (dark badge, colored by direction)
- Left vertical toolbar: drawing tools (cursor, trendline, fib, brush, magnet, shapes, text, eraser, measure, undo icons)
- **Sub-panels stacked below:** RSI (14) line with value badge; MACD histogram + signal lines with legend values
- X-axis: date ticks; bottom control bar: draw/annotation icons + time display (`09:41:32 UTC+7`) + `% / log / auto` scale toggles

---

## 8. Money Flow Panel (right of chart)

- Header: "MONEY FLOW" + timeframe dropdown (`24H`) + close icon
- **Sankey diagram**: left nodes = exchanges (Binance $2.45B, Bybit $1.32B, OKX $1.01B, Coinbase $670M, Other $1.25B) flowing into center node **"Total Inflow $6.89B"**, fanning out right to destination nodes (BTC $2.89B, ETH $1.56B, Stablecoin $1.23B, Altcoins $1.21B)
- Flow ribbons colored green (BTC/ETH increase) vs red (stablecoin/altcoin)

---

## 9. Market Heatmap Panel

- Header: "MARKET HEATMAP" + category dropdown (`Crypto`) + "View all" link
- Grid of colored tiles sized/colored by cap & performance:
  - Large tiles: **BTC** (red, -0.45%), **ETH** (green, +1.32%), **SOL** (green, +2.45%)
  - Small tiles row: BNB (+0.21%), XRP (-0.32%), DOGE (+1.12%), IOTA (+0.71%), ADX (+1.86%), plus small unlabeled mini swatches
- Tile color intensity = magnitude of move (deep green = strong gain, deep red = strong loss)

---

## 10. Right Rail

### 10.1 Headline News
- Header + "View all" link
- List items: thumbnail image, headline text, source + relative time (e.g., "Reuters · 2m ago")
- Sample headlines: Fed rate cut signal, US CPI lower than expected, BlackRock increases Bitcoin ETF holdings, Ethereum spot ETF inflows hit $100M, SEC approves options trading on ETH ETFs

### 10.2 Economic Calendar
- Table rows: time, country flag/code, event name, actual/forecast/previous values, importance dot indicator
- Column headers: Actual / Forecast / Previous
- Events: JOLTS Job Openings, Core PCE Price Index (MoM), PCE Price Index (YoY), FOMC Member Speak, Fed Chair Powell Speak

### 10.3 Social Sentiment
- Circular gauge (Fear→Greed style), needle pointing, center value `62` label "Greed", 0–100 scale
- Per-platform breakdown rows: Twitter/X 68% Bullish, Reddit 60% Bullish, YouTube 55% Bullish, News 62% Bullish, Telegram 65% Bullish — each with small platform icon + horizontal bar

### 10.4 AI Assistant Chat Panel (bottom of right rail, docked)
- Header: bot avatar "THESYS AI" + "Online" status badge
- Suggested prompt chips (2 rows): "Find high conviction setups", "Why is BTC dropping?", "Scan strongest momentums", "Compare SOL vs ETH", "Summarize macro today"
- Bottom input bar: "Ask anything about the market..." + mic/send icons

---

## 11. Lower Center Row — AI/Execution Widgets (3 columns)

### 11.1 AI Trade Explanation
- Header "AI TRADE EXPLANATION"
- Left: checklist of reasoning factors, each with ✅ icon, label, and short justification:
  - Market Structure — Bullish ("Higher lows & higher highs")
  - Momentum — Increasing ("RSI above 50 & MACD bullish")
  - Volume — Strong ("Buy volume > Sell volume")
  - Funding — Neutral ("No extreme funding")
  - Open Interest — Increasing ("Trend continuation")
  - Sentiment — Greed 62 ("Not extreme")
  - Historical Similarity — 89% ("Similar to 12 Mar 2024")
- Right: circular probability gauge `89%` + label "High Conviction"
- Footer: "AI MODEL: THESYS-EDGE v2.1" · "LAST UPDATED: 29 May 2024, 09:39 AM"

### 11.2 Trade Execution Plan
- Header "TRADE EXECUTION PLAN"
- Grid of key/value fields: Entry (`67,100 - 67,300`), Position Size (`1.25 BTC`), Stop Loss (`65,800`), Risk (`1.00% ($1,287)`), Expected Return (`3.50% ($4,501)`), Risk/Reward (`1 : 3.5`)
- Take-profit ladder: TP1 `68,800 (R:R 1:1)` 25%, TP2 `70,200 (R:R 1:2)` 25%, TP3 `72,800 (R:R 1:3.5)` 25%, Runner "Let it run" 25%
- Primary CTA button (green, full-width): **Execute Plan**

### 11.3 Open Positions
- Header "OPEN POSITIONS"
- Table columns: Asset (icon+pair), Direction (Long/Short colored badge), Size, Entry, Price, PnL ($), PnL (%)
- Rows: BTC/USDT Long, ETH/USDT Long, SOL/USDT Long, SUI/USDT Long, OP/USDT Short — PnL values colored green/red per sign

### 11.4 Daily PnL Chart
- Header "DAILY PNL" + period dropdown ("This Month") + close icon
- Area/line chart, green fill gradient under line, zero line marked, x-axis = dates (1 May–31 May), y-axis in $K

---

## 12. Bottom Ticker Bar

- Full-width sticky footer strip, horizontally scrolling quote chips (same style as Market Overview): BTC/USDT, ETH/USDT, SOL/USDT, SPX, NASDAQ, GOLD, DXY, BTC.D, USDT.D
- Far right: **"Custom Layout"** button (grid icon) + expand/settings icon

---

## 13. Component Library Summary

| Component | Key visual traits |
|---|---|
| KPI Card | label + icon, big number, colored delta, optional mini chart |
| Ticker Chip | icon, symbol, price, colored %, micro sparkline |
| Candlestick Chart | green/red candles, MA overlays, drawing toolbar, timeframe tabs |
| Sankey Flow | multi-node flow diagram, green/red ribbons, center total |
| Heatmap Tile | size/color encodes weight & performance |
| News List Item | thumbnail + headline + source/time |
| Calendar Row | time, flag, event, actual/forecast/previous, impact dot |
| Gauge (circular) | arc gauge with center numeric label (sentiment, conviction) |
| Checklist Reasoning | icon + label + short rationale line |
| Data Table | dense rows, colored PnL, badge for direction |
| Chat Assistant Dock | avatar, status, prompt chips, input bar |
| Primary Button | solid green fill, white text, full-width in cards |
| Directional Badge | green "Long" / red "Short" pill |

---

## 14. Interaction / State Notes

- Positive values/state = green (`accent-green`); negative = red (`accent-red`); neutral/caution = amber
- Active nav & active timeframe tab use filled/underline highlight in green or blue
- All panels appear closable/configurable (kebab `⋯` or `×` icons top-right of widgets)
- Dropdowns indicated by chevron next to a label (e.g., timeframe, period, category filters)
- Layout is customizable — "Custom Layout" control in footer implies drag/resize dashboard grid (widget-based system)

---

## 15. Suggested Implementation Notes

- Build as a **widget-grid dashboard** (e.g., CSS grid or a drag-resize grid lib) so panels map 1:1 to sections above
- Centralize color tokens (Section 1) into a Tailwind/CSS variable theme
- Charting: candlestick + indicators → lightweight-charts or TradingView widget; Sankey → d3-sankey or ECharts; heatmap → custom grid or ECharts treemap; gauges → ECharts gauge or custom SVG arc
- Data contracts needed per widget: KPI stats, ticker quotes, OHLCV + indicators, order book/flow data, heatmap performance set, news feed, econ calendar feed, sentiment scores, AI reasoning payload, trade plan payload, open positions, PnL time series
