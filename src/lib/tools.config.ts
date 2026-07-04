// tools.config.ts — centralised registry for all Thesys tool integrations.
// Every URL comes from an env var so the same build works locally and on a VPS.

export type ToolId =
  | "crypto-scanner"
  | "idx-scanner"
  | "weatherbot"
  | "poly-trading"
  | "mt5-dashboard"
  | "memescreen";

export type IntegrationMode = "iframe" | "api" | "mixed";

export interface ToolConfig {
  id: ToolId;
  /** Display name shown in sidebar and page header */
  name: string;
  /** Short label for nav item */
  navLabel: string;
  /** Lucide icon name */
  icon: string;
  /** URL of the running tool instance */
  url: string;
  /** Accent color used for status dots and highlights */
  color: string;
  /** How Thesys integrates with this tool */
  mode: IntegrationMode;
  /** Nav path inside Thesys */
  path: string;
  /** Brief description shown in tool page header */
  description: string;
}

export const TOOLS: ToolConfig[] = [
  {
    id: "crypto-scanner",
    name: "Crypto Scanner",
    navLabel: "Scanner",
    icon: "ScanSearch",
    url: process.env.NEXT_PUBLIC_CRYPTO_SCANNER_URL ?? "http://localhost:3001",
    color: "#1FCB6B",
    mode: "mixed",
    path: "/scanner",
    description: "Real-time crypto market scanner — signals, momentum & screener",
  },
  {
    id: "idx-scanner",
    name: "IDX Scanner",
    navLabel: "IDX",
    icon: "BarChart2",
    url: process.env.NEXT_PUBLIC_IDX_SCANNER_URL ?? "http://localhost:3002",
    color: "#3B82F6",
    mode: "mixed",
    path: "/idx",
    description: "Indonesia Stock Exchange scanner — equity screener & technicals",
  },
  {
    id: "weatherbot",
    name: "Weather Bot",
    navLabel: "Weather",
    icon: "CloudSun",
    url: process.env.NEXT_PUBLIC_WEATHERBOT_URL ?? "http://localhost:3003",
    color: "#E8A33D",
    mode: "iframe",
    path: "/weather",
    description: "Weather intelligence bot — macro climate & event tracking",
  },
  {
    id: "poly-trading",
    name: "Poly Trading Engine",
    navLabel: "Polymarket",
    icon: "TrendingUp",
    url: process.env.NEXT_PUBLIC_POLY_TRADING_URL ?? "http://localhost:3004",
    color: "#7C6CF0",
    mode: "iframe",
    path: "/polymarket",
    description: "Polymarket prediction market trading engine",
  },
  {
    id: "mt5-dashboard",
    name: "MT5 Dashboard",
    navLabel: "MT5",
    icon: "Gauge",
    url: process.env.NEXT_PUBLIC_MT5_URL ?? "http://localhost:3005",
    color: "#1FCB6B",
    mode: "mixed",
    path: "/mt5",
    description: "MetaTrader 5 live account monitoring & PnL dashboard",
  },
  {
    id: "memescreen",
    name: "Meme Screen",
    navLabel: "Memescreen",
    icon: "Zap",
    url: process.env.NEXT_PUBLIC_MEMESCREEN_URL ?? "http://localhost:3006",
    color: "#F0465C",
    mode: "iframe",
    path: "/memescreen",
    description: "Meme coin radar — social signal & velocity tracker",
  },
];

/** Lookup a tool by id */
export function getTool(id: ToolId): ToolConfig {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool id: ${id}`);
  return tool;
}
