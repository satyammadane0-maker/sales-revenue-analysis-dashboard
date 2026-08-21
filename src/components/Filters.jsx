export default function Filters({ filters, setFilters, options, onClear }) {
  const update = (key, value) => setFilters(f => ({ ...f, [key]: value }));
  return (
    <section className="filter-card">
      <div className="filter-title">
        <div><strong>Filters</strong><span>Refine every KPI and chart</span></div>
        <button className="clear-btn" onClick={onClear}>Clear filters</button>
      </div>
      <div className="filter-grid">
        <label>From<input type="date" value={filters.from} onChange={e => update("from", e.target.value)}/></label>
        <label>To<input type="date" value={filters.to} onChange={e => update("to", e.target.value)}/></label>
        <label>Region<select value={filters.region} onChange={e => update("region", e.target.value)}><option value="">All regions</option>{options.regions.map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Category<select value={filters.category} onChange={e => update("category", e.target.value)}><option value="">All categories</option>{options.categories.map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Product<select value={filters.product} onChange={e => update("product", e.target.value)}><option value="">All products</option>{options.products.map(x => <option key={x}>{x}</option>)}</select></label>
      </div>
    </section>
  );
}