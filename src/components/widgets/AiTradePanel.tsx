"use client";

import { CheckCircle2, Circle, AlertTriangle, Zap } from "lucide-react";
import { DirectionalBadge } from "@/components/shared/PanelHeader";

const AI_SIGNAL = {
  asset: "BTC/USDT",
  direction: "long" as const,
  confidence: 78,
  factors: [
    { label: "4H trend is bullish (EMA 20 > EMA 50)",   status: "pass"    },
    { label: "RSI(14) recovering from oversold zone",    status: "pass"    },
    { label: "Volume spike +43% vs 20-day avg",          status: "pass"    },
    { label: "Funding rate neutral (0.01%)",             status: "neutral" },
    { label: "BTC dominance declining — alt risk on",    status: "warn"    },
    { label: "US macro: CPI print due tomorrow",         status: "warn"    },
  ],
};

const TRADE_PLAN = {
  entry: "67,200 – 67,500",
  target1: "69,800",
  target2: "72,500",
  stopLoss: "65,400",
  rr: "2.4 : 1",
  size: "0.15 BTC",
  maxRisk: "$270 (1.2% of portfolio)",
};

export default function AiTradePanel() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* ── AI Reasoning ─────────────────────────────────────────────────── */}
      <div className="panel flex flex-col">
        <div className="panel-header">
          <div className="flex items-center gap-2">
            <Zap size={13} className="text-accent-purple" />
            <span className="panel-title">AI Trade Explanation</span>
          </div>
          <div className="flex items-center gap-2">
            <DirectionalBadge direction={AI_SIGNAL.direction} />
            <span className="text-[11px] font-semibold text-accent-purple">
              {AI_SIGNAL.confidence}% conviction
            </span>
          </div>
        </div>

        <div className="p-4 space-y-2.5">
          <p className="text-[12px] text-text-secondary">
            Signal for{" "}
            <span className="text-text-primary font-semibold">{AI_SIGNAL.asset}</span>
          </p>
          {AI_SIGNAL.factors.map((f, i) => (
            <div key={i} className="flex items-start gap-2.5">
              {f.status === "pass" ? (
                <CheckCircle2 size={13} className="text-accent-green flex-shrink-0 mt-0.5" />
              ) : f.status === "warn" ? (
                <AlertTriangle size={13} className="text-accent-amber flex-shrink-0 mt-0.5" />
              ) : (
                <Circle size={13} className="text-text-secondary flex-shrink-0 mt-0.5" />
              )}
              <span className="text-[12px] text-text-primary">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Trade Execution Plan ─────────────────────────────────────────── */}
      <div className="panel flex flex-col">
        <div className="panel-header">
          <span className="panel-title">Trade Execution Plan</span>
          <button className="px-3 py-1 rounded text-[11px] font-semibold bg-accent-green text-bg-base hover:bg-accent-green/90 transition-colors">
            Execute Plan
          </button>
        </div>

        <div className="p-4 grid grid-cols-2 gap-3">
          {[
            { label: "Entry Zone",   value: TRADE_PLAN.entry,   color: "text-text-primary" },
            { label: "Stop Loss",    value: TRADE_PLAN.stopLoss, color: "text-accent-red"  },
            { label: "Target 1",     value: TRADE_PLAN.target1,  color: "text-accent-green"},
            { label: "Target 2",     value: TRADE_PLAN.target2,  color: "text-accent-green"},
            { label: "Risk/Reward",  value: TRADE_PLAN.rr,       color: "text-accent-blue" },
            { label: "Size",         value: TRADE_PLAN.size,     color: "text-text-primary"},
          ].map((row) => (
            <div key={row.label} className="bg-bg-panel-alt rounded-md px-3 py-2.5">
              <p className="text-[10px] uppercase tracking-wide text-text-secondary mb-0.5">
                {row.label}
              </p>
              <p className={`text-[13px] font-semibold tabular ${row.color}`}>{row.value}</p>
            </div>
          ))}
        </div>

        <div className="px-4 pb-4">
          <div className="bg-accent-amber/10 border border-accent-amber/25 rounded-md px-3 py-2">
            <p className="text-[11px] text-accent-amber font-medium">Max Risk</p>
            <p className="text-[12px] text-text-primary">{TRADE_PLAN.maxRisk}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
