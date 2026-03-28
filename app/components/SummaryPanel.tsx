"use client";

import { FinancialSummary } from "../lib/types";
import MetricCard from "./MetricCard";

interface SummaryPanelProps {
  summary: FinancialSummary;
}

function fmt(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

export default function SummaryPanel({ summary }: SummaryPanelProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 mb-4">
      <MetricCard label="Total Revenue" value={summary.totalRevenue} positive={true} />
      <MetricCard label="Cost of Revenue" value={summary.costOfRevenue} positive={false} />
      <MetricCard label="Gross Profit" value={summary.grossProfit} margin={summary.grossMargin} />
      <MetricCard label="Operating Profit" value={summary.operatingProfit} margin={summary.operatingMargin} />
      <MetricCard label="EBT" value={summary.ebt} />
      <MetricCard label="Net Profit" value={summary.netProfit} margin={summary.netMargin} />
    </div>
  );
}
