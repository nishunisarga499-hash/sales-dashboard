import pandas as pd
import numpy as np
import json
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR   = os.path.join(SCRIPT_DIR, '..', 'data')

def load(name):
    return pd.read_csv(os.path.join(DATA_DIR, name))

print("Loading datasets...")
orders   = load('orders.csv')
reps     = load('sales_reps.csv')
customers = load('customers.csv')
pipeline = load('pipeline.csv')

# ── KPIs ─────────────────────────────────────────────────────────────────────
total_revenue = orders['sales'].sum()
total_profit  = orders['profit'].sum()
r2022 = orders[orders['year']==2022]['sales'].sum()
r2023 = orders[orders['year']==2023]['sales'].sum()
r2024 = orders[orders['year']==2024]['sales'].sum()
yoy   = (r2024 - r2023) / r2023 * 100

print(f"\n=== KPI SUMMARY ===")
print(f"Total Revenue : ${total_revenue:,.0f}")
print(f"Total Profit  : ${total_profit:,.0f}")
print(f"Profit Margin : {total_profit/total_revenue*100:.1f}%")
print(f"Total Orders  : {len(orders):,}")
print(f"Avg Order Val : ${orders['sales'].mean():.0f}")
print(f"YoY Growth    : +{yoy:.1f}% (2023→2024)")

# ── MONTHLY TREND ─────────────────────────────────────────────────────────────
monthly_rev = orders.groupby(['year','month'])['sales'].sum().reset_index()
monthly_rev['date'] = monthly_rev.apply(lambda r: f"{int(r.year)}-{int(r.month):02d}", axis=1)

# ── FORECAST ─────────────────────────────────────────────────────────────────
from sklearn.linear_model import LinearRegression
mr = monthly_rev.copy().reset_index(drop=True)
mr['t'] = np.arange(len(mr))
model = LinearRegression().fit(mr[['t']], mr['sales'])
std   = (mr['sales'] - model.predict(mr[['t']])).std()
future_months = []
last = pd.to_datetime(mr['date'].iloc[-1])
for i in range(6):
    nd  = last + pd.DateOffset(months=i+1)
    fv  = model.predict([[len(mr)+i]])[0]
    future_months.append({'date': nd.strftime('%Y-%m'),
                          'forecast': round(fv,0),
                          'lower': round(fv - 1.96*std, 0),
                          'upper': round(fv + 1.96*std, 0)})

# ── AGGREGATIONS ──────────────────────────────────────────────────────────────
def safe(df):
    return json.loads(df.to_json(orient='records'))

regional = orders.groupby('region').agg(revenue=('sales','sum'), profit=('profit','sum'),
           orders=('order_id','count'), units=('quantity','sum')).reset_index()
regional['margin'] = (regional['profit']/regional['revenue']*100).round(1)

cat_perf = orders.groupby('category').agg(revenue=('sales','sum'), profit=('profit','sum'),
           orders=('order_id','count')).reset_index().sort_values('revenue', ascending=False)
cat_perf['margin']      = (cat_perf['profit']/cat_perf['revenue']*100).round(1)
cat_perf['revenue_pct'] = (cat_perf['revenue']/cat_perf['revenue'].sum()*100).round(1)

subcat = orders.groupby(['category','sub_category']).agg(revenue=('sales','sum'),
         profit=('profit','sum')).reset_index().sort_values('revenue', ascending=False).head(15)
subcat['margin'] = (subcat['profit']/subcat['revenue']*100).round(1)

channels = orders.groupby('channel').agg(revenue=('sales','sum'), orders=('order_id','count')).reset_index()
channels['share'] = (channels['revenue']/channels['revenue'].sum()*100).round(1)

rep_perf = orders.groupby('sales_rep').agg(revenue=('sales','sum'), profit=('profit','sum'),
           orders=('order_id','count')).reset_index().sort_values('revenue', ascending=False).head(10)
rep_perf['margin'] = (rep_perf['profit']/rep_perf['revenue']*100).round(1)
rep_perf = rep_perf.merge(reps[['rep_name','annual_quota','tier']],
                           left_on='sales_rep', right_on='rep_name', how='left')
rep_perf['quota_attainment'] = (rep_perf['revenue']/rep_perf['annual_quota']*100*1.5).round(1)

stage_order = ['Prospecting','Qualification','Proposal','Negotiation','Closed Won','Closed Lost']
funnel = pipeline.groupby('stage').agg(count=('lead_id','count'), value=('value','sum')).reset_index()
funnel['stage'] = pd.Categorical(funnel['stage'], categories=stage_order, ordered=True)
funnel = funnel.sort_values('stage')

segments = orders.groupby('segment').agg(revenue=('sales','sum'), orders=('order_id','count'),
           avg_order=('sales','mean'), profit=('profit','sum')).reset_index()
segments['margin'] = (segments['profit']/segments['revenue']*100).round(1)

quarterly = orders.groupby(['year','quarter'])['sales'].sum().reset_index()
quarterly = quarterly.pivot(index='quarter', columns='year', values='sales').reset_index()
quarterly.columns = [str(c) for c in quarterly.columns]

day_order = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
weekly = orders.groupby('day_of_week')['sales'].agg(['sum','count','mean']).reset_index()
weekly.columns = ['day','total','count','avg']
weekly['day'] = pd.Categorical(weekly['day'], categories=day_order, ordered=True)
weekly = weekly.sort_values('day')
weekly['day'] = weekly['day'].astype(str).str[:3]

# ── EXPORT JSON ───────────────────────────────────────────────────────────────
output = {
    'kpis': {
        'total_revenue': round(total_revenue,0), 'total_profit': round(total_profit,0),
        'profit_margin': round(total_profit/total_revenue*100,1), 'total_orders': len(orders),
        'avg_order_value': round(orders['sales'].mean(),0), 'yoy_growth': round(yoy,1),
        'total_customers': len(customers),
        'revenue_2022': round(r2022,0), 'revenue_2023': round(r2023,0), 'revenue_2024': round(r2024,0),
    },
    'monthly_revenue': safe(monthly_rev[['date','sales']].rename(columns={'sales':'revenue'})),
    'forecast': future_months,
    'regional': safe(regional),
    'categories': safe(cat_perf),
    'sub_categories': safe(subcat),
    'channels': safe(channels),
    'top_reps': safe(rep_perf[['sales_rep','revenue','profit','orders','margin','quota_attainment','tier']]),
    'funnel': safe(funnel),
    'segments': safe(segments),
    'quarterly': safe(quarterly),
    'weekly_pattern': safe(weekly),
}

out_path = os.path.join(DATA_DIR, 'dashboard_data.json')
with open(out_path, 'w') as f:
    json.dump(output, f, indent=2)

print(f"\n✅ Analysis complete → {out_path}")
print(f"   JSON size: {os.path.getsize(out_path)//1024} KB")
