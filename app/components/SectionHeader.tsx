"use client";

interface SectionHeaderProps {
  title: string;
  color?: "blue" | "red" | "green" | "orange" | "purple";
}

const colorMap = {
  blue: "bg-blue-50 text-blue-700 border-blue-200",
  red: "bg-red-50 text-red-700 border-red-200",
  green: "bg-green-50 text-green-700 border-green-200",
  orange: "bg-orange-50 text-orange-700 border-orange-200",
  purple: "bg-purple-50 text-purple-700 border-purple-200",
};

export default function SectionHeader({ title, color = "blue" }: SectionHeaderProps) {
  return (
    <div className={`text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded border mb-2 mt-3 first:mt-0 ${colorMap[color]}`}>
      {title}
    </div>
  );
}
