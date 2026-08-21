import { Download, RotateCcw, Upload } from "lucide-react";

export default function Header({ onUpload, onExport, onReset }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">BUSINESS ANALYTICS</div>
        <h1>Sales & Revenue Analysis</h1>
        <p>Monitor performance, trends and business insights in one place.</p>
      </div>
      <div className="actions">
        <button className="btn secondary" onClick={onReset}><RotateCcw size={16}/> Reset</button>
        <button className="btn secondary" onClick={onExport}><Download size={16}/> Export</button>
        <button className="btn primary" onClick={onUpload}><Upload size={16}/> Import Data</button>
      </div>
    </header>
  );
}