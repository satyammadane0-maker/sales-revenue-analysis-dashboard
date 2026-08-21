import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { groupSum, monthName, money } from "../utils/dataUtils";

const tip = { contentStyle: { borderRadius: 12, border: "1px solid #e6eaf0", boxShadow: "0 8px 24px rgba(0,0,0,.08)" } };

export default function Charts({ rows }) {
  const monthMap = {};
  rows.forEach(r => { const m = monthName(r["Order Date"]); if (!monthMap[m]) monthMap[m] = { name:m, revenue:0, sales:0 }; monthMap[m].revenue += +r.Revenue || 0; monthMap[m].sales += +r.Sales || 0; });
  const trend = Object.values(monthMap);
  const categories = groupSum(rows, "Revenue", "Category");
  const regions = groupSum(rows, "Revenue", "Region");
  const products = groupSum(rows, "Revenue", "Product").sort((a,b)=>b.value-a.value).slice(0,10);
  return <div className="charts-grid">
    <div className="chart-card wide"><div className="chart-head"><div><h3>Revenue Trend</h3><span>Monthly revenue performance</span></div></div><ResponsiveContainer width="100%" height={290}><LineChart data={trend}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis tickFormatter={v=>`₹${Math.round(v/1000)}k`}/><Tooltip formatter={v=>money(v)} contentStyle={tip.contentStyle}/><Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} dot={false}/></LineChart></ResponsiveContainer></div>
    <div className="chart-card"><div className="chart-head"><div><h3>Sales by Category</h3><span>Revenue distribution</span></div></div><ResponsiveContainer width="100%" height={290}><PieChart><Pie data={categories} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={88} innerRadius={54}>{categories.map((_,i)=><Cell key={i} fill={["#2563eb","#14b8a6","#f59e0b","#8b5cf6","#ef4444"][i%5]}/>)}</Pie><Tooltip formatter={v=>money(v)} /><Legend verticalAlign="bottom" height={36}/></PieChart></ResponsiveContainer></div>
    <div className="chart-card"><div className="chart-head"><div><h3>Revenue by Region</h3><span>Regional performance</span></div></div><ResponsiveContainer width="100%" height={290}><BarChart data={regions}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis tickFormatter={v=>`₹${Math.round(v/1000)}k`}/><Tooltip formatter={v=>money(v)} contentStyle={tip.contentStyle}/><Bar dataKey="value" fill="#14b8a6" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div>
    <div className="chart-card wide"><div className="chart-head"><div><h3>Top 10 Products</h3><span>Products ranked by revenue</span></div></div><ResponsiveContainer width="100%" height={320}><BarChart data={products} layout="vertical" margin={{left:25,right:25}}><CartesianGrid strokeDasharray="3 3" horizontal={false}/><XAxis type="number" tickFormatter={v=>`₹${Math.round(v/1000)}k`}/><YAxis type="category" dataKey="name" width={135}/><Tooltip formatter={v=>money(v)} contentStyle={tip.contentStyle}/><Bar dataKey="value" fill="#7c3aed" radius={[0,7,7,0]}/></BarChart></ResponsiveContainer></div>
  </div>;
}