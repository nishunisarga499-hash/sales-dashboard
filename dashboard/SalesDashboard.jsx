import { useState, useMemo } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, ComposedChart,
  PieChart, Pie, Cell, FunnelChart, Funnel, LabelList,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ReferenceLine, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";

// ── EMBEDDED DATA ────────────────────────────────────────────────────────────
const DATA = {
  kpis: { total_revenue:7397118, total_profit:1266169, profit_margin:17.1, total_orders:12000, avg_order_value:616, yoy_growth:11.0, total_customers:3801, revenue_2022:2522116, revenue_2023:2310435, revenue_2024:2564567 },
  monthly_revenue: [
    {date:"2022-01",revenue:142677},{date:"2022-02",revenue:126379},{date:"2022-03",revenue:160070},{date:"2022-04",revenue:152998},{date:"2022-05",revenue:155785},{date:"2022-06",revenue:235074},{date:"2022-07",revenue:211165},{date:"2022-08",revenue:253800},{date:"2022-09",revenue:216397},{date:"2022-10",revenue:259206},{date:"2022-11",revenue:314840},{date:"2022-12",revenue:293726},
    {date:"2023-01",revenue:137676},{date:"2023-02",revenue:162168},{date:"2023-03",revenue:168322},{date:"2023-04",revenue:176715},{date:"2023-05",revenue:180797},{date:"2023-06",revenue:160662},{date:"2023-07",revenue:176012},{date:"2023-08",revenue:236744},{date:"2023-09",revenue:179578},{date:"2023-10",revenue:225522},{date:"2023-11",revenue:236706},{date:"2023-12",revenue:269532},
    {date:"2024-01",revenue:126980},{date:"2024-02",revenue:172760},{date:"2024-03",revenue:188248},{date:"2024-04",revenue:179987},{date:"2024-05",revenue:212957},{date:"2024-06",revenue:251330},{date:"2024-07",revenue:208595},{date:"2024-08",revenue:191432},{date:"2024-09",revenue:217223},{date:"2024-10",revenue:247308},{date:"2024-11",revenue:268346},{date:"2024-12",revenue:299402},
  ],
  forecast: [
    {date:"2025-01",forecast:233156,lower:141174,upper:325139},
    {date:"2025-02",forecast:234653,lower:142670,upper:326635},
    {date:"2025-03",forecast:236149,lower:144167,upper:328131},
    {date:"2025-04",forecast:237645,lower:145663,upper:329627},
    {date:"2025-05",forecast:239141,lower:147159,upper:331124},
    {date:"2025-06",forecast:240638,lower:148656,upper:332620},
  ],
  regional: [
    {region:"Central",revenue:1511941,profit:263625,orders:2450,margin:17.4},
    {region:"East",revenue:1541170,profit:259422,orders:2364,margin:16.8},
    {region:"North",revenue:1482320,profit:252418,orders:2376,margin:17.0},
    {region:"South",revenue:1363416,profit:233571,orders:2388,margin:17.1},
    {region:"West",revenue:1498271,profit:257133,orders:2422,margin:17.2},
  ],
  categories: [
    {category:"Technology",revenue:4529189,profit:818134,orders:3637,margin:18.1,revenue_pct:61.2},
    {category:"Furniture",revenue:2421053,profit:336101,orders:2490,margin:13.9,revenue_pct:32.7},
    {category:"Clothing",revenue:301427,profit:83827,orders:1786,margin:27.8,revenue_pct:4.1},
    {category:"Office Supplies",revenue:105620,profit:23312,orders:2911,margin:22.1,revenue_pct:1.4},
    {category:"Food & Beverage",revenue:39830,profit:4796,orders:1176,margin:12.0,revenue_pct:0.5},
  ],
  sub_categories: [
    {category:"Technology",sub_category:"Laptops",revenue:1869804,profit:337295,margin:18.0},
    {category:"Technology",sub_category:"Phones",revenue:1263401,profit:227739,margin:18.0},
    {category:"Furniture",sub_category:"Sofas",revenue:965477,profit:132111,margin:13.7},
    {category:"Technology",sub_category:"Tablets",revenue:761151,profit:136529,margin:17.9},
    {category:"Furniture",sub_category:"Desks",revenue:646963,profit:90289,margin:14.0},
    {category:"Technology",sub_category:"Monitors",revenue:581236,profit:106958,margin:18.4},
    {category:"Furniture",sub_category:"Chairs",revenue:355709,profit:49824,margin:14.0},
    {category:"Furniture",sub_category:"Bookcases",revenue:262364,profit:36815,margin:14.0},
    {category:"Furniture",sub_category:"Filing Cabinets",revenue:190541,profit:27062,margin:14.2},
    {category:"Clothing",sub_category:"Jackets",revenue:109037,profit:30151,margin:27.7},
  ],
  channels: [
    {channel:"Online",revenue:2975812,orders:4885,share:40.2},
    {channel:"Retail",revenue:1829329,orders:3003,share:24.7},
    {channel:"Partner",revenue:1184865,orders:1830,share:16.0},
    {channel:"Direct",revenue:1024383,orders:1657,share:13.8},
    {channel:"Phone",revenue:382730,orders:625,share:5.2},
  ],
  top_reps: [
    {sales_rep:"Henry Brown",revenue:418797,profit:72321,orders:641,margin:17.3,quota_attainment:69.8,tier:"Senior"},
    {sales_rep:"James Anderson",revenue:396082,profit:69448,orders:607,margin:17.5,quota_attainment:66.0,tier:"Junior"},
    {sales_rep:"Carol White",revenue:391974,profit:68452,orders:624,margin:17.5,quota_attainment:78.4,tier:"Senior"},
    {sales_rep:"Emma Davis",revenue:389657,profit:67109,orders:634,margin:17.2,quota_attainment:64.9,tier:"Mid"},
    {sales_rep:"Paul Walker",revenue:387430,profit:65267,orders:602,margin:16.8,quota_attainment:58.1,tier:"Principal"},
    {sales_rep:"Noah Clark",revenue:383761,profit:65326,orders:583,margin:17.0,quota_attainment:64.0,tier:"Principal"},
    {sales_rep:"David Lee",revenue:383369,profit:66146,orders:634,margin:17.3,quota_attainment:57.5,tier:"Senior"},
    {sales_rep:"Grace Chen",revenue:379684,profit:65539,orders:595,margin:17.3,quota_attainment:63.3,tier:"Mid"},
    {sales_rep:"Liam Jackson",revenue:378797,profit:64669,orders:586,margin:17.1,quota_attainment:56.8,tier:"Mid"},
    {sales_rep:"Tina Adams",revenue:378606,profit:63756,orders:582,margin:16.8,quota_attainment:56.8,tier:"Principal"},
  ],
  funnel: [
    {stage:"Prospecting",count:610,value:77143335},
    {stage:"Qualification",count:512,value:63524643},
    {stage:"Proposal",count:387,value:47262981},
    {stage:"Negotiation",count:298,value:37305619},
    {stage:"Closed Won",count:117,value:16030658},
    {stage:"Closed Lost",count:76,value:10059178},
  ],
  segments: [
    {segment:"Consumer",revenue:3707184,orders:6080,avg_order:609.7,profit:635825,margin:17.2},
    {segment:"Corporate",revenue:2650268,orders:4192,avg_order:632.2,profit:452472,margin:17.1},
    {segment:"Home Office",revenue:1039666,orders:1728,avg_order:601.7,profit:177872,margin:17.1},
  ],
  quarterly: [
    {quarter:"Q1","2022":429126,"2023":468166,"2024":487988},
    {quarter:"Q2","2022":543856,"2023":518174,"2024":644274},
    {quarter:"Q3","2022":681362,"2023":592334,"2024":617249},
    {quarter:"Q4","2022":867772,"2023":731760,"2024":815056},
  ],
  weekly_pattern: [
    {day:"Mon",total:1175419,count:1834,avg:640.9},
    {day:"Tue",total:1011642,count:1706,avg:593.0},
    {day:"Wed",total:1055816,count:1686,avg:626.2},
    {day:"Thu",total:997863,count:1698,avg:587.7},
    {day:"Fri",total:1134233,count:1720,avg:659.4},
    {day:"Sat",total:1020415,count:1721,avg:592.9},
    {day:"Sun",total:1001731,count:1635,avg:612.7},
  ],
};

