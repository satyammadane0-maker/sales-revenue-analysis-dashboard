# Sales & Revenue Analysis Dashboard

A responsive React dashboard for analyzing sales and revenue data from CSV/XLSX files.

## Features
- KPI tracking: sales, revenue, orders, products, average order value
- Interactive date, region, category, and product filters
- Revenue and sales trends
- Category and regional analysis
- Top products
- Business insights generated from the selected data
- CSV/XLSX/XLS import
- Search, sorting, pagination
- Export filtered data to CSV
- Sample data included
- Responsive layout

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Expected data columns

The importer recognizes common variants of:
- Order ID
- Order Date / Date
- Product
- Category
- Region
- Salesperson
- Quantity
- Sales
- Revenue
- Profit
