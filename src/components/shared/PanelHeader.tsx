"use client";

import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

interface PanelHeaderProps {
  title: string;
  action?: React.ReactNode;
  className?: string;
}

export function PanelHeader({ title, action, className }: PanelHeaderProps) {
  return (
    <div className={cn("panel-header", className)}>
      <span className="panel-title">{title}</span>
      <div className="flex items-center gap-1">
        {action}
        <button className="p-1 rounded hover:bg-bg-panel-alt transition-colors">
          <MoreHorizontal size={13} className="text-text-secondary" />
        </button>
      </div>
    </div>
  );
}

interface DirectionalBadgeProps {
  direction: "long" | "short" | "neutral";
}

export function DirectionalBadge({ direction }: DirectionalBadgeProps) {
  if (direction === "long")
    return <span className="badge-long">LONG</span>;
  if (direction === "short")
    return <span className="badge-short">SHORT</span>;
  return (
    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-text-secondary/10 text-text-secondary">
      NEUTRAL
    </span>
  );
}