// ── PALETTE ──────────────────────────────────────────────────────────────────
const C = {
  ink:     "#0B0F1A",
  surface: "#111827",
  card:    "#1A2236",
  border:  "#232F47",
  accent:  "#3B82F6",   // electric blue
  emerald: "#10B981",
  amber:   "#F59E0B",
  rose:    "#F43F5E",
  violet:  "#8B5CF6",
  cyan:    "#06B6D4",
  slate:   "#64748B",
  text:    "#E2E8F0",
  muted:   "#94A3B8",
};
const CAT_COLORS = [C.accent, C.emerald, C.amber, C.violet, C.cyan];
const REGION_COLORS = [C.accent, C.emerald, C.amber, C.violet, C.rose];

// ── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = {
  currency: (v) => v >= 1e6 ? `$${(v/1e6).toFixed(2)}M` : v >= 1e3 ? `$${(v/1e3).toFixed(0)}K` : `$${v}`,
  pct: (v) => `${v?.toFixed(1)}%`,
  num: (v) => v?.toLocaleString(),
  short: (v) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : v >= 1e3 ? `${(v/1e3).toFixed(0)}K` : v,
};

const CustomTooltip = ({ active, payload, label, prefix = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: C.text }}>
      <div style={{ marginBottom: 6, color: C.muted, fontWeight: 600 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: "flex", gap: 8, justifyContent: "space-between" }}>
          <span>{p.name}</span>
          <span style={{ fontWeight: 700 }}>{prefix}{typeof p.value === "number" ? (p.value > 999 ? fmt.currency(p.value) : p.value.toFixed(1)) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

// ── NAV TABS ─────────────────────────────────────────────────────────────────
const TABS = ["Overview","Revenue","Products","Team","Pipeline","Customers"];

// ── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function SalesDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [yearFilter, setYearFilter] = useState("All");

  // merge historical + forecast for the trend chart
  const trendData = useMemo(() => {
    const hist = DATA.monthly_revenue.map(d => ({ ...d, type: "actual" }));
    const fore = DATA.forecast.map(d => ({ ...d, revenue: null, type: "forecast" }));
    return [...hist, ...fore];
  }, []);

  return (
    <div style={{ background: C.ink, minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", color: C.text }}>
      {/* ── TOPBAR ── */}
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, background: `linear-gradient(135deg, ${C.accent}, ${C.violet})`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📊</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.02em" }}>SalesIQ</div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: -2 }}>Business Intelligence · 2022–2024</div>
          </div>
        </div>
        <nav style={{ display: "flex", gap: 4 }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all .15s",
                background: activeTab === tab ? C.accent : "transparent",
                color: activeTab === tab ? "#fff" : C.muted,
              }}>
              {tab}
            </button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8 }}>
          {["All","2022","2023","2024"].map(y => (
            <button key={y} onClick={() => setYearFilter(y)}
              style={{ padding: "5px 12px", borderRadius: 6, border: `1px solid ${yearFilter===y ? C.accent : C.border}`, cursor: "pointer", fontSize: 12, fontWeight: 600,
                background: yearFilter===y ? `${C.accent}22` : "transparent",
                color: yearFilter===y ? C.accent : C.muted,
              }}>
              {y}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: 1600, margin: "0 auto" }}>

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: OVERVIEW
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Overview" && (
          <div>
            {/* KPI STRIP */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, marginBottom: 24 }}>
              {[
                { label: "Total Revenue", value: fmt.currency(DATA.kpis.total_revenue), sub: `+${DATA.kpis.yoy_growth}% YoY`, color: C.accent, icon: "💰" },
                { label: "Net Profit", value: fmt.currency(DATA.kpis.total_profit), sub: `${DATA.kpis.profit_margin}% margin`, color: C.emerald, icon: "📈" },
                { label: "Total Orders", value: fmt.num(DATA.kpis.total_orders), sub: "Across 3 years", color: C.amber, icon: "🛒" },
                { label: "Avg Order Value", value: fmt.currency(DATA.kpis.avg_order_value), sub: "Per transaction", color: C.violet, icon: "🎯" },
                { label: "Customers", value: fmt.num(DATA.kpis.total_customers), sub: "Unique buyers", color: C.cyan, icon: "👥" },
                { label: "YoY Growth", value: `+${DATA.kpis.yoy_growth}%`, sub: "2023 → 2024", color: C.rose, icon: "🚀" },
              ].map((k,i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 18px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${k.color}88, transparent)` }} />
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{k.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: k.color, letterSpacing: "-0.03em" }}>{k.value}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{k.label}</div>
                  <div style={{ fontSize: 10, color: C.slate, marginTop: 1 }}>{k.sub}</div>
                </div>
              ))}
            </div>

            {/* REVENUE TREND + FORECAST */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>Revenue Trend & 6-Month Forecast</div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Monthly revenue with ML linear regression forecast · 95% confidence band</div>
                  </div>
                  <div style={{ display: "flex", gap: 16, fontSize: 11, alignItems: "center" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 12, height: 2, background: C.accent, display: "inline-block" }} /> Actual</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 12, height: 2, background: C.amber, display: "inline-block", borderTop: "2px dashed" }} /> Forecast</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={240}>
                  <ComposedChart data={trendData} margin={{ left: 0, right: 10 }}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.accent} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={C.accent} stopOpacity={0.02}/>
                      </linearGradient>
                      <linearGradient id="ciGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.amber} stopOpacity={0.15}/>
                        <stop offset="95%" stopColor={C.amber} stopOpacity={0.02}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false}
                      tickFormatter={v => v ? v.slice(0,7) : ""} interval={5} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area dataKey="revenue" name="Revenue" stroke={C.accent} strokeWidth={2} fill="url(#revGrad)" dot={false} connectNulls={false} />
                    <Area dataKey="upper" name="Upper CI" stroke="transparent" fill="url(#ciGrad)" dot={false} connectNulls={false} legendType="none" />
                    <Line dataKey="lower" name="Lower CI" stroke={C.amber} strokeWidth={0} dot={false} connectNulls={false} legendType="none" />
                    <Line dataKey="forecast" name="Forecast" stroke={C.amber} strokeWidth={2} strokeDasharray="6 3" dot={false} connectNulls={false} />
                    <ReferenceLine x="2025-01" stroke={C.border} strokeDasharray="4 4" label={{ value: "Forecast →", fill: C.amber, fontSize: 10, position: "insideTopLeft" }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* YoY QUARTERLY BARS */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>YoY Quarterly Revenue</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>2022 vs 2023 vs 2024</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={DATA.quarterly} barCategoryGap="30%">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="quarter" tick={{ fill: C.muted, fontSize: 11 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="2022" name="2022" fill={`${C.slate}88`} radius={[3,3,0,0]} />
                    <Bar dataKey="2023" name="2023" fill={`${C.accent}99`} radius={[3,3,0,0]} />
                    <Bar dataKey="2024" name="2024" fill={C.emerald} radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* REGIONAL + CATEGORY */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* REGIONAL */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Regional Revenue</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>Revenue & profit by region</div>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={DATA.regional} layout="vertical" barCategoryGap="30%">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" horizontal={false} />
                    <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <YAxis dataKey="region" type="category" tick={{ fill: C.text, fontSize: 11 }} tickLine={false} axisLine={false} width={55} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[0,4,4,0]}>
                      {DATA.regional.map((_, i) => <Cell key={i} fill={REGION_COLORS[i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* CATEGORY PIE */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Category Mix</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>Revenue share by category</div>
                <ResponsiveContainer width="100%" height={165}>
                  <PieChart>
                    <Pie data={DATA.categories} dataKey="revenue_pct" nameKey="category" cx="50%" cy="50%" innerRadius={42} outerRadius={68} paddingAngle={3}>
                      {DATA.categories.map((_,i) => <Cell key={i} fill={CAT_COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", marginTop: 4 }}>
                  {DATA.categories.map((c,i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLORS[i] }} />
                      <span style={{ color: C.muted }}>{c.category}</span>
                      <span style={{ color: C.text, fontWeight: 600 }}>{c.revenue_pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CHANNEL MIX */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Sales Channels</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>Revenue share & order volume</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {DATA.channels.map((ch, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{ch.channel}</span>
                        <span style={{ fontSize: 12, color: CAT_COLORS[i], fontWeight: 700 }}>{ch.share}%</span>
                      </div>
                      <div style={{ height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${ch.share}%`, height: "100%", background: CAT_COLORS[i], borderRadius: 3, transition: "width .5s" }} />
                      </div>
                      <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{fmt.num(ch.orders)} orders · {fmt.currency(ch.revenue)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WEEKLY PATTERN */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Weekly Revenue Pattern</div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>Average order value and total revenue by day of week</div>
              <ResponsiveContainer width="100%" height={160}>
                <ComposedChart data={DATA.weekly_pattern}>
                  <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: C.muted, fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar yAxisId="left" dataKey="total" name="Total Revenue" fill={`${C.accent}55`} radius={[4,4,0,0]} />
                  <Line yAxisId="right" dataKey="avg" name="Avg Order ($)" stroke={C.amber} strokeWidth={2.5} dot={{ fill: C.amber, r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: REVENUE
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Revenue" && (
          <div>
            {/* Year totals strip */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
              {[
                { year:"2022", rev: DATA.kpis.revenue_2022, color: C.slate },
                { year:"2023", rev: DATA.kpis.revenue_2023, color: C.accent, delta: ((DATA.kpis.revenue_2023-DATA.kpis.revenue_2022)/DATA.kpis.revenue_2022*100).toFixed(1) },
                { year:"2024", rev: DATA.kpis.revenue_2024, color: C.emerald, delta: ((DATA.kpis.revenue_2024-DATA.kpis.revenue_2023)/DATA.kpis.revenue_2023*100).toFixed(1) },
              ].map(y => (
                <div key={y.year} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 22px" }}>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>FY {y.year} Revenue</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: y.color }}>{fmt.currency(y.rev)}</div>
                  {y.delta && <div style={{ fontSize: 12, color: parseFloat(y.delta) >= 0 ? C.emerald : C.rose, marginTop: 4 }}>{parseFloat(y.delta)>=0 ? "▲" : "▼"} {Math.abs(y.delta)}% vs prior year</div>}
                </div>
              ))}
            </div>

            {/* Full area chart */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Monthly Revenue Deep Dive</div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>All 36 months + 6-month ML forecast with 95% confidence interval</div>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={trendData}>
                  <defs>
                    <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.accent} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={C.accent} stopOpacity={0.02}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} interval={3} />
                  <YAxis tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area dataKey="revenue" name="Revenue" stroke={C.accent} strokeWidth={2.5} fill="url(#areaGrad2)" dot={false} />
                  <Area dataKey="upper" name="Upper Bound" stroke="transparent" fill={`${C.amber}18`} dot={false} connectNulls={false} legendType="none" />
                  <Line dataKey="lower" stroke="transparent" dot={false} connectNulls={false} legendType="none" />
                  <Line dataKey="forecast" name="Forecast" stroke={C.amber} strokeWidth={2.5} strokeDasharray="8 4" dot={false} connectNulls={false} />
                  <ReferenceLine x="2025-01" stroke={C.border} label={{ value:"Forecast →", fill:C.amber, fontSize:10, position:"insideTopLeft" }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Segment + regional deep-dive */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Revenue by Segment</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>Consumer, Corporate, Home Office</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={DATA.segments} barCategoryGap="35%">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="segment" tick={{ fill: C.text, fontSize: 12 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[5,5,0,0]}>
                      {DATA.segments.map((_,i) => <Cell key={i} fill={[C.accent, C.violet, C.cyan][i]} />)}
                    </Bar>
                    <Bar dataKey="profit" name="Profit" radius={[5,5,0,0]}>
                      {DATA.segments.map((_,i) => <Cell key={i} fill={[`${C.accent}55`,`${C.violet}55`,`${C.cyan}55`][i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Regional Margin Analysis</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>Revenue, profit & margin by region</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {DATA.regional.map((r, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: REGION_COLORS[i] }}>{r.region}</span>
                        <div style={{ display: "flex", gap: 16, fontSize: 12 }}>
                          <span style={{ color: C.text }}>{fmt.currency(r.revenue)}</span>
                          <span style={{ color: C.emerald }}>{r.margin}%</span>
                        </div>
                      </div>
                      <div style={{ height: 7, background: C.border, borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ width: `${(r.revenue/DATA.regional[0].revenue)*100}%`, height: "100%", background: REGION_COLORS[i], borderRadius: 4 }} />
                      </div>
                      <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>Profit: {fmt.currency(r.profit)} · {fmt.num(r.orders)} orders</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: PRODUCTS
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Products" && (
          <div>
            {/* Category KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 20 }}>
              {DATA.categories.map((c,i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 16px" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLORS[i], marginBottom: 8 }} />
                  <div style={{ fontSize: 11, color: C.muted }}>{c.category}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: CAT_COLORS[i], marginTop: 2 }}>{fmt.currency(c.revenue)}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: C.emerald }}>{c.margin}% margin</span>
                    <span style={{ fontSize: 11, color: C.muted }}>{c.revenue_pct}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* TOP SUBCATEGORIES */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Top Sub-Categories by Revenue</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>With profit margin overlay</div>
                <ResponsiveContainer width="100%" height={280}>
                  <ComposedChart data={DATA.sub_categories} layout="vertical">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" horizontal={false} />
                    <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <YAxis dataKey="sub_category" type="category" tick={{ fill: C.text, fontSize: 11 }} tickLine={false} axisLine={false} width={90} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[0,4,4,0]}>
                      {DATA.sub_categories.map((d,i) => {
                        const catIdx = DATA.categories.findIndex(c => c.category === d.category);
                        return <Cell key={i} fill={CAT_COLORS[catIdx >= 0 ? catIdx : 0]} opacity={0.85} />;
                      })}
                    </Bar>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* MARGIN RADAR */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Category Performance Radar</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>Revenue%, Margin, Orders normalized</div>
                <ResponsiveContainer width="100%" height={260}>
                  <RadarChart data={DATA.categories.map(c => ({
                    category: c.category.split(" ")[0],
                    Revenue: Math.round(c.revenue_pct * 2),
                    Margin: Math.round(c.margin * 3),
                    Orders: Math.round(c.orders / 45),
                  }))}>
                    <PolarGrid stroke={C.border} />
                    <PolarAngleAxis dataKey="category" tick={{ fill: C.muted, fontSize: 11 }} />
                    <PolarRadiusAxis tick={{ fill: C.muted, fontSize: 9 }} />
                    <Radar name="Revenue" dataKey="Revenue" stroke={C.accent} fill={C.accent} fillOpacity={0.2} />
                    <Radar name="Margin" dataKey="Margin" stroke={C.emerald} fill={C.emerald} fillOpacity={0.2} />
                    <Radar name="Orders" dataKey="Orders" stroke={C.amber} fill={C.amber} fillOpacity={0.2} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* CATEGORY MARGIN TABLE */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Category Performance Summary</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                    {["Category","Revenue","Profit","Orders","Profit Margin","Revenue Share"].map(h => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: C.muted, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DATA.categories.map((c, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${C.border}22` }}>
                      <td style={{ padding: "12px 12px", display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLORS[i] }} />
                        <span style={{ fontWeight: 600 }}>{c.category}</span>
                      </td>
                      <td style={{ padding: "12px", color: C.text }}>{fmt.currency(c.revenue)}</td>
                      <td style={{ padding: "12px", color: C.emerald }}>{fmt.currency(c.profit)}</td>
                      <td style={{ padding: "12px", color: C.muted }}>{fmt.num(c.orders)}</td>
                      <td style={{ padding: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 60, height: 5, background: C.border, borderRadius: 3 }}>
                            <div style={{ width: `${c.margin*2.5}%`, height: "100%", background: c.margin > 20 ? C.emerald : c.margin > 15 ? C.amber : C.rose, borderRadius: 3 }} />
                          </div>
                          <span style={{ color: c.margin > 20 ? C.emerald : c.margin > 15 ? C.amber : C.rose, fontWeight: 700 }}>{c.margin}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "12px", color: CAT_COLORS[i], fontWeight: 700 }}>{c.revenue_pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: TEAM
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Team" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* REP BAR CHART */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Top 10 Sales Reps — Revenue vs Profit</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>FY 2022–2024 cumulative performance</div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={DATA.top_reps} layout="vertical" barCategoryGap="25%">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" horizontal={false} />
                    <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <YAxis dataKey="sales_rep" type="category" tick={{ fill: C.text, fontSize: 11 }} tickLine={false} axisLine={false} width={110} tickFormatter={v => v.split(" ")[0] + " " + v.split(" ")[1][0] + "."} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" fill={C.accent} radius={[0,4,4,0]} opacity={0.9} />
                    <Bar dataKey="profit" name="Profit" fill={C.emerald} radius={[0,4,4,0]} opacity={0.9} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* QUOTA ATTAINMENT */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Quota Attainment</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>% of annual quota achieved (2024)</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {DATA.top_reps.slice(0,8).map((r, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{r.sales_rep.split(" ")[0]}</span>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <span style={{ fontSize: 10, color: C.muted, background: C.border, padding: "1px 6px", borderRadius: 4 }}>{r.tier}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: r.quota_attainment >= 75 ? C.emerald : r.quota_attainment >= 60 ? C.amber : C.rose }}>{r.quota_attainment}%</span>
                        </div>
                      </div>
                      <div style={{ height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${Math.min(r.quota_attainment, 100)}%`, height: "100%", borderRadius: 3,
                          background: r.quota_attainment >= 75 ? C.emerald : r.quota_attainment >= 60 ? C.amber : C.rose
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* REP TABLE */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Sales Rep Leaderboard</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                    {["Rank","Name","Tier","Revenue","Profit","Orders","Margin","Quota%"].map(h => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: C.muted, fontWeight: 600, fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DATA.top_reps.map((r, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${C.border}22` }}>
                      <td style={{ padding: "12px", color: i < 3 ? [C.amber, C.slate, C.amber][i] : C.muted, fontWeight: 800, fontSize: 16 }}>#{i+1}</td>
                      <td style={{ padding: "12px", fontWeight: 600 }}>{r.sales_rep}</td>
                      <td style={{ padding: "12px" }}>
                        <span style={{ fontSize: 11, background: {Senior:`${C.accent}22`,Mid:`${C.emerald}22`,Junior:`${C.amber}22`,Principal:`${C.violet}22`}[r.tier] || C.border, color: {Senior:C.accent,Mid:C.emerald,Junior:C.amber,Principal:C.violet}[r.tier] || C.muted, padding: "2px 8px", borderRadius: 4, fontWeight: 600 }}>{r.tier}</span>
                      </td>
                      <td style={{ padding: "12px", color: C.accent, fontWeight: 700 }}>{fmt.currency(r.revenue)}</td>
                      <td style={{ padding: "12px", color: C.emerald }}>{fmt.currency(r.profit)}</td>
                      <td style={{ padding: "12px", color: C.muted }}>{fmt.num(r.orders)}</td>
                      <td style={{ padding: "12px", color: C.text }}>{r.margin}%</td>
                      <td style={{ padding: "12px", color: r.quota_attainment >= 75 ? C.emerald : r.quota_attainment >= 60 ? C.amber : C.rose, fontWeight: 700 }}>{r.quota_attainment}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: PIPELINE
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Pipeline" && (
          <div>
            {/* Pipeline KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
              {[
                { label: "Total Pipeline", value: fmt.currency(DATA.funnel.reduce((s,f)=>s+f.value,0)), color: C.accent },
                { label: "Closed Won Value", value: fmt.currency(DATA.funnel.find(f=>f.stage==="Closed Won")?.value||0), color: C.emerald },
                { label: "Win Rate", value: `${((DATA.funnel.find(f=>f.stage==="Closed Won")?.count||0) / (DATA.funnel.find(f=>f.stage==="Closed Won")?.count+DATA.funnel.find(f=>f.stage==="Closed Lost")?.count)*100).toFixed(1)}%`, color: C.amber },
                { label: "Active Deals", value: fmt.num(DATA.funnel.filter(f=>!f.stage.includes("Closed")).reduce((s,f)=>s+f.count,0)), color: C.violet },
              ].map((k,i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 18px" }}>
                  <div style={{ fontSize: 11, color: C.muted }}>{k.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: k.color, marginTop: 4 }}>{k.value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {/* FUNNEL VISUAL */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Sales Funnel — Deal Count</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 20 }}>Lead progression through pipeline stages</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                  {DATA.funnel.filter(f => f.stage !== "Closed Lost").map((f, i) => {
                    const maxCount = DATA.funnel[0].count;
                    const pct = (f.count / maxCount) * 100;
                    const stageColors = [C.accent, C.violet, C.amber, C.emerald, C.emerald];
                    return (
                      <div key={i} style={{ width: `${Math.max(pct, 25)}%`, background: `${stageColors[i]}22`, border: `1px solid ${stageColors[i]}55`, borderRadius: 8, padding: "12px 16px", textAlign: "center", transition: "width .3s" }}>
                        <div style={{ fontSize: 11, color: stageColors[i], fontWeight: 700 }}>{f.stage}</div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: C.text }}>{f.count}</div>
                        <div style={{ fontSize: 11, color: C.muted }}>{fmt.currency(f.value)}</div>
                        {i > 0 && <div style={{ fontSize: 10, color: C.rose }}>↓ {((1 - f.count/DATA.funnel[i-1].count)*100).toFixed(0)}% drop</div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FUNNEL BAR */}
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Pipeline Value by Stage</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>Total deal value at each pipeline stage</div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={DATA.funnel} layout="vertical">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" horizontal={false} />
                    <XAxis type="number" tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1e6).toFixed(0)}M`} />
                    <YAxis dataKey="stage" type="category" tick={{ fill: C.text, fontSize: 11 }} tickLine={false} axisLine={false} width={100} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" name="Pipeline Value" radius={[0,6,6,0]}>
                      {DATA.funnel.map((f,i) => {
                        const colors = [C.accent, C.violet, C.amber, C.emerald, C.emerald, C.rose];
                        return <Cell key={i} fill={colors[i]} opacity={f.stage === "Closed Lost" ? 0.4 : 0.85} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TAB: CUSTOMERS
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "Customers" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
              {DATA.segments.map((s, i) => (
                <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 22px" }}>
                  <div style={{ fontSize: 11, color: C.muted }}>{s.segment} Segment</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: [C.accent,C.violet,C.cyan][i], marginTop: 4 }}>{fmt.currency(s.revenue)}</div>
                  <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
                    <div><div style={{ fontSize: 10, color: C.muted }}>Orders</div><div style={{ fontSize: 14, fontWeight: 700 }}>{fmt.num(s.orders)}</div></div>
                    <div><div style={{ fontSize: 10, color: C.muted }}>Avg Order</div><div style={{ fontSize: 14, fontWeight: 700 }}>{fmt.currency(s.avg_order)}</div></div>
                    <div><div style={{ fontSize: 10, color: C.muted }}>Margin</div><div style={{ fontSize: 14, fontWeight: 700, color: C.emerald }}>{s.margin}%</div></div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Customer Segment Revenue</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>Revenue & profit comparison by segment</div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={DATA.segments} barCategoryGap="35%">
                    <CartesianGrid stroke={C.border} strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="segment" tick={{ fill: C.text, fontSize: 12 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: C.muted, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={fmt.short} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[5,5,0,0]}>
                      {DATA.segments.map((_,i) => <Cell key={i} fill={[C.accent,C.violet,C.cyan][i]} />)}
                    </Bar>
                    <Bar dataKey="profit" name="Profit" radius={[5,5,0,0]}>
                      {DATA.segments.map((_,i) => <Cell key={i} fill={[`${C.accent}55`,`${C.violet}55`,`${C.cyan}55`][i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Orders by Segment</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 16 }}>Transaction volume distribution</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={DATA.segments} dataKey="orders" nameKey="segment" cx="50%" cy="50%" outerRadius={85} innerRadius={50} paddingAngle={4} label={({ segment, percent }) => `${segment} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                      {DATA.segments.map((_,i) => <Cell key={i} fill={[C.accent,C.violet,C.cyan][i]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => fmt.num(v) + " orders"} contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <div style={{ borderTop: `1px solid ${C.border}`, padding: "16px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: C.muted }}>
        <span>SalesIQ · 12,000 orders · 3,801 customers · 20 sales reps · 5 regions · 2022–2024</span>
        <span>Datasets: Orders · Sales Reps · Products · Pipeline · Customer CLV · Monthly Summary</span>
        <span>ML Forecast: Linear Regression · 95% CI · 6-month horizon</span>
      </div>
    </div>
  );
}
