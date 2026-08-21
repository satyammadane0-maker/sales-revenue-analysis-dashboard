import { useMemo, useRef, useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Filters from "./components/Filters";
import KpiCards from "./components/KpiCards";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import DataTable from "./components/DataTable";
import { sampleData } from "./data/sampleData";
import { normalizeRow, unique } from "./utils/dataUtils";

const blankFilters={from:"",to:"",region:"",category:"",product:""};

export default function App(){
  const [rows,setRows]=useState(sampleData);
  const [filters,setFilters]=useState(blankFilters);
  const [active,setActive]=useState("Dashboard");
  const [message,setMessage]=useState("");
  const fileRef=useRef();

  const options=useMemo(()=>({regions:unique(rows,"Region"),categories:unique(rows,"Category"),products:unique(rows,"Product")}),[rows]);
  const filtered=useMemo(()=>rows.filter(r=>{
    const d=r["Order Date"];
    return (!filters.from||d>=filters.from)&&(!filters.to||d<=filters.to)&&(!filters.region||r.Region===filters.region)&&(!filters.category||r.Category===filters.category)&&(!filters.product||r.Product===filters.product);
  }),[rows,filters]);

  const upload=()=>fileRef.current?.click();
  const onFile=async e=>{
    const file=e.target.files?.[0]; if(!file)return;
    try{
      let data=[];
      if(file.name.toLowerCase().endsWith(".csv")){
        data=await new Promise((resolve,reject)=>Papa.parse(file,{header:true,skipEmptyLines:true,complete:r=>resolve(r.data),error:reject}));
      }else{
        const buffer=await file.arrayBuffer();
        const wb=XLSX.read(buffer,{type:"array"});
        data=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});
      }
      const normalized=data.map((r,i)=>normalizeRow(r,i)).filter(r=>r.Product!=="");
      if(!normalized.length) throw new Error("No usable rows found.");
      setRows(normalized); setFilters(blankFilters); setMessage(`Imported ${normalized.length} records from ${file.name}`); setActive("Dashboard");
      setTimeout(()=>setMessage(""),4000);
    }catch(err){setMessage(`Import failed: ${err.message}`);setTimeout(()=>setMessage(""),5000)}
    e.target.value="";
  };
  const reset=()=>{setRows(sampleData);setFilters(blankFilters);setActive("Dashboard");};
  const exportCsv=()=>{
    const csv=Papa.unparse(filtered);
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sales-dashboard-export.csv";a.click();URL.revokeObjectURL(a.href);
  };

  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive}/>
    <main className="main">
      <Header onUpload={upload} onExport={exportCsv} onReset={reset}/>
      <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" hidden onChange={onFile}/>
      {message&&<div className="toast">{message}</div>}
      {active==="Data Import" ? <div className="import-page"><div className="upload-box"><h2>Import Sales Data</h2><p>Upload a CSV or Excel workbook to replace the sample dataset.</p><button className="btn primary" onClick={upload}>Choose File</button><p className="muted">Supported: .csv, .xlsx, .xls</p></div></div> :
       <>
        <Filters filters={filters} setFilters={setFilters} options={options} onClear={()=>setFilters(blankFilters)}/>
        <KpiCards rows={filtered}/>
        <Charts rows={filtered}/>
        <Insights rows={filtered}/>
        <DataTable rows={filtered}/>
       </>}
    </main>
  </div>
}