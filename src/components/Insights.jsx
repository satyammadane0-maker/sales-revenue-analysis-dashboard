import { Lightbulb, Trophy, MapPin, CalendarDays, AlertCircle } from "lucide-react";
import { groupSum, money, monthName } from "../utils/dataUtils";

export default function Insights({ rows }) {
  if (!rows.length) return <div className="empty">No data available for insights.</div>;
  const byProduct = groupSum(rows,"Revenue","Product").sort((a,b)=>b.value-a.value);
  const byCategory = groupSum(rows,"Revenue","Category").sort((a,b)=>b.value-a.value);
  const byRegion = groupSum(rows,"Revenue","Region").sort((a,b)=>b.value-a.value);
  const byMonth = groupSum(rows.map(r=>({...r, Month:monthName(r["Order Date"])})),"Revenue","Month").sort((a,b)=>b.value-a.value);
  const avg = rows.reduce((s,r)=>s + +r.Revenue,0)/rows.length;
  const items = [
    [Trophy, "Top product", `${byProduct[0]?.name || "—"} generated ${money(byProduct[0]?.value || 0)}.`],
    [Lightbulb, "Leading category", `${byCategory[0]?.name || "—"} contributes the most revenue.`],
    [MapPin, "Best region", `${byRegion[0]?.name || "—"} is the strongest region by revenue.`],
    [CalendarDays, "Best month", `${byMonth[0]?.name || "—"} recorded the highest revenue.`],
    [AlertCircle, "Order value", `Average revenue per order is ${money(avg)}.`]
  ];
  return <section className="insights"><div className="section-title"><div><h2>Business Insights</h2><span>Automatically generated from the current filters</span></div></div><div className="insight-grid">{items.map(([Icon,title,text])=><div className="insight" key={title}><div className="insight-icon"><Icon size={18}/></div><div><strong>{title}</strong><p>{text}</p></div></div>)}</div></section>;
}