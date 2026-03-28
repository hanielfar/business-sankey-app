import { FinancialData, FinancialSummary, SankeyData } from "./types";

export function calculateFinancials(data: FinancialData): FinancialSummary {
  const totalRevenue = data.productRevenue + data.serviceRevenue + data.otherRevenue;
  const costOfRevenue = data.costOfGoods + data.directLabor + data.manufacturingOverhead;
  const grossProfit = totalRevenue - costOfRevenue;
  const grossMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;

  const operatingExpenses =
    data.salaries + data.marketing + data.rdExpenses + data.adminExpenses + data.depreciation;
  const operatingProfit = grossProfit - operatingExpenses;
  const operatingMargin = totalRevenue > 0 ? (operatingProfit / totalRevenue) * 100 : 0;

  const ebt = operatingProfit - data.interestExpense;
  const taxes = data.taxes;
  const netProfit = ebt - taxes;
  const netMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  return {
    totalRevenue,
    costOfRevenue,
    grossProfit,
    grossMargin,
    operatingExpenses,
    operatingProfit,
    operatingMargin,
    ebt,
    taxes,
    netProfit,
    netMargin,
  };
}

export function buildSankeyData(data: FinancialData, summary: FinancialSummary): SankeyData {
  const GREEN = "rgba(34, 197, 94, 0.85)";
  const LIGHT_GREEN = "rgba(134, 239, 172, 0.85)";
  const RED = "rgba(239, 68, 68, 0.85)";
  const LIGHT_RED = "rgba(252, 165, 165, 0.85)";
  const BLUE = "rgba(59, 130, 246, 0.85)";
  const PURPLE = "rgba(168, 85, 247, 0.85)";
  const ORANGE = "rgba(249, 115, 22, 0.85)";
  const TEAL = "rgba(20, 184, 166, 0.85)";

  // Node indices
  const NODE = {
    PRODUCT_REVENUE: 0,
    SERVICE_REVENUE: 1,
    OTHER_REVENUE: 2,
    TOTAL_REVENUE: 3,
    COST_OF_REVENUE: 4,
    GROSS_PROFIT: 5,
    COGS: 6,
    DIRECT_LABOR: 7,
    MFG_OVERHEAD: 8,
    OPERATING_EXPENSES: 9,
    OPERATING_PROFIT: 10,
    SALARIES: 11,
    MARKETING: 12,
    RD: 13,
    ADMIN: 14,
    DEPRECIATION: 15,
    INTEREST: 16,
    EBT: 17,
    TAXES: 18,
    NET_PROFIT: 19,
  };

  const nodes = [
    { label: `Product Revenue\n$${fmt(data.productRevenue)}`, color: BLUE },
    { label: `Service Revenue\n$${fmt(data.serviceRevenue)}`, color: BLUE },
    { label: `Other Revenue\n$${fmt(data.otherRevenue)}`, color: BLUE },
    { label: `Total Revenue\n$${fmt(summary.totalRevenue)}`, color: TEAL },
    { label: `Cost of Revenue\n$${fmt(summary.costOfRevenue)}`, color: RED },
    { label: `Gross Profit\n$${fmt(summary.grossProfit)}\n(${summary.grossMargin.toFixed(1)}%)`, color: summary.grossProfit >= 0 ? GREEN : RED },
    { label: `COGS\n$${fmt(data.costOfGoods)}`, color: LIGHT_RED },
    { label: `Direct Labor\n$${fmt(data.directLabor)}`, color: LIGHT_RED },
    { label: `Mfg Overhead\n$${fmt(data.manufacturingOverhead)}`, color: LIGHT_RED },
    { label: `Operating Expenses\n$${fmt(summary.operatingExpenses)}`, color: ORANGE },
    { label: `Operating Profit\n$${fmt(summary.operatingProfit)}\n(${summary.operatingMargin.toFixed(1)}%)`, color: summary.operatingProfit >= 0 ? GREEN : RED },
    { label: `Salaries\n$${fmt(data.salaries)}`, color: LIGHT_RED },
    { label: `Marketing\n$${fmt(data.marketing)}`, color: LIGHT_RED },
    { label: `R&D\n$${fmt(data.rdExpenses)}`, color: LIGHT_RED },
    { label: `Admin\n$${fmt(data.adminExpenses)}`, color: LIGHT_RED },
    { label: `Depreciation\n$${fmt(data.depreciation)}`, color: LIGHT_RED },
    { label: `Interest\n$${fmt(data.interestExpense)}`, color: LIGHT_RED },
    { label: `EBT\n$${fmt(summary.ebt)}`, color: summary.ebt >= 0 ? LIGHT_GREEN : LIGHT_RED },
    { label: `Taxes\n$${fmt(data.taxes)}`, color: LIGHT_RED },
    { label: `Net Profit\n$${fmt(summary.netProfit)}\n(${summary.netMargin.toFixed(1)}%)`, color: summary.netProfit >= 0 ? GREEN : RED },
  ];

  const links: SankeyData["links"] = [];

  const addLink = (source: number, target: number, value: number, isProfit: boolean, label?: string) => {
    const v = Math.max(0.01, Math.abs(value));
    links.push({
      source,
      target,
      value: v,
      color: isProfit ? "rgba(134,239,172,0.4)" : "rgba(252,165,165,0.4)",
      label: label || `$${fmt(value)}`,
    });
  };

  // Revenue streams → Total Revenue
  if (data.productRevenue > 0) addLink(NODE.PRODUCT_REVENUE, NODE.TOTAL_REVENUE, data.productRevenue, true);
  if (data.serviceRevenue > 0) addLink(NODE.SERVICE_REVENUE, NODE.TOTAL_REVENUE, data.serviceRevenue, true);
  if (data.otherRevenue > 0) addLink(NODE.OTHER_REVENUE, NODE.TOTAL_REVENUE, data.otherRevenue, true);

  // Total Revenue → Cost of Revenue + Gross Profit
  if (summary.costOfRevenue > 0) addLink(NODE.TOTAL_REVENUE, NODE.COST_OF_REVENUE, summary.costOfRevenue, false);
  if (summary.grossProfit > 0) addLink(NODE.TOTAL_REVENUE, NODE.GROSS_PROFIT, summary.grossProfit, true);

  // Cost of Revenue breakdown
  if (data.costOfGoods > 0) addLink(NODE.COST_OF_REVENUE, NODE.COGS, data.costOfGoods, false);
  if (data.directLabor > 0) addLink(NODE.COST_OF_REVENUE, NODE.DIRECT_LABOR, data.directLabor, false);
  if (data.manufacturingOverhead > 0) addLink(NODE.COST_OF_REVENUE, NODE.MFG_OVERHEAD, data.manufacturingOverhead, false);

  // Gross Profit → Operating Expenses + Operating Profit
  if (summary.operatingExpenses > 0 && summary.grossProfit > 0)
    addLink(NODE.GROSS_PROFIT, NODE.OPERATING_EXPENSES, Math.min(summary.operatingExpenses, summary.grossProfit), false);
  if (summary.operatingProfit > 0) addLink(NODE.GROSS_PROFIT, NODE.OPERATING_PROFIT, summary.operatingProfit, true);

  // Operating Expenses breakdown
  if (data.salaries > 0) addLink(NODE.OPERATING_EXPENSES, NODE.SALARIES, data.salaries, false);
  if (data.marketing > 0) addLink(NODE.OPERATING_EXPENSES, NODE.MARKETING, data.marketing, false);
  if (data.rdExpenses > 0) addLink(NODE.OPERATING_EXPENSES, NODE.RD, data.rdExpenses, false);
  if (data.adminExpenses > 0) addLink(NODE.OPERATING_EXPENSES, NODE.ADMIN, data.adminExpenses, false);
  if (data.depreciation > 0) addLink(NODE.OPERATING_EXPENSES, NODE.DEPRECIATION, data.depreciation, false);

  // Operating Profit → Interest + EBT
  if (data.interestExpense > 0 && summary.operatingProfit > 0)
    addLink(NODE.OPERATING_PROFIT, NODE.INTEREST, Math.min(data.interestExpense, summary.operatingProfit), false);
  if (summary.ebt > 0) addLink(NODE.OPERATING_PROFIT, NODE.EBT, summary.ebt, true);

  // EBT → Taxes + Net Profit
  if (data.taxes > 0 && summary.ebt > 0)
    addLink(NODE.EBT, NODE.TAXES, Math.min(data.taxes, summary.ebt), false);
  if (summary.netProfit > 0) addLink(NODE.EBT, NODE.NET_PROFIT, summary.netProfit, true);

  return { nodes, links };
}

function fmt(n: number): string {
  if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(2) + "M";
  if (Math.abs(n) >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toFixed(0);
}
