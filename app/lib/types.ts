export interface FinancialData {
  // Revenue
  productRevenue: number;
  serviceRevenue: number;
  otherRevenue: number;

  // Cost of Revenue
  costOfGoods: number;
  directLabor: number;
  manufacturingOverhead: number;

  // Operating Expenses
  salaries: number;
  marketing: number;
  rdExpenses: number;
  adminExpenses: number;
  depreciation: number;

  // Other
  interestExpense: number;
  taxes: number;
}

export interface FinancialSummary {
  totalRevenue: number;
  costOfRevenue: number;
  grossProfit: number;
  grossMargin: number;
  operatingExpenses: number;
  operatingProfit: number;
  operatingMargin: number;
  ebt: number;
  taxes: number;
  netProfit: number;
  netMargin: number;
}

export interface SankeyNode {
  label: string;
  color: string;
}

export interface SankeyLink {
  source: number;
  target: number;
  value: number;
  color: string;
  label: string;
}

export interface SankeyData {
  nodes: SankeyNode[];
  links: SankeyLink[];
}
