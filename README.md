# Business Financial Sankey App

An interactive P&L flow visualization using Sankey diagrams — built for founders, CFOs, and investors.

## Features

- **Sankey diagram** powered by Plotly.js — visualizes revenue flowing through costs to profit
- **Green = Profit**, **Red = Costs**, **Blue = Revenue streams**
- **Live calculations**: Gross Profit, Operating Profit, EBT, Net Profit + margins
- **Manual input**, CSV upload, demo data, and reset
- **Export** to PNG or standalone HTML

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Chart | Plotly.js (plotly.js-dist-min) |
| CSV parsing | PapaParse |

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Project Structure

```
app/
├── page.tsx                    # Main page (layout orchestration)
├── layout.tsx                  # Root layout
├── globals.css                 # Global styles
├── components/
│   ├── DataInputPanel.tsx      # Left panel: manual inputs + CSV upload
│   ├── SankeyChart.tsx         # Plotly Sankey chart (client-only)
│   ├── SummaryPanel.tsx        # Top metric cards
│   ├── ExportButtons.tsx       # PNG + HTML export
│   ├── InputField.tsx          # Reusable number input
│   ├── MetricCard.tsx          # KPI card with margin %
│   └── SectionHeader.tsx       # Color-coded section label
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── financialCalculations.ts # P&L logic + Sankey data builder
│   ├── demoData.ts             # Demo + default datasets
│   └── csvParser.ts            # PapaParse CSV to FinancialData
└── types/
    └── plotly.d.ts             # Type declaration for plotly.js-dist-min
public/
└── sample-data.csv             # Sample dataset for CSV upload
```

## CSV Format

Upload a CSV with `Field` and `Value` columns:

```csv
Field,Value
Product Revenue,3200000
Service Revenue,1500000
Other Revenue,300000
Cost of Goods,1200000
Direct Labor,480000
Manufacturing Overhead,220000
Salaries,950000
Marketing,380000
R&D,420000
Admin Expenses,180000
Depreciation,95000
Interest Expense,85000
Taxes,195000
```

The parser also accepts column-per-field formats and is case-insensitive.

## Financial Logic

```
Total Revenue = Product + Service + Other Revenue
Cost of Revenue = COGS + Direct Labor + Mfg Overhead
Gross Profit = Total Revenue - Cost of Revenue
Gross Margin % = Gross Profit / Total Revenue

Operating Expenses = Salaries + Marketing + R&D + Admin + Depreciation
Operating Profit = Gross Profit - Operating Expenses
Operating Margin % = Operating Profit / Total Revenue

EBT = Operating Profit - Interest Expense
Net Profit = EBT - Taxes
Net Margin % = Net Profit / Total Revenue
```

## Build for Production

```bash
npm run build
npm start
```
