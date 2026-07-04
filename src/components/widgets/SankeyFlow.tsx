"use client";

import ReactECharts from "echarts-for-react";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { theme } from "@/lib/theme";

const SANKEY_DATA = {
  nodes: [
    { name: "Binance" },
    { name: "Coinbase" },
    { name: "Bybit" },
    { name: "BTC" },
    { name: "ETH" },
    { name: "SOL" },
    { name: "Stables" },
    { name: "Altcoins" },
  ],
  links: [
    { source: "Binance",  target: "BTC",     value: 42 },
    { source: "Binance",  target: "ETH",     value: 28 },
    { source: "Binance",  target: "Stables", value: 15 },
    { source: "Coinbase", target: "BTC",     value: 30 },
    { source: "Coinbase", target: "ETH",     value: 20 },
    { source: "Bybit",    target: "SOL",     value: 18 },
    { source: "Bybit",    target: "Altcoins",value: 22 },
    { source: "BTC",      target: "Stables", value: 10 },
    { source: "ETH",      target: "Altcoins",value: 8  },
  ],
};

export default function SankeyFlow() {
  const option = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: theme.bgPanelAlt,
      borderColor: theme.borderSubtle,
      textStyle: { color: theme.textPrimary, fontSize: 12 },
    },
    series: [
      {
        type: "sankey",
        data: SANKEY_DATA.nodes,
        links: SANKEY_DATA.links,
        emphasis: { focus: "adjacency" },
        lineStyle: { color: "gradient", opacity: 0.4 },
        itemStyle: { color: theme.green, borderColor: theme.green },
        label: { color: theme.textSecondary, fontSize: 11 },
        nodeWidth: 12,
        nodeGap: 10,
        left: "2%",
        right: "2%",
        top: "4%",
        bottom: "4%",
      },
    ],
  };

  return (
    <div className="panel flex flex-col h-full">
      <PanelHeader title="Money Flow" />
      <div className="flex-1 min-h-0 p-2">
        <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
          theme="dark"
        />
      </div>
    </div>
  );
}
