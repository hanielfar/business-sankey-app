"use client";

import { useRef, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { FinancialData } from "./lib/types";
import { calculateFinancials, buildSankeyData } from "./lib/financialCalculations";
import { DEMO_DATA, DEFAULT_DATA } from "./lib/demoData";
import DataInputPanel from "./components/DataInputPanel";
import SummaryPanel from "./components/SummaryPanel";
import ExportButtons from "./components/ExportButtons";

const SankeyChart = dynamic(() => import("./components/SankeyChart"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full min-h-[480px] text-gray-400 text-sm">
      Loading chart...
    </div>
  ),
});

export default function HomePage() {
  const [data, setData] = useState<FinancialData>(DEMO_DATA);
  const chartRef = useRef<HTMLDivElement | null>(null);

  const summary = useMemo(() => calculateFinancials(data), [data]);
  const sankeyData = useMemo(() => buildSankeyData(data, summary), [data, summary]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-gray-900 leading-tight">
            Business Financial Sankey
          </h1>
          <p className="text-xs text-gray-500">Interactive P&L Flow Visualization</p>
        </div>
        <ExportButtons chartRef={chartRef} summary={summary} data={data} />
      </header>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden p-4 gap-4" style={{ height: "calc(100vh - 61px)" }}>
        {/* Left: Data Input */}
        <aside className="w-64 shrink-0 bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col overflow-hidden">
          <h2 className="text-sm font-semibold text-gray-800 mb-3">Financial Data</h2>
          <DataInputPanel
            data={data}
            onChange={setData}
            onLoadDemo={() => setData(DEMO_DATA)}
            onReset={() => setData(DEFAULT_DATA)}
          />
        </aside>

        {/* Right: Chart + Summary */}
        <main className="flex-1 flex flex-col gap-4 overflow-hidden min-w-0">
          {/* Summary metrics */}
          <SummaryPanel summary={summary} />

          {/* Chart */}
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-gray-800">Revenue Flow</h2>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="inline-block w-3 h-3 rounded-sm bg-green-400" />
                  Profit
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-3 h-3 rounded-sm bg-red-400" />
                  Cost
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-3 h-3 rounded-sm bg-blue-400" />
                  Revenue
                </span>
              </div>
            </div>
            <div className="h-[calc(100%-2rem)]" style={{ minHeight: 480 }}>
              <SankeyChart sankeyData={sankeyData} chartRef={chartRef} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
