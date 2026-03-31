"use client";

import { AreaSeries, createChart, type IChartApi } from "lightweight-charts";
import { useEffect, useRef } from "react";

const demoSeries = [
  { time: "2025-01-01", value: 101 },
  { time: "2025-01-02", value: 103 },
  { time: "2025-01-03", value: 99 },
  { time: "2025-01-04", value: 108 },
  { time: "2025-01-05", value: 112 }
];

export function ChartPlaceholder() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const chart: IChartApi = createChart(containerRef.current, {
      autoSize: true,
      layout: {
        background: { color: "transparent" },
        textColor: "#cbd5e1"
      },
      grid: {
        vertLines: { color: "rgba(148, 163, 184, 0.08)" },
        horzLines: { color: "rgba(148, 163, 184, 0.08)" }
      },
      crosshair: {
        vertLine: { color: "#06b6d4" },
        horzLine: { color: "#06b6d4" }
      },
      rightPriceScale: {
        borderColor: "rgba(148, 163, 184, 0.14)"
      },
      timeScale: {
        borderColor: "rgba(148, 163, 184, 0.14)"
      }
    });

    const series = chart.addSeries(AreaSeries, {
      lineColor: "#22c55e",
      topColor: "rgba(34, 197, 94, 0.35)",
      bottomColor: "rgba(34, 197, 94, 0.02)"
    });

    series.setData(demoSeries);

    return () => {
      chart.remove();
    };
  }, []);

  return <div ref={containerRef} className="h-[340px] w-full" />;
}
