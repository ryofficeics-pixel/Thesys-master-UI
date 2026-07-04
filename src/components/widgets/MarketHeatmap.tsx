"use client";

import ReactECharts from "echarts-for-react";
import { PanelHeader } from "@/components/shared/PanelHeader";
import { theme } from "@/lib/theme";

const HEATMAP_DATA = [
  { name: "BTC",   value: 2.4,  mcap: 1300 },
  { name: "ETH",   value: 1.1,  mcap: 440  },
  { name: "BNB",   value: -0.4, mcap: 90   },
  { name: "SOL",   value: 3.2,  mcap: 75   },
  { name: "XRP",   value: 0.2,  mcap: 32   },
  { name: "DOGE",  value: 4.1,  mcap: 22   },
  { name: "ADA",   value: -1.1, mcap: 18   },
  { name: "AVAX",  value: -0.3, mcap: 16   },
  { name: "LINK",  value: 2.0,  mcap: 9    },
  { name: "DOT",   value: -0.6, mcap: 8    },
  { name: "MATIC", value: 0.7,  mcap: 7    },
  { name: "UNI",   value: 0.8,  mcap: 6    },
];

export default function MarketHeatmap() {
  const option = {
    backgroundColor: "transparent",
    tooltip: {
      formatter: (p: { data: { name: string; value: number[] } }) =>
        `<b>${p.data.name}</b><br/>${p.data.value[2] >= 0 ? "+" : ""}${p.data.value[2].toFixed(2)}%`,
      backgroundColor: theme.bgPanelAlt,
      borderColor: theme.borderSubtle,
      textStyle: { color: theme.textPrimary, fontSize: 12 },
    },
    series: [
      {
        type: "treemap",
        data: HEATMAP_DATA.map((d) => ({
          name: d.name,
          value: d.mcap,
          label: {
            formatter: `{name|${d.name}}\n{val|${d.value >= 0 ? "+" : ""}${d.value.toFixed(2)}%}`,
            rich: {
              name: { fontSize: 12, fontWeight: 600, color: theme.textPrimary },
              val: { fontSize: 11, color: d.value >= 0 ? theme.green : theme.red },
            },
          },
          itemStyle: {
            color: d.value > 2
              ? "#0f5c2e"
              : d.value > 0
              ? "#0d3d1f"
              : d.value > -1
              ? "#3d0f1a"
              : "#5c0f1f",
            borderColor: theme.bgPanel,
            borderWidth: 2,
          },
        })),
        roam: false,
        nodeClick: false,
        breadcrumb: { show: false },
        label: { show: true, position: "insideTopLeft" },
        levels: [{ itemStyle: { borderColor: theme.bgBase, borderWidth: 3, gapWidth: 3 } }],
        left: 0, right: 0, top: 0, bottom: 0,
      },
    ],
  };

  return (
    <div className="panel flex flex-col h-full">
      <PanelHeader title="Market Heatmap" />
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
