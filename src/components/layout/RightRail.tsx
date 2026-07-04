"use client";

import { useState } from "react";
import { Clock, Send, Sparkles } from "lucide-react";
import { PanelHeader } from "@/components/shared/PanelHeader";

// ── Mock data ─────────────────────────────────────────────────────────────────
const NEWS = [
  {
    id: 1,
    headline: "Fed signals potential rate cut in Q3 as inflation cools",
    source: "Reuters",
    time: "2m ago",
    tag: "Macro",
    tagColor: "text-accent-amber",
  },
  {
    id: 2,
    headline: "Bitcoin ETF inflows hit $500M in a single day — record high",
    source: "CoinDesk",
    time: "14m ago",
    tag: "Crypto",
    tagColor: "text-accent-green",
  },
  {
    id: 3,
    headline: "NVDA beats earnings estimates, shares up 8% pre-market",
    source: "Bloomberg",
    time: "31m ago",
    tag: "Equities",
    tagColor: "text-accent-blue",
  },
  {
    id: 4,
    headline: "Polymarket: Trump re-election odds rise to 64%",
    source: "Polymarket",
    time: "1h ago",
    tag: "Politics",
    tagColor: "text-accent-purple",
  },
];

const CALENDAR = [
  { time: "14:00", event: "US ISM Manufacturing PMI", impact: "high" },
  { time: "16:30", event: "US Crude Oil Inventories", impact: "medium" },
  { time: "20:00", event: "FOMC Meeting Minutes", impact: "high" },
];

const PROMPTS = [
  "Summarise today's signals",
  "Top movers this hour",
  "Risk assessment",
  "Market sentiment",
];

export default function RightRail() {
  const [chatInput, setChatInput] = useState("");

  return (
    <aside className="fixed right-0 top-0 h-screen w-[330px] bg-bg-panel border-l border-border-subtle flex flex-col z-40 overflow-hidden">

      {/* ── News Feed ─────────────────────────────────────────────────────── */}
      <section className="flex-shrink-0">
        <PanelHeader title="Market News" />
        <div className="divide-y divide-border-subtle">
          {NEWS.map((item) => (
            <div key={item.id} className="px-4 py-2.5 hover:bg-bg-panel-alt transition-colors group">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-semibold uppercase tracking-wide ${item.tagColor}`}>
                  {item.tag}
                </span>
                <span className="text-[10px] text-text-secondary flex items-center gap-1">
                  <Clock size={9} />
                  {item.time}
                </span>
              </div>
              <p className="text-[12px] text-text-primary leading-snug line-clamp-2 group-hover:text-white transition-colors">
                {item.headline}
              </p>
              <p className="text-[10px] text-text-secondary mt-0.5">{item.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Economic Calendar ─────────────────────────────────────────────── */}
      <section className="flex-shrink-0 border-t border-border-subtle">
        <PanelHeader title="Economic Calendar" />
        <div className="px-4 py-2 space-y-2">
          {CALENDAR.map((ev, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[11px] tabular text-text-secondary w-10 flex-shrink-0">
                {ev.time}
              </span>
              <div
                className={`w-1 h-1 rounded-full flex-shrink-0 ${
                  ev.impact === "high" ? "bg-accent-red" : "bg-accent-amber"
                }`}
              />
              <span className="text-[12px] text-text-primary truncate">{ev.event}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sentiment Gauge ───────────────────────────────────────────────── */}
      <section className="flex-shrink-0 border-t border-border-subtle">
        <PanelHeader title="Market Sentiment" />
        <div className="px-4 py-3 flex items-center justify-around">
          <SentimentArc value={62} label="Fear / Greed" color="#1FCB6B" />
          <SentimentArc value={78} label="AI Conviction" color="#7C6CF0" />
        </div>
      </section>

      {/* ── AI Chat ───────────────────────────────────────────────────────── */}
      <section className="flex-1 border-t border-border-subtle flex flex-col min-h-0">
        <div className="panel-header flex-shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles size={13} className="text-accent-purple" />
            <span className="panel-title">THESYS AI</span>
          </div>
        </div>

        {/* Chat body */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          <div className="flex gap-2">
            <div className="w-5 h-5 rounded bg-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles size={11} className="text-accent-purple" />
            </div>
            <div className="bg-bg-panel-alt rounded-lg px-3 py-2 text-[12px] text-text-primary max-w-[220px]">
              Hi Ryan! I&apos;m THESYS AI. Ask me about market conditions, signals, or
              portfolio analysis.
            </div>
          </div>
        </div>

        {/* Quick prompts */}
        <div className="px-3 pb-2 flex gap-1.5 flex-wrap flex-shrink-0">
          {PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => setChatInput(p)}
              className="text-[10px] px-2 py-1 rounded-full border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent-purple/50 transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <div className="px-3 pb-3 flex-shrink-0">
          <div className="flex items-center gap-2 bg-bg-panel-alt border border-border-subtle rounded-lg px-3 py-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask THESYS AI…"
              className="flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-secondary outline-none"
            />
            <button
              className="p-1 rounded hover:bg-accent-purple/20 transition-colors"
              onClick={() => setChatInput("")}
            >
              <Send size={13} className="text-accent-purple" />
            </button>
          </div>
        </div>
      </section>
    </aside>
  );
}

// ── SVG arc gauge ─────────────────────────────────────────────────────────────
function SentimentArc({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 28;
  const circ = Math.PI * r; // half circle
  const offset = circ * (1 - value / 100);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-9 overflow-hidden">
        <svg width="64" height="36" viewBox="0 0 64 36">
          {/* Track */}
          <path
            d="M 4 32 A 28 28 0 0 1 60 32"
            fill="none"
            stroke="#232830"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Fill */}
          <path
            d="M 4 32 A 28 28 0 0 1 60 32"
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[13px] font-bold tabular"
          style={{ color }}
        >
          {value}
        </span>
      </div>
      <span className="text-[10px] text-text-secondary text-center">{label}</span>
    </div>
  );
}
