import { BarChart3, Database, LayoutDashboard, Package, MapPinned } from "lucide-react";

export default function Sidebar({ active, setActive }) {
  const items = [
    ["Dashboard", LayoutDashboard],
    ["Sales Analysis", BarChart3],
    ["Products", Package],
    ["Regions", MapPinned],
    ["Data Import", Database]
  ];
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">SR</div>
        <div><strong>Sales<span>&</span>Revenue</strong><small>Analytics</small></div>
      </div>
      <nav>
        {items.map(([label, Icon]) => (
          <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => setActive(label)}>
            <Icon size={18}/><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="side-note">
        <strong>Insight tip</strong>
        <p>Use filters to discover which products, regions and months drive your revenue.</p>
      </div>
    </aside>
  );
}