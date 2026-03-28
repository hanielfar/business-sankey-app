"use client";

import { useRef } from "react";
import { FinancialData } from "../lib/types";
import { parseCSV } from "../lib/csvParser";
import InputField from "./InputField";
import SectionHeader from "./SectionHeader";

interface DataInputPanelProps {
  data: FinancialData;
  onChange: (data: FinancialData) => void;
  onLoadDemo: () => void;
  onReset: () => void;
}

export default function DataInputPanel({ data, onChange, onLoadDemo, onReset }: DataInputPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof FinancialData) => (value: number) => {
    onChange({ ...data, [key]: value });
  };

  const handleCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseCSV(file);
      onChange({ ...data, ...parsed });
    } catch {
      alert("Failed to parse CSV. Check format and try again.");
    }
    e.target.value = "";
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Action buttons */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <button
          onClick={onLoadDemo}
          className="flex-1 min-w-0 text-xs bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-3 rounded transition-colors"
        >
          Load Demo
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="flex-1 min-w-0 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-1.5 px-3 rounded transition-colors border border-gray-300"
        >
          Upload CSV
        </button>
        <button
          onClick={onReset}
          className="flex-1 min-w-0 text-xs bg-red-50 hover:bg-red-100 text-red-600 font-medium py-1.5 px-3 rounded transition-colors border border-red-200"
        >
          Reset
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleCSV}
        />
      </div>

      {/* Scrollable inputs */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-0">
        <SectionHeader title="Revenue" color="blue" />
        <InputField label="Product Revenue" value={data.productRevenue} onChange={set("productRevenue")} />
        <InputField label="Service Revenue" value={data.serviceRevenue} onChange={set("serviceRevenue")} />
        <InputField label="Other Revenue" value={data.otherRevenue} onChange={set("otherRevenue")} />

        <SectionHeader title="Cost of Revenue" color="red" />
        <InputField label="Cost of Goods" value={data.costOfGoods} onChange={set("costOfGoods")} />
        <InputField label="Direct Labor" value={data.directLabor} onChange={set("directLabor")} />
        <InputField label="Mfg Overhead" value={data.manufacturingOverhead} onChange={set("manufacturingOverhead")} />

        <SectionHeader title="Operating Expenses" color="orange" />
        <InputField label="Salaries" value={data.salaries} onChange={set("salaries")} />
        <InputField label="Marketing" value={data.marketing} onChange={set("marketing")} />
        <InputField label="R&D" value={data.rdExpenses} onChange={set("rdExpenses")} />
        <InputField label="Admin Expenses" value={data.adminExpenses} onChange={set("adminExpenses")} />
        <InputField label="Depreciation" value={data.depreciation} onChange={set("depreciation")} />

        <SectionHeader title="Below the Line" color="purple" />
        <InputField label="Interest Expense" value={data.interestExpense} onChange={set("interestExpense")} />
        <InputField label="Taxes" value={data.taxes} onChange={set("taxes")} />
      </div>
    </div>
  );
}
