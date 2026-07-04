"use client";

import { useEffect, useRef } from "react";
import { theme } from "@/lib/theme";

export default function CandlestickChart() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let cleanup: (() => void) | undefined;

    (async () => {
      const {
        createChart,
        ColorType,
        CrosshairMode,
        CandlestickSeries,
        LineSeries,
      } = await import("lightweight-charts");

      const chart = createChart(containerRef.current!, {
        layout: {
          background: { type: ColorType.Solid, color: theme.bgPanel },
          textColor: theme.textSecondary,
        },
        grid: {
          vertLines: { color: theme.borderSubtle },
          horzLines: { color: theme.borderSubtle },
        },
        crosshair: { mode: CrosshairMode.Normal },
        rightPriceScale: { borderColor: theme.borderSubtle },
        timeScale: { borderColor: theme.borderSubtle, timeVisible: true },
        width: containerRef.current!.clientWidth,
        height: 240,
      });

      // ── Pane 0: Candlesticks (default pane) ────────────────────────────
      const candles = chart.addSeries(CandlestickSeries, {
        upColor:       theme.green,
        downColor:     theme.red,
        borderUpColor: theme.green,
        borderDownColor: theme.red,
        wickUpColor:   theme.green,
        wickDownColor: theme.red,
      });
      const candleData = generateMockCandles(120);
      candles.setData(candleData);

      // ── Pane 1: RSI ─────────────────────────────────────────────────────
      const rsiSeries = chart.addSeries(LineSeries, {
        color: theme.purple,
        lineWidth: 1,
        priceFormat: { type: "price", precision: 1, minMove: 0.1 },
      }, 1);
      rsiSeries.setData(candleData.map((d) => ({ time: d.time, value: mockRsi() })));

      // ── Pane 2: MACD ─────────────────────────────────────────────────────
      let macdVal = 0;
      const macdData = candleData.map((d) => {
        macdVal += (Math.random() - 0.49) * 60;
        return { time: d.time, value: +macdVal.toFixed(2) };
      });
      chart.addSeries(LineSeries, { color: theme.blue,  lineWidth: 1 }, 2).setData(macdData);
      chart.addSeries(LineSeries, { color: theme.amber, lineWidth: 1 }, 2)
        .setData(macdData.map((d) => ({ time: d.time, value: +(d.value * 0.9).toFixed(2) })));

      chart.timeScale().fitContent();

      // Resize observer
      const ro = new ResizeObserver(() => {
        if (containerRef.current) {
          chart.applyOptions({ width: containerRef.current.clientWidth });
        }
      });
      ro.observe(containerRef.current!);

      cleanup = () => {
        ro.disconnect();
        chart.remove();
      };
    })();

    return () => cleanup?.();
  }, []);

  return (
    <div className="panel flex flex-col">
      <div className="panel-header gap-3">
        <span className="panel-title">BTC / USDT</span>
        <div className="flex items-center gap-1 ml-2">
          {["1m", "5m", "15m", "1h", "4h", "1D"].map((tf) => (
            <button
              key={tf}
              className="text-[11px] px-2 py-0.5 rounded hover:bg-bg-panel-alt text-text-secondary hover:text-text-primary transition-colors"
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      <div ref={containerRef} className="w-full" />
    </div>
  );
}

// ── Mock data helpers ─────────────────────────────────────────────────────────
type UTCTimestamp = import("lightweight-charts").UTCTimestamp;

function generateMockCandles(count: number) {
  const now = Math.floor(Date.now() / 1000);
  const interval = 3600;
  let price = 67000;
  return Array.from({ length: count }, (_, i) => {
    const open  = price;
    const chg   = (Math.random() - 0.48) * 800;
    const close = open + chg;
    const high  = Math.max(open, close) + Math.random() * 300;
    const low   = Math.min(open, close) - Math.random() * 300;
    price = close;
    return {
      time:  (now - (count - i) * interval) as UTCTimestamp,
      open:  +open.toFixed(2),
      high:  +high.toFixed(2),
      low:   +low.toFixed(2),
      close: +close.toFixed(2),
    };
  });
}

let _rsi = 55;
function mockRsi(): number {
  _rsi += (Math.random() - 0.5) * 6;
  _rsi = Math.max(10, Math.min(90, _rsi));
  return +_rsi.toFixed(1);
}
