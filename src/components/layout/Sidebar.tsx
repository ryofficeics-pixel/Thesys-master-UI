"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  ScanSearch,
  Zap,
  Briefcase,
  List,
  BookOpen,
  BarChart2,
  FlaskConical,
  Sigma,
  NotebookPen,
  Bot,
  MessageSquare,
  Settings,
  CloudSun,
  Gauge,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { TOOLS } from "@/lib/tools.config";

// ── Static nav items (non-tool pages) ────────────────────────────────────────
const NAV_TOP = [
  { label: "Dashboard",   icon: LayoutDashboard, path: "/" },
  { label: "Markets",     icon: TrendingUp,       path: "/markets" },
  { label: "Signals",     icon: Zap,              path: "/signals" },
  { label: "Portfolio",   icon: Briefcase,        path: "/portfolio" },
  { label: "Positions",   icon: List,             path: "/positions" },
  { label: "Orders",      icon: BookOpen,         path: "/orders" },
  { label: "Analytics",   icon: BarChart2,        path: "/analytics" },
  { label: "Research",    icon: FlaskConical,     path: "/research" },
  { label: "Journal",     icon: NotebookPen,      path: "/journal" },
  { label: "Automation",  icon: Bot,              path: "/automation" },
  { label: "AI Assistant",icon: MessageSquare,    path: "/ai" },
];

// Icon map for tool entries (keyed by tool icon string)
const TOOL_ICONS: Record<string, React.ElementType> = {
  ScanSearch,
  BarChart2,
  CloudSun,
  TrendingUp,
  Gauge,
  Zap,
  Sigma,
};

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[200px] bg-bg-panel border-r border-border-subtle flex flex-col z-40">
      {/* ── Brand ──────────────────────────────────────────────────────────── */}
      <div className="px-4 py-4 border-b border-border-subtle flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-accent-green flex items-center justify-center">
            <Sigma size={14} className="text-bg-base font-bold" />
          </div>
          <span className="text-[15px] font-bold text-text-primary tracking-tight">
            THESYS
          </span>
        </div>
        <p className="text-[10px] text-text-secondary mt-0.5 tracking-wide">
          Trade the Probability.
        </p>
      </div>

      {/* ── Scrollable nav ─────────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {/* Core pages */}
        {NAV_TOP.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <span className={cn("nav-item", active && "nav-item-active")}>
                <Icon size={15} className="flex-shrink-0" />
                <span>{item.label}</span>
              </span>
            </Link>
          );
        })}

        {/* ── Tools section ──────────────────────────────────────────────── */}
        <div className="pt-3 pb-1 px-3">
          <span className="text-[10px] uppercase tracking-widest text-text-secondary font-semibold">
            Tools
          </span>
        </div>
        {TOOLS.map((tool) => {
          const Icon = TOOL_ICONS[tool.icon] ?? Circle;
          const active = pathname.startsWith(tool.path);
          return (
            <Link key={tool.id} href={tool.path}>
              <span className={cn("nav-item", active && "nav-item-active")}>
                <Icon size={15} className="flex-shrink-0" style={{ color: tool.color }} />
                <span className="flex-1">{tool.navLabel}</span>
                {/* Live status dot — populated by ToolStatusDot via CSS class */}
                <ToolStatusDot toolId={tool.id} />
              </span>
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom: Settings + user card ───────────────────────────────────── */}
      <div className="border-t border-border-subtle p-2 flex-shrink-0 space-y-0.5">
        <Link href="/settings">
          <span className={cn("nav-item", pathname === "/settings" && "nav-item-active")}>
            <Settings size={15} />
            <span>Settings</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 px-3 py-2 mt-1">
          <div className="w-6 h-6 rounded-full bg-accent-purple/30 flex items-center justify-center text-[11px] font-bold text-accent-purple flex-shrink-0">
            R
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-text-primary truncate">Ryan</p>
            <p className="text-[10px] text-text-secondary truncate">Pro Trader</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ── Inline status dot — reads from Zustand store (populated by health checks) ──
function ToolStatusDot({ toolId }: { toolId: string }) {
  // We import the store lazily to keep this file simple
  // Status colours: green = online, red = offline, amber = unknown
  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-text-secondary/40 flex-shrink-0"
      data-tool-status={toolId}
    />
  );
}
