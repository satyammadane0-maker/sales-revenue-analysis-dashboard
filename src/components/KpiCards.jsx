import { BadgeIndianRupee, ShoppingBag, Package, ReceiptText, TrendingUp } from "lucide-react";
import { money, number } from "../utils/dataUtils";

export default function KpiCards({ rows }) {
  const revenue = rows.reduce((s,r) => s + Number(r.Revenue || 0), 0);
  const sales = rows.reduce((s,r) => s + Number(r.Sales || 0), 0);
  const orders = rows.length;
  const products = new Set(rows.map(r => r.Product)).size;
  const aov = orders ? revenue / orders : 0;
  const cards = [
    ["Total Sales", money(sales), "Gross sales value", BadgeIndianRupee],
    ["Total Revenue", money(revenue), "Revenue generated", TrendingUp],
    ["Total Orders", number(orders), "Transactions", ShoppingBag],
    ["Products", number(products), "Unique products", Package],
    ["Avg. Order Value", money(aov), "Revenue per order", ReceiptText]
  ];
  return <div className="kpi-grid">{cards.map(([name,value,sub,Icon]) => <div className="kpi-card" key={name}><div className="kpi-icon"><Icon size={19}/></div><div><span>{name}</span><strong>{value}</strong><small>{sub}</small></div></div>)}</div>;
}