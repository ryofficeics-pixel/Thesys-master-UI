"use client";

import { useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface Ticker {
  symbol: string;
  price: string;
  change: number; // percent
}

// Seed data — replaced by live Binance REST in Phase 4
const SEED_TICKERS: Ticker[] = [
  { symbol: "BTC/USDT",  price: "67,420.50", change:  1.24 },
  { symbol: "ETH/USDT",  price: "3,512.80",  change:  0.87 },
  { symbol: "SOL/USDT",  price: "172.45",    change:  2.31 },
  { symbol: "BNB/USDT",  price: "594.30",    change: -0.42 },
  { symbol: "XRP/USDT",  price: "0.5841",    change:  0.15 },
  { symbol: "DOGE/USDT", price: "0.1623",    change:  3.11 },
  { symbol: "ADA/USDT",  price: "0.4512",    change: -1.07 },
  { symbol: "MATIC/USDT",price: "0.8934",    change:  0.63 },
  { symbol: "AVAX/USDT", price: "38.72",     change: -0.28 },
  { symbol: "LINK/USDT", price: "14.53",     change:  1.95 },
  { symbol: "DOT/USDT",  price: "7.821",     change: -0.55 },
  { symbol: "UNI/USDT",  price: "9.102",     change:  0.78 },
];

export default function BottomTicker() {
  const [tickers] = useState<Ticker[]>(SEED_TICKERS);

  // Duplicate the list so the seamless loop works
  const items = [...tickers, ...tickers];

  return (
    <div className="fixed bottom-0 left-[200px] right-[330px] h-8 bg-bg-panel border-t border-border-subtle overflow-hidden z-30 flex items-center">
      <div className="ticker-track">
        {items.map((t, i) => (
          <TickerChip key={i} ticker={t} />
        ))}
      </div>
    </div>
  );
}

function TickerChip({ ticker }: { ticker: Ticker }) {
  const up = ticker.change >= 0;
  return (
    <div className="flex items-center gap-1.5 px-4 border-r border-border-subtle h-8 whitespace-nowrap">
      <span className="text-[12px] font-semibold text-text-primary tabular">
        {ticker.symbol}
      </span>
      <span className="text-[12px] tabular text-text-primary">{ticker.price}</span>
      <span
        className={`flex items-center gap-0.5 text-[11px] tabular font-medium ${
          up ? "text-accent-green" : "text-accent-red"
        }`}
      >
        {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        {up ? "+" : ""}
        {ticker.change.toFixed(2)}%
      </span>
    </div>
  );
}
