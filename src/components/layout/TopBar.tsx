"use client";

import { Bell, Search, Wifi } from "lucide-react";

/** Returns a time-appropriate greeting for the given hour (0-23). */
function greeting(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function TopBar() {
  const hour = new Date().getHours();

  return (
    <header className="h-14 border-b border-border-subtle bg-bg-panel flex items-center px-5 gap-4 flex-shrink-0">
      {/* ── Greeting ──────────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[22px] font-semibold text-text-primary truncate">
          {greeting(hour)}, Ryan.
        </h1>
      </div>

      {/* ── Search bar ────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 bg-bg-panel-alt border border-border-subtle rounded-md px-3 py-1.5 w-56">
        <Search size={13} className="text-text-secondary flex-shrink-0" />
        <input
          type="text"
          placeholder="Search markets, tools…"
          className="bg-transparent text-[13px] text-text-primary placeholder:text-text-secondary outline-none w-full"
        />
        <kbd className="text-[10px] text-text-secondary border border-border-subtle rounded px-1">
          /
        </kbd>
      </div>

      {/* ── Market status indicator ───────────────────────────────────────── */}
      <div className="flex items-center gap-1.5 text-[11px] text-text-secondary">
        <Wifi size={13} className="text-accent-green" />
        <span className="text-accent-green font-medium">Live</span>
      </div>

      {/* ── Notifications ─────────────────────────────────────────────────── */}
      <button className="relative p-1.5 rounded-md hover:bg-bg-panel-alt transition-colors">
        <Bell size={16} className="text-text-secondary" />
        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent-red" />
      </button>
    </header>
  );
}
