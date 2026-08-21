export const normalizeRow = (row, index = 0) => {
  const keys = Object.keys(row);
  const find = (names) => {
    const key = keys.find(k => names.includes(k.trim().toLowerCase()));
    return key ? row[key] : "";
  };
  const num = (v) => Number(String(v ?? "").replace(/[^0-9.-]/g, "")) || 0;
  const dateValue = find(["order date", "date", "order_date", "transaction date"]);
  const revenueValue = find(["revenue", "total revenue", "amount"]);
  const salesValue = find(["sales", "sale", "total sales"]);
  return {
    "Order ID": find(["order id", "orderid", "id"]) || `IMP-${index + 1}`,
    "Order Date": dateValue || new Date().toISOString().slice(0, 10),
    Product: find(["product", "product name", "item"]) || "Unknown Product",
    Category: find(["category", "product category"]) || "Other",
    Region: find(["region", "area", "territory"]) || "Unknown",
    Salesperson: find(["salesperson", "sales person", "representative", "rep"]) || "Unknown",
    Quantity: num(find(["quantity", "qty", "units"])) || 1,
    Sales: num(salesValue),
    Revenue: num(revenueValue) || num(salesValue),
    Profit: num(find(["profit", "net profit", "margin"]))
  };
};

export const money = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

export const number = (n) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n || 0);

export const percent = (n) => `${(n || 0).toFixed(1)}%`;

export const groupSum = (rows, field, labelField) => {
  const map = {};
  rows.forEach(r => {
    const key = r[labelField] || "Unknown";
    map[key] = (map[key] || 0) + Number(r[field] || 0);
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

export const monthName = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export const unique = (rows, field) => [...new Set(rows.map(r => r[field]).filter(Boolean))].sort();
