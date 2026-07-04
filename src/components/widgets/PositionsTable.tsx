"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { DirectionalBadge } from "@/components/shared/PanelHeader";
import { PanelHeader } from "@/components/shared/PanelHeader";

interface Position {
  symbol: string;
  direction: "long" | "short" | "neutral";
  size: string;
  entry: string;
  current: string;
  pnl: number;
  pnlPct: number;
}

const MOCK_POSITIONS: Position[] = [
  { symbol: "BTC/USDT",  direction: "long",  size: "0.25",  entry: "64,200.00", current: "67,420.50", pnl: 805.13,  pnlPct: 3.14  },
  { symbol: "ETH/USDT",  direction: "long",  size: "2.50",  entry: "3,420.00",  current: "3,512.80",  pnl: 232.00,  pnlPct: 2.71  },
  { symbol: "SOL/USDT",  direction: "short", size: "15.00", entry: "180.00",    current: "172.45",    pnl: 113.25,  pnlPct: 4.19  },
  { symbol: "BNB/USDT",  direction: "long",  size: "3.00",  entry: "600.00",    current: "594.30",    pnl: -17.10,  pnlPct: -0.95 },
  { symbol: "DOGE/USDT", direction: "long",  size: "5000",  entry: "0.1580",    current: "0.1623",    pnl: 21.50,   pnlPct: 2.72  },
];

export default function PositionsTable() {
  return (
    <div className="panel flex flex-col">
      <PanelHeader title="Open Positions" />
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="border-b border-border-subtle">
              {["Symbol", "Dir", "Size", "Entry", "Current", "PnL", "PnL %"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2 text-left text-[10px] uppercase tracking-wide text-text-secondary font-semibold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_POSITIONS.map((pos) => (
              <tr
                key={pos.symbol}
                className="border-b border-border-subtle/50 hover:bg-bg-panel-alt transition-colors"
              >
                <td className="px-4 py-2.5 font-semibold text-text-primary">{pos.symbol}</td>
                <td className="px-4 py-2.5">
                  <DirectionalBadge direction={pos.direction} />
                </td>
                <td className="px-4 py-2.5 tabular text-text-secondary">{pos.size}</td>
                <td className="px-4 py-2.5 tabular text-text-secondary">{pos.entry}</td>
                <td className="px-4 py-2.5 tabular text-text-primary">{pos.current}</td>
                <td
                  className={`px-4 py-2.5 tabular font-medium ${
                    pos.pnl >= 0 ? "text-accent-green" : "text-accent-red"
                  }`}
                >
                  {pos.pnl >= 0 ? "+" : ""}
                  {pos.pnl.toFixed(2)}
                </td>
                <td className="px-4 py-2.5">
                  <span
                    className={`flex items-center gap-0.5 tabular font-medium text-[11px] ${
                      pos.pnlPct >= 0 ? "text-accent-green" : "text-accent-red"
                    }`}
                  >
                    {pos.pnlPct >= 0 ? (
                      <TrendingUp size={11} />
                    ) : (
                      <TrendingDown size={11} />
                    )}
                    {pos.pnlPct >= 0 ? "+" : ""}
                    {pos.pnlPct.toFixed(2)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
