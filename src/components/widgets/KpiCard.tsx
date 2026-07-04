"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface KpiCardProps {
  label: string;
  value: string;
  change?: string;
  changePercent?: number;
  prefix?: string;
  suffix?: string;
  subtext?: string;
}

export default function KpiCard({
  label,
  value,
  change,
  changePercent,
  prefix,
  suffix,
  subtext,
}: KpiCardProps) {
  const positive = changePercent !== undefined ? changePercent >= 0 : undefined;

  return (
    <div className="panel px-4 py-3 flex flex-col gap-1 min-w-0">
      <span className="kpi-label">{label}</span>

      <div className="flex items-baseline gap-1 min-w-0">
        {prefix && (
          <span className="text-[13px] text-text-secondary font-medium">{prefix}</span>
        )}
        <span className="kpi-value tabular truncate">{value}</span>
        {suffix && (
          <span className="text-[13px] text-text-secondary font-medium">{suffix}</span>
        )}
      </div>

      {(change || subtext) && (
        <div className="flex items-center gap-1.5">
          {change && changePercent !== undefined && (
            <span
              className={cn(
                "flex items-center gap-0.5 text-[12px] font-medium tabular",
                positive ? "text-accent-green" : "text-accent-red"
              )}
            >
              {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {positive ? "+" : ""}
              {change}
            </span>
          )}
          {subtext && (
            <span className="text-[11px] text-text-secondary">{subtext}</span>
          )}
        </div>
      )}
    </div>
  );
}
