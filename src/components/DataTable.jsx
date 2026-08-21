import { useMemo, useState } from "react";
import { money, number } from "../utils/dataUtils";

export default function DataTable({ rows }) {
  const [search,setSearch]=useState("");
  const [sort,setSort]=useState({key:"Order Date",dir:"desc"});
  const [page,setPage]=useState(1);
  const pageSize=10;
  const filtered=useMemo(()=>rows.filter(r=>Object.values(r).join(" ").toLowerCase().includes(search.toLowerCase())).sort((a,b)=>{
    const av=a[sort.key], bv=b[sort.key];
    const aa=Number(av), bb=Number(bv);
    const cmp=!Number.isNaN(aa)&&!Number.isNaN(bb)?aa-bb:String(av).localeCompare(String(bv));
    return sort.dir==="asc"?cmp:-cmp;
  }),[rows,search,sort]);
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const safePage=Math.min(page,pages);
  const shown=filtered.slice((safePage-1)*pageSize,safePage*pageSize);
  const sortBy=k=>{setSort(s=>({key:k,dir:s.key===k&&s.dir==="asc"?"desc":"asc"}));setPage(1);};
  const cols=["Order ID","Order Date","Product","Category","Region","Quantity","Revenue","Profit"];
  return <section className="table-card"><div className="table-head"><div><h2>Sales Data</h2><span>{filtered.length} records</span></div><input placeholder="Search records..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}}/></div><div className="table-wrap"><table><thead><tr>{cols.map(c=><th key={c} onClick={()=>sortBy(c)}>{c} ↕</th>)}</tr></thead><tbody>{shown.map((r,i)=><tr key={r["Order ID"]+i}><td>{r["Order ID"]}</td><td>{r["Order Date"]}</td><td className="strong">{r.Product}</td><td><span className="pill">{r.Category}</span></td><td>{r.Region}</td><td>{number(r.Quantity)}</td><td>{money(r.Revenue)}</td><td>{money(r.Profit)}</td></tr>)}</tbody></table>{!shown.length&&<div className="empty">No records match your search.</div>}</div><div className="pagination"><span>Page {safePage} of {pages}</span><div><button disabled={safePage===1} onClick={()=>setPage(p=>p-1)}>Previous</button><button disabled={safePage===pages} onClick={()=>setPage(p=>p+1)}>Next</button></div></div></section>;
}