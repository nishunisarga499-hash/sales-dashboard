import numpy as np
import pandas as pd
import random
import os
from datetime import datetime, timedelta

np.random.seed(42)
random.seed(42)

# Output to data/ folder relative to this script
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, '..', 'data')
os.makedirs(DATA_DIR, exist_ok=True)

def save(df, name):
    path = os.path.join(DATA_DIR, name)
    df.to_csv(path, index=False)
    print(f"  Saved {name} ({len(df)} rows) → {path}")

# ── CONFIG ───────────────────────────────────────────────────────────────────
START = datetime(2022, 1, 1)
END   = datetime(2024, 12, 31)
N_ORDERS = 12000

REGIONS   = ['North', 'South', 'East', 'West', 'Central']
SEGMENTS  = ['Consumer', 'Corporate', 'Home Office']
CATEGORIES = {
    'Technology':      ['Laptops', 'Phones', 'Tablets', 'Monitors', 'Accessories'],
    'Furniture':       ['Chairs', 'Desks', 'Bookcases', 'Sofas', 'Filing Cabinets'],
    'Office Supplies': ['Paper', 'Binders', 'Pens', 'Envelopes', 'Labels'],
    'Clothing':        ['Shirts', 'Pants', 'Shoes', 'Jackets', 'Accessories'],
    'Food & Beverage': ['Snacks', 'Beverages', 'Dairy', 'Frozen', 'Organic'],
}
SHIP_MODES = ['Standard Class', 'Second Class', 'First Class', 'Same Day']
CHANNELS   = ['Online', 'Retail', 'Direct', 'Partner', 'Phone']
REP_NAMES  = [
    'Alice Johnson', 'Bob Martinez', 'Carol White', 'David Lee',
    'Emma Davis', 'Frank Wilson', 'Grace Chen', 'Henry Brown',
    'Irene Taylor', 'James Anderson', 'Karen Thompson', 'Liam Jackson',
    'Mia Harris', 'Noah Clark', 'Olivia Lewis', 'Paul Walker',
    'Quinn Robinson', 'Rachel Scott', 'Sam Green', 'Tina Adams',
]
CITIES = {
    'North':   ['Chicago', 'Detroit', 'Minneapolis', 'Cleveland', 'Milwaukee'],
    'South':   ['Houston', 'Atlanta', 'Miami', 'Dallas', 'New Orleans'],
    'East':    ['New York', 'Philadelphia', 'Boston', 'Washington DC', 'Baltimore'],
    'West':    ['Los Angeles', 'San Francisco', 'Seattle', 'Portland', 'Denver'],
    'Central': ['Kansas City', 'Indianapolis', 'Columbus', 'Louisville', 'Memphis'],
}
STATES = {
    'North':   ['IL', 'MI', 'MN', 'OH', 'WI'],
    'South':   ['TX', 'GA', 'FL', 'TX', 'LA'],
    'East':    ['NY', 'PA', 'MA', 'DC', 'MD'],
    'West':    ['CA', 'CA', 'WA', 'OR', 'CO'],
    'Central': ['MO', 'IN', 'OH', 'KY', 'TN'],
}
BASE_PRICES = {
    'Laptops': 1200, 'Phones': 800, 'Tablets': 500, 'Monitors': 400, 'Accessories': 80,
    'Chairs': 350, 'Desks': 600, 'Bookcases': 250, 'Sofas': 900, 'Filing Cabinets': 180,
    'Paper': 30, 'Binders': 15, 'Pens': 8, 'Envelopes': 12, 'Labels': 20,
    'Shirts': 45, 'Pants': 65, 'Shoes': 110, 'Jackets': 150,
    'Snacks': 12, 'Beverages': 8, 'Dairy': 15, 'Frozen': 20, 'Organic': 25,
}

def seasonal(dt):
    m = dt.month
    multipliers = {1:0.7,2:0.75,3:0.85,4:0.9,5:0.95,6:1.0,
                   7:0.95,8:1.0,9:1.05,10:1.1,11:1.35,12:1.45}
    return multipliers[m]

# ── ORDERS ───────────────────────────────────────────────────────────────────
print("\n[1/6] Generating orders...")
dates = [START + timedelta(days=random.randint(0,(END-START).days)) for _ in range(N_ORDERS)]
dates.sort()
records = []
order_id_counter = 10000

