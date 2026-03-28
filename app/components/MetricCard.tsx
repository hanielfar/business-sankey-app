"use client";

interface MetricCardProps {
  label: string;
  value: number;
  margin?: number;
  positive?: boolean;
}

function formatCurrency(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

export default function MetricCard({ label, value, margin, positive }: MetricCardProps) {
  const isPositive = positive !== undefined ? positive : value >= 0;
  return (
    <div className={`rounded-lg border p-2.5 ${isPositive ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
      <div className="text-xs text-gray-500 mb-0.5">{label}</div>
      <div className={`text-base font-bold ${isPositive ? "text-green-700" : "text-red-700"}`}>
        {formatCurrency(value)}
      </div>
      {margin !== undefined && (
        <div className={`text-xs font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
          {margin.toFixed(1)}% margin
        </div>
      )}
    </div>
  );
}
