"use client";

import { useEffect, useState } from "react";
import { ExternalLink, RefreshCw, WifiOff, Loader2 } from "lucide-react";
import type { ToolConfig } from "@/lib/tools.config";

type ConnectionStatus = "connecting" | "online" | "offline";

interface ToolFrameProps {
  tool: ToolConfig;
  /** Height of the iframe area. Defaults to fill available space. */
  height?: string;
}

export default function ToolFrame({ tool, height = "calc(100vh - 9rem)" }: ToolFrameProps) {
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [lastSeen, setLastSeen] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function ping() {
      try {
        const res = await fetch(`/api/health/${tool.id}`, { cache: "no-store" });
        const data = await res.json();
        if (!cancelled) {
          if (data.online) {
            setStatus("online");
            setLastSeen(new Date().toLocaleTimeString());
          } else {
            setStatus("offline");
          }
        }
      } catch {
        if (!cancelled) setStatus("offline");
      }
    }

    ping();
    const interval = setInterval(ping, 15_000); // re-check every 15 s
    return () => { cancelled = true; clearInterval(interval); };
  }, [tool.id, reloadKey]);

  return (
    <div className="flex flex-col gap-3">
      {/* ── Status bar ────────────────────────────────────────────────────── */}
      <div className="panel flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div
            className={`w-2 h-2 rounded-full flex-shrink-0 ${
              status === "online"
                ? "bg-accent-green animate-pulse"
                : status === "offline"
                ? "bg-accent-red"
                : "bg-accent-amber animate-pulse"
            }`}
          />
          <div>
            <span className="text-[13px] font-semibold text-text-primary">{tool.name}</span>
            <span className="text-[11px] text-text-secondary ml-2">{tool.description}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastSeen && (
            <span className="text-[11px] text-text-secondary">
              Last seen {lastSeen}
            </span>
          )}
          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded ${
              status === "online"
                ? "bg-accent-green/15 text-accent-green"
                : status === "offline"
                ? "bg-accent-red/15 text-accent-red"
                : "bg-accent-amber/15 text-accent-amber"
            }`}
          >
            {status === "connecting" ? "Connecting…" : status === "online" ? "Online" : "Offline"}
          </span>

          {/* Reload button */}
          <button
            onClick={() => { setStatus("connecting"); setReloadKey((k) => k + 1); }}
            className="p-1.5 rounded hover:bg-bg-panel-alt transition-colors"
            title="Reload tool"
          >
            <RefreshCw size={13} className="text-text-secondary" />
          </button>

          {/* Open in new tab */}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded hover:bg-bg-panel-alt transition-colors"
            title="Open in new tab"
          >
            <ExternalLink size={13} className="text-text-secondary" />
          </a>
        </div>
      </div>

      {/* ── iframe / offline overlay ───────────────────────────────────────── */}
      <div
        className="panel overflow-hidden relative"
        style={{ height }}
      >
        {status === "offline" ? (
          <OfflineOverlay tool={tool} onRetry={() => { setStatus("connecting"); setReloadKey((k) => k + 1); }} />
        ) : status === "connecting" ? (
          <ConnectingOverlay />
        ) : (
          <iframe
            key={reloadKey}
            src={tool.url}
            title={tool.name}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        )}
      </div>
    </div>
  );
}

function OfflineOverlay({ tool, onRetry }: { tool: ToolConfig; onRetry: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg-panel">
      <WifiOff size={40} className="text-text-secondary/40" />
      <div className="text-center">
        <p className="text-[15px] font-semibold text-text-primary">{tool.name} is offline</p>
        <p className="text-[13px] text-text-secondary mt-1">
          Expected at{" "}
          <code className="text-accent-amber text-[12px] bg-bg-panel-alt px-1.5 py-0.5 rounded">
            {tool.url}
          </code>
        </p>
        <p className="text-[12px] text-text-secondary mt-1">
          Start the tool, then click Retry.
        </p>
      </div>
      <button
        onClick={onRetry}
        className="mt-2 flex items-center gap-2 px-4 py-2 rounded-md bg-accent-blue/20 text-accent-blue text-[13px] font-medium hover:bg-accent-blue/30 transition-colors"
      >
        <RefreshCw size={13} />
        Retry connection
      </button>
    </div>
  );
}

function ConnectingOverlay() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg-panel">
      <Loader2 size={28} className="text-accent-blue animate-spin" />
      <p className="text-[13px] text-text-secondary">Connecting to tool…</p>
    </div>
  );
}
