import { FinancialData } from "./types";

export const DEMO_DATA: FinancialData = {
  productRevenue: 3200000,
  serviceRevenue: 1500000,
  otherRevenue: 300000,

  costOfGoods: 1200000,
  directLabor: 480000,
  manufacturingOverhead: 220000,

  salaries: 950000,
  marketing: 380000,
  rdExpenses: 420000,
  adminExpenses: 180000,
  depreciation: 95000,

  interestExpense: 85000,
  taxes: 195000,
};

export const DEFAULT_DATA: FinancialData = {
  productRevenue: 0,
  serviceRevenue: 0,
  otherRevenue: 0,
  costOfGoods: 0,
  directLabor: 0,
  manufacturingOverhead: 0,
  salaries: 0,
  marketing: 0,
  rdExpenses: 0,
  adminExpenses: 0,
  depreciation: 0,
  interestExpense: 0,
  taxes: 0,
};
