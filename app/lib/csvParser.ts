import Papa from "papaparse";
import { FinancialData } from "./types";

const FIELD_MAP: Record<string, keyof FinancialData> = {
  "product revenue": "productRevenue",
  "product_revenue": "productRevenue",
  "service revenue": "serviceRevenue",
  "service_revenue": "serviceRevenue",
  "other revenue": "otherRevenue",
  "other_revenue": "otherRevenue",
  "cost of goods": "costOfGoods",
  "cost_of_goods": "costOfGoods",
  "cogs": "costOfGoods",
  "direct labor": "directLabor",
  "direct_labor": "directLabor",
  "manufacturing overhead": "manufacturingOverhead",
  "manufacturing_overhead": "manufacturingOverhead",
  "overhead": "manufacturingOverhead",
  "salaries": "salaries",
  "marketing": "marketing",
  "r&d": "rdExpenses",
  "rd": "rdExpenses",
  "research and development": "rdExpenses",
  "research_development": "rdExpenses",
  "admin": "adminExpenses",
  "admin expenses": "adminExpenses",
  "admin_expenses": "adminExpenses",
  "depreciation": "depreciation",
  "interest": "interestExpense",
  "interest expense": "interestExpense",
  "interest_expense": "interestExpense",
  "taxes": "taxes",
  "tax": "taxes",
};

export function parseCSV(file: File): Promise<Partial<FinancialData>> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data: Partial<FinancialData> = {};
        const rows = results.data as Record<string, string>[];

        // Try key-value format: columns "field" and "value"
        const firstRow = rows[0];
        if (firstRow && ("field" in firstRow || "Field" in firstRow || "category" in firstRow || "Category" in firstRow)) {
          const fieldKey = Object.keys(firstRow).find(k =>
            ["field", "Field", "category", "Category", "name", "Name"].includes(k)
          ) || "field";
          const valueKey = Object.keys(firstRow).find(k =>
            ["value", "Value", "amount", "Amount"].includes(k)
          ) || "value";

          rows.forEach(row => {
            const fieldName = (row[fieldKey] || "").toLowerCase().trim();
            const mapped = FIELD_MAP[fieldName];
            if (mapped) {
              const val = parseFloat((row[valueKey] || "0").replace(/[$,]/g, ""));
              if (!isNaN(val)) data[mapped] = val;
            }
          });
        } else {
          // Try column-per-field format
          rows.forEach(row => {
            Object.entries(row).forEach(([key, val]) => {
              const normalized = key.toLowerCase().trim();
              const mapped = FIELD_MAP[normalized];
              if (mapped) {
                const num = parseFloat(String(val).replace(/[$,]/g, ""));
                if (!isNaN(num)) data[mapped] = num;
              }
            });
          });
        }

        resolve(data);
      },
      error: (err) => reject(err),
    });
  });
}
