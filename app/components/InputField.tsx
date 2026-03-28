"use client";

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
}

export default function InputField({ label, value, onChange, prefix = "$" }: InputFieldProps) {
  return (
    <div className="flex items-center gap-2 mb-1.5">
      <label className="text-xs text-gray-600 w-36 shrink-0">{label}</label>
      <div className="relative flex-1">
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">{prefix}</span>
        <input
          type="number"
          min={0}
          value={value === 0 ? "" : value}
          placeholder="0"
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="w-full pl-5 pr-2 py-1 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 bg-white text-gray-800"
        />
      </div>
    </div>
  );
}
