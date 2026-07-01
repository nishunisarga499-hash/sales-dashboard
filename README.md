# 📊 Sales Performance Analytics Dashboard

A full-stack Business Intelligence project with real datasets, ML forecasting, and an interactive React dashboard.

## Project Structure

```
sales_dashboard_project/
├── data/
│   ├── orders.csv           # 12,000 sales transactions (2022–2024)
│   ├── sales_reps.csv       # 20 sales reps with quotas & tiers
│   ├── products.csv         # 25 products across 5 categories
│   ├── customers.csv        # 3,801 customers with CLV scores
│   ├── pipeline.csv         # 2,000 sales pipeline leads
│   ├── monthly_summary.csv  # 899 monthly aggregations
│   └── dashboard_data.json  # Pre-processed JSON for the dashboard
├── scripts/
│   ├── generate_datasets.py # Dataset generator (synthetic, realistic)
│   └── analyze.py           # Full analysis + ML forecast pipeline
├── dashboard/
│   └── SalesDashboard.jsx   # React dashboard component
└── README.md
```

## Features

- **6 Interactive Tabs**: Overview, Revenue, Products, Team, Pipeline, Customers
- **ML Forecasting**: Linear Regression (scikit-learn) with 95% confidence bands
- **KPI Metrics**: Revenue, Profit, Margin, Orders, Customers, YoY Growth
- **Charts**: Area, Bar, Pie, Radar, ComposedChart, Funnel
- **3 Years of Data**: 12,000 orders across 5 regions, 5 categories, 20 reps

## Setup & Run

### 1. Generate / Regenerate Datasets
```bash
pip install numpy pandas scikit-learn
python scripts/generate_datasets.py
python scripts/analyze.py
```

### 2. Run the React Dashboard

**Option A — Claude.ai Artifacts**
Paste `dashboard/SalesDashboard.jsx` into a Claude Artifact (React).

**Option B — Vite + React App**
```bash
npm create vite@latest salesiq -- --template react
cd salesiq
npm install recharts
# Replace src/App.jsx content with SalesDashboard.jsx
npm run dev
```

## Datasets Overview

| Dataset | Rows | Key Fields |
|---------|------|-----------|
| orders.csv | 12,000 | order_id, date, region, category, sales, profit, rep, channel |
| customers.csv | 3,801 | customer_id, CLV score, segment, total_revenue |
| pipeline.csv | 2,000 | stage, value, probability, rep, region |
| sales_reps.csv | 20 | name, quota, tier, commission_rate |
| products.csv | 25 | category, base_price, cost_price, supplier |
| monthly_summary.csv | 899 | year, month, region, category, total_sales |

## Tech Stack
- **Frontend**: React, Recharts, CSS-in-JS
- **Backend/Analysis**: Python, Pandas, NumPy, scikit-learn
- **Charts**: LineChart, AreaChart, BarChart, PieChart, RadarChart, ComposedChart
