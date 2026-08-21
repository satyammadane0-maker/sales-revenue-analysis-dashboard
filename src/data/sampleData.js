const products = [
  ["Laptop Pro 14", "Electronics", 899],
  ["Wireless Headphones", "Electronics", 149],
  ["Smart Monitor 27", "Electronics", 329],
  ["Mechanical Keyboard", "Accessories", 89],
  ["Ergonomic Mouse", "Accessories", 49],
  ["Office Chair", "Furniture", 249],
  ["Standing Desk", "Furniture", 399],
  ["Notebook Pack", "Office Supplies", 18],
  ["Printer Ink Set", "Office Supplies", 64],
  ["USB-C Hub", "Accessories", 59],
  ["Tablet Air", "Electronics", 499],
  ["Desk Lamp", "Furniture", 39]
];

const regions = ["North", "South", "East", "West"];
const people = ["Aarav", "Priya", "Rohan", "Ananya", "Vikram", "Neha"];

export const sampleData = Array.from({ length: 160 }, (_, i) => {
  const p = products[(i * 7 + 3) % products.length];
  const date = new Date(2026, i % 8, (i * 3) % 27 + 1);
  const quantity = (i % 6) + 1;
  const sales = p[2] * quantity;
  const revenue = Math.round(sales * (1 + ((i % 5) - 2) * 0.025));
  const profit = Math.round(revenue * (0.12 + (i % 7) * 0.018));
  return {
    "Order ID": `ORD-${String(i + 1001)}`,
    "Order Date": date.toISOString().slice(0, 10),
    Product: p[0],
    Category: p[1],
    Region: regions[(i * 5) % regions.length],
    Salesperson: people[i % people.length],
    Quantity: quantity,
    Sales: sales,
    Revenue: revenue,
    Profit: profit
  };
});