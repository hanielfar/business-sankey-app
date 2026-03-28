"use client";

import { FinancialData, FinancialSummary } from "../lib/types";

interface ExportButtonsProps {
  chartRef: React.RefObject<HTMLDivElement | null>;
  summary: FinancialSummary;
  data: FinancialData;
}

export default function ExportButtons({ chartRef, summary, data }: ExportButtonsProps) {
  const exportPNG = async () => {
    const el = chartRef.current;
    if (!el) return;
    try {
      const Plotly = await import("plotly.js-dist-min");
      const blob = await (Plotly as any).toImage(el, { format: "png", width: 1400, height: 800 });
      const a = document.createElement("a");
      a.href = blob;
      a.download = "sankey-financial-chart.png";
      a.click();
    } catch (e) {
      console.error("PNG export failed:", e);
      alert("PNG export failed. Please try again.");
    }
  };

  const exportHTML = () => {
    const el = chartRef.current;
    if (!el) return;

    const plotlyDiv = el as any;
    const chartData = plotlyDiv.data || [];
    const chartLayout = plotlyDiv.layout || {};

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Business Financial Sankey Chart</title>
  <script src="https://cdn.plot.ly/plotly-2.27.0.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Inter, system-ui, sans-serif; background: #f8fafc; padding: 24px; }
    h1 { font-size: 22px; font-weight: 700; color: #111827; margin-bottom: 8px; }
    p { font-size: 13px; color: #6b7280; margin-bottom: 20px; }
    .metrics { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-bottom: 20px; }
    .metric { background: white; border-radius: 8px; padding: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .metric-label { font-size: 11px; color: #6b7280; margin-bottom: 4px; }
    .metric-value { font-size: 16px; font-weight: 700; }
    .positive { color: #16a34a; }
    .negative { color: #dc2626; }
    .metric-margin { font-size: 11px; color: #6b7280; }
    #chart { background: white; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); padding: 16px; }
  </style>
</head>
<body>
  <h1>Business Financial Sankey Chart</h1>
  <p>Generated on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
  <div class="metrics">
    ${[
      { label: "Total Revenue", value: summary.totalRevenue, isPositive: true },
      { label: "Cost of Revenue", value: summary.costOfRevenue, isPositive: false },
      { label: "Gross Profit", value: summary.grossProfit, margin: summary.grossMargin },
      { label: "Operating Profit", value: summary.operatingProfit, margin: summary.operatingMargin },
      { label: "EBT", value: summary.ebt },
      { label: "Net Profit", value: summary.netProfit, margin: summary.netMargin },
    ].map(m => {
      const pos = m.isPositive !== undefined ? m.isPositive : m.value >= 0;
      const fmt = (n: number) => {
        const abs = Math.abs(n), sign = n < 0 ? "-" : "";
        if (abs >= 1e6) return `${sign}$${(abs/1e6).toFixed(2)}M`;
        if (abs >= 1e3) return `${sign}$${(abs/1e3).toFixed(1)}K`;
        return `${sign}$${abs.toFixed(0)}`;
      };
      return `<div class="metric">
        <div class="metric-label">${m.label}</div>
        <div class="metric-value ${pos ? "positive" : "negative"}">${fmt(m.value)}</div>
        ${"margin" in m ? `<div class="metric-margin">${(m.margin as number).toFixed(1)}% margin</div>` : ""}
      </div>`;
    }).join("")}
  </div>
  <div id="chart"></div>
  <script>
    const data = ${JSON.stringify(chartData)};
    const layout = ${JSON.stringify({ ...chartLayout, autosize: true, paper_bgcolor: "white", plot_bgcolor: "white" })};
    Plotly.newPlot('chart', data, layout, { responsive: true, displayModeBar: false });
  </script>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sankey-financial-chart.html";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={exportPNG}
        className="flex items-center gap-1.5 text-xs bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-1.5 px-3 rounded transition-colors shadow-sm"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Export PNG
      </button>
      <button
        onClick={exportHTML}
        className="flex items-center gap-1.5 text-xs bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-1.5 px-3 rounded transition-colors shadow-sm"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
        Export HTML
      </button>
    </div>
  );
}
