"use client";

import ReactECharts from "echarts-for-react";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { theme } from "@/lib/theme";

function generatePnlData() {
  const now = Date.now();
  const day = 86400000;
  let cum = 0;
  return Array.from({ length: 30 }, (_, i) => {
    const delta = (Math.random() - 0.42) * 400;
    cum += delta;
    return {
      date: new Date(now - (29 - i) * day).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: +cum.toFixed(2),
    };
  });
}

const PNL_DATA = generatePnlData();

export default function DailyPnlChart() {
  const option = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: theme.bgPanelAlt,
      borderColor: theme.borderSubtle,
      textStyle: { color: theme.textPrimary, fontSize: 12 },
      formatter: (params: { name: string; value: number }[]) =>
        `${params[0].name}<br/><b>${params[0].value >= 0 ? "+" : ""}$${params[0].value.toFixed(2)}</b>`,
    },
    grid: { left: 10, right: 16, top: 8, bottom: 24, containLabel: true },
    xAxis: {
      type: "category",
      data: PNL_DATA.map((d) => d.date),
      axisLine: { lineStyle: { color: theme.borderSubtle } },
      axisTick: { show: false },
      axisLabel: { color: theme.textSecondary, fontSize: 10, interval: 4 },
    },
    yAxis: {
      type: "value",
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: theme.borderSubtle, type: "dashed" } },
      axisLabel: {
        color: theme.textSecondary,
        fontSize: 10,
        formatter: (v: number) => `$${v >= 0 ? "+" : ""}${v.toFixed(0)}`,
      },
    },
    series: [
      {
        type: "line",
        data: PNL_DATA.map((d) => d.value),
        smooth: true,
        lineStyle: { color: theme.green, width: 2 },
        itemStyle: { color: theme.green },
        symbol: "none",
        areaStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: `${theme.green}40` },
              { offset: 1, color: `${theme.green}00` },
            ],
          },
        },
      },
    ],
  };

  return (
    <div className="panel flex flex-col">
      <PanelHeader title="Cumulative PnL (30d)" />
      <ReactECharts
        option={option}
        style={{ height: 180, width: "100%" }}
        theme="dark"
      />
    </div>
  );
}