for order_date in dates:
    region   = random.choice(REGIONS)
    segment  = random.choices(SEGMENTS, weights=[50,35,15])[0]
    category = random.choices(list(CATEGORIES.keys()), weights=[30,20,25,15,10])[0]
    sub_cat  = random.choice(CATEGORIES[category])
    rep      = random.choice(REP_NAMES)
    channel  = random.choices(CHANNELS, weights=[40,25,15,15,5])[0]
    ship     = random.choices(SHIP_MODES, weights=[60,20,15,5])[0]
    qty      = random.choices([1,2,3,4,5,6], weights=[35,25,20,10,7,3])[0]
    base     = BASE_PRICES.get(sub_cat, 100)
    unit_price = round(base * np.random.normal(1.0, 0.15) * seasonal(order_date), 2)
    discount   = random.choices([0,0.1,0.15,0.2,0.3,0.5], weights=[40,20,15,12,8,5])[0]
    sales      = round(unit_price * qty * (1 - discount), 2)
    margins    = {'Technology':0.18,'Furniture':0.14,'Office Supplies':0.22,'Clothing':0.28,'Food & Beverage':0.12}
    profit     = round(sales * margins[category] * np.random.normal(1.0, 0.2), 2)
    city_idx   = random.randint(0,4)
    ship_days  = {'Standard Class':random.randint(3,7),'Second Class':random.randint(2,5),
                  'First Class':random.randint(1,3),'Same Day':0}
    ship_date  = order_date + timedelta(days=ship_days[ship])
    order_id_counter += 1

    records.append({
        'order_id': f"ORD-{order_id_counter}",
        'order_date': order_date.strftime('%Y-%m-%d'),
        'ship_date': ship_date.strftime('%Y-%m-%d'),
        'ship_mode': ship,
        'customer_id': f"CUST-{random.randint(1000,5000):04d}",
        'segment': segment,
        'region': region,
        'city': CITIES[region][city_idx],
        'state': STATES[region][city_idx],
        'category': category,
        'sub_category': sub_cat,
        'sales_rep': rep,
        'channel': channel,
        'quantity': qty,
        'unit_price': unit_price,
        'discount': discount,
        'sales': sales,
        'profit': profit,
        'profit_margin': round(profit/sales*100 if sales else 0, 2),
        'year': order_date.year,
        'month': order_date.month,
        'quarter': f"Q{(order_date.month-1)//3+1}",
        'day_of_week': order_date.strftime('%A'),
    })

orders_df = pd.DataFrame(records)
save(orders_df, 'orders.csv')

# ── SALES REPS ───────────────────────────────────────────────────────────────
print("[2/6] Generating sales_reps...")
reps = []
for rep in REP_NAMES:
    reps.append({
        'rep_name': rep,
        'region': random.choice(REGIONS),
        'hire_date': (START - timedelta(days=random.randint(180,1800))).strftime('%Y-%m-%d'),
        'annual_quota': random.choice([500000,600000,750000,900000,1000000]),
        'base_salary': random.randint(55000,95000),
        'commission_rate': round(random.uniform(0.04, 0.10), 3),
        'tier': random.choice(['Junior','Mid','Senior','Principal']),
    })
save(pd.DataFrame(reps), 'sales_reps.csv')

# ── PRODUCTS ─────────────────────────────────────────────────────────────────
print("[3/6] Generating products...")
products = []
pid = 1000
for cat, subs in CATEGORIES.items():
    for sub in subs:
        products.append({
            'product_id': f"PRD-{pid}",
            'category': cat,
            'sub_category': sub,
            'base_price': BASE_PRICES.get(sub, 100),
            'cost_price': round(BASE_PRICES.get(sub, 100) * random.uniform(0.55, 0.80), 2),
            'reorder_level': random.randint(10, 50),
            'supplier': f"Supplier-{random.randint(1,10)}",
            'lead_time_days': random.randint(3, 21),
        })
        pid += 1
save(pd.DataFrame(products), 'products.csv')

# ── MONTHLY SUMMARY ───────────────────────────────────────────────────────────
print("[4/6] Generating monthly_summary...")
monthly = orders_df.groupby(['year','month','quarter','region','category']).agg(
    total_sales=('sales','sum'), total_profit=('profit','sum'),
    order_count=('order_id','count'), avg_order_value=('sales','mean'),
    total_units=('quantity','sum'),
).reset_index()
monthly['avg_profit_margin'] = (monthly['total_profit']/monthly['total_sales']*100).round(2)
save(monthly, 'monthly_summary.csv')

# ── CUSTOMERS ─────────────────────────────────────────────────────────────────
print("[5/6] Generating customers...")
customers = orders_df.groupby('customer_id').agg(
    total_orders=('order_id','count'), total_revenue=('sales','sum'),
    total_profit=('profit','sum'), avg_order_value=('sales','mean'),
    first_purchase=('order_date','min'), last_purchase=('order_date','max'),
    preferred_category=('category', lambda x: x.mode()[0]),
    preferred_channel=('channel', lambda x: x.mode()[0]),
).reset_index()
customers['clv_score'] = (customers['total_revenue'] * 0.4 + customers['total_orders'] * 100).round(0)
customers['segment'] = pd.cut(customers['clv_score'], bins=[0,5000,15000,30000,999999],
                               labels=['Bronze','Silver','Gold','Platinum'])
save(customers, 'customers.csv')

# ── PIPELINE ──────────────────────────────────────────────────────────────────
print("[6/6] Generating pipeline...")
stages = ['Prospecting','Qualification','Proposal','Negotiation','Closed Won','Closed Lost']
pipeline = []
for i in range(2000):
    stage = random.choices(stages, weights=[30,25,20,15,6,4])[0]
    pipeline.append({
        'lead_id': f"LEAD-{i+1:04d}",
        'stage': stage,
        'value': round(random.uniform(5000, 250000), 2),
        'rep': random.choice(REP_NAMES),
        'region': random.choice(REGIONS),
        'category': random.choice(list(CATEGORIES.keys())),
        'created_date': (END - timedelta(days=random.randint(0,180))).strftime('%Y-%m-%d'),
        'expected_close': (END + timedelta(days=random.randint(1,120))).strftime('%Y-%m-%d'),
        'probability': {'Prospecting':10,'Qualification':25,'Proposal':50,
                        'Negotiation':75,'Closed Won':100,'Closed Lost':0}[stage],
    })
save(pd.DataFrame(pipeline), 'pipeline.csv')

print("\n✅ All 6 datasets generated successfully in the data/ folder!")
