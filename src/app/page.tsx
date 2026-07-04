"use client";

import dynamic from "next/dynamic";
import KpiCard from "@/components/widgets/KpiCard";
import PositionsTable from "@/components/widgets/PositionsTable";
import AiTradePanel from "@/components/widgets/AiTradePanel";
import DailyPnlChart from "@/components/widgets/DailyPnlChart";
import { TOOLS } from "@/lib/tools.config";
import Link from "next/link";

// Charts use browser APIs — load client-side only
const CandlestickChart = dynamic(
  () => import("@/components/widgets/CandlestickChart"),
  { ssr: false, loading: () => <ChartSkeleton height={320} /> }
);
const SankeyFlow = dynamic(
  () => import("@/components/widgets/SankeyFlow"),
  { ssr: false, loading: () => <ChartSkeleton height={280} /> }
);
const MarketHeatmap = dynamic(
  () => import("@/components/widgets/MarketHeatmap"),
  { ssr: false, loading: () => <ChartSkeleton height={280} /> }
);

// ── KPI mock data ─────────────────────────────────────────────────────────────
const KPI_DATA = [
  { label: "Net Worth",      value: "22,485.30", prefix: "$", change: "+$340.12", changePercent:  1.54, subtext: "vs yesterday"    },
  { label: "Daily PnL",      value: "+$340.12",               change: "+1.54%",   changePercent:  1.54, subtext: "today"           },
  { label: "Monthly Return", value: "+8.32%",                 change: "+2.1%",    changePercent:  2.1,  subtext: "vs last month"   },
  { label: "Win Rate",       value: "67.4%",                  change: "+3.2%",    changePercent:  3.2,  subtext: "last 30 trades"  },
  { label: "Risk Score",     value: "34 / 100",               change: "-4",       changePercent: -4,    subtext: "Low risk"        },
  { label: "Exposure",       value: "42.8%",                  change: "-2.1%",    changePercent: -2.1,  subtext: "of portfolio"    },
];

export default function DashboardPage() {
  return (
    <div className="space-y-4">

      {/* ── Row 1: KPI cards ────────────────────────────────────────────── */}
      <div className="grid grid-cols-6 gap-3">
        {KPI_DATA.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* ── Row 2: Market overview strip ────────────────────────────────── */}
      <MarketOverviewStrip />

      {/* ── Row 3: Main chart + Sankey/Heatmap ──────────────────────────── */}
      <div className="grid grid-cols-5 gap-4" style={{ minHeight: 300 }}>
        <div className="col-span-3">
          <CandlestickChart />
        </div>
        <div className="col-span-2 grid grid-rows-2 gap-4">
          <SankeyFlow />
          <MarketHeatmap />
        </div>
      </div>

      {/* ── Row 4: AI Trade panel ────────────────────────────────────────── */}
      <AiTradePanel />

      {/* ── Row 5: Positions table + PnL chart ──────────────────────────── */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <PositionsTable />
        </div>
        <div>
          <DailyPnlChart />
        </div>
      </div>

      {/* ── Row 6: Tool status cards ─────────────────────────────────────── */}
      <ToolStatusGrid />
    </div>
  );
}

// ── Market overview strip ─────────────────────────────────────────────────────
const MARKET_OVERVIEW = [
  { symbol: "BTC",   price: "67,420",  pct:  1.24 },
  { symbol: "ETH",   price: "3,512",   pct:  0.87 },
  { symbol: "SOL",   price: "172.45",  pct:  2.31 },
  { symbol: "BNB",   price: "594.30",  pct: -0.42 },
  { symbol: "DOGE",  price: "0.1623",  pct:  3.11 },
  { symbol: "TOTAL", price: "$2.41T",  pct:  1.05 },
  { symbol: "DXY",   price: "104.23",  pct: -0.18 },
  { symbol: "GOLD",  price: "2,318",   pct:  0.34 },
];

function MarketOverviewStrip() {
  return (
    <div className="panel flex items-center gap-0 overflow-x-auto py-2 px-3">
        {MARKET_OVERVIEW.map((item) => (
        <div
          key={item.symbol}
          className="flex items-center gap-2 px-4 flex-shrink-0 border-r border-border-subtle last:border-0"
        >
          <span className="text-[11px] font-semibold text-text-secondary uppercase">
            {item.symbol}
          </span>
          <span className="text-[13px] font-semibold tabular text-text-primary">
            {item.price}
          </span>
          <span
            className={`text-[11px] tabular font-medium ${
              item.pct >= 0 ? "text-accent-green" : "text-accent-red"
            }`}
          >
            {item.pct >= 0 ? "+" : ""}
            {item.pct.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Tool status grid ──────────────────────────────────────────────────────────
function ToolStatusGrid() {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-widest text-text-secondary font-semibold mb-2">
        Tool Status
      </p>
      <div className="grid grid-cols-6 gap-3">
        {TOOLS.map((tool) => (
          <Link key={tool.id} href={tool.path}>
            <div className="panel px-4 py-3 hover:bg-bg-panel-alt transition-colors cursor-pointer group">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-[11px] font-semibold uppercase tracking-wide"
                  style={{ color: tool.color }}
                >
                  {tool.navLabel}
                </span>
                {/* Status dot — static pending live health check wiring */}
                <span className="w-2 h-2 rounded-full bg-text-secondary/30 group-hover:bg-accent-amber transition-colors" />
              </div>
              <p className="text-[11px] text-text-secondary leading-snug line-clamp-2">
                {tool.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────
function ChartSkeleton({ height }: { height: number }) {
  return (
    <div
      className="panel animate-pulse"
      style={{ height }}
    >
      <div className="panel-header">
        <div className="h-3 w-24 bg-border-subtle rounded" />
      </div>
      <div className="flex items-center justify-center h-full">
        <span className="text-[12px] text-text-secondary">Loading chart…</span>
      </div>
    </div>
  );
}
