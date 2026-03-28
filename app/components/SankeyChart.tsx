"use client";

import { useEffect, useRef, useState } from "react";
import { SankeyData } from "../lib/types";

interface SankeyChartProps {
  sankeyData: SankeyData;
  chartRef: React.RefObject<HTMLDivElement | null>;
}

export default function SankeyChart({ sankeyData, chartRef }: SankeyChartProps) {
  const plotRef = useRef<HTMLDivElement>(null);
  const [plotlyLoaded, setPlotlyLoaded] = useState(false);

  useEffect(() => {
    // Dynamically import Plotly to avoid SSR issues
    import("plotly.js-dist-min").then(() => {
      setPlotlyLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!plotlyLoaded || !plotRef.current) return;

    import("plotly.js-dist-min").then((Plotly) => {
      const { nodes, links } = sankeyData;

      const trace = {
        type: "sankey" as const,
        orientation: "h" as const,
        arrangement: "snap" as const,
        node: {
          pad: 20,
          thickness: 24,
          line: { color: "rgba(0,0,0,0.1)", width: 0.5 },
          label: nodes.map((n) => n.label),
          color: nodes.map((n) => n.color),
          hoverlabel: { font: { size: 12, family: "Inter, sans-serif" } },
        },
        link: {
          source: links.map((l) => l.source),
          target: links.map((l) => l.target),
          value: links.map((l) => l.value),
          color: links.map((l) => l.color),
          label: links.map((l) => l.label),
          hoverlabel: { font: { size: 11, family: "Inter, sans-serif" } },
        },
      };

      const layout = {
        font: {
          size: 11,
          family: "Inter, system-ui, sans-serif",
          color: "#374151",
        },
        paper_bgcolor: "white",
        plot_bgcolor: "white",
        margin: { t: 10, r: 10, b: 10, l: 10 },
        autosize: true,
      };

      const config = {
        responsive: true,
        displayModeBar: false,
        scrollZoom: false,
      };

      Plotly.react(plotRef.current!, [trace], layout, config);
    });
  }, [sankeyData, plotlyLoaded]);

  // Expose the inner div for export
  useEffect(() => {
    if (chartRef && plotRef.current) {
      (chartRef as React.MutableRefObject<HTMLDivElement | null>).current = plotRef.current;
    }
  }, [chartRef]);

  return (
    <div
      ref={plotRef}
      className="w-full h-full"
      style={{ minHeight: 480 }}
    />
  );
}
