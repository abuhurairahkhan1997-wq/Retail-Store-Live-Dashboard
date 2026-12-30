/*
 * metrics.js: all the calculations. Nothing here touches the web page,
 * so the same code can be tested on its own (see tests/test_metrics.js).
 */
(function (root) {
  "use strict";

  const NO_SUPPLIER = "none"; // filter value for products with no supplier recorded

  // Money is added up in whole pence, because decimals such as 0.1 + 0.2 are not exact.
  const toPence = (pounds) => Math.round(pounds * 100);

  /* A name for each supplier. Some different suppliers share a name, so
     those also show their ID, which keeps their sales apart. */
  function supplierNames(suppliers) {
    const uses = new Map();
    for (const s of suppliers) uses.set(s.Supplier_Name, (uses.get(s.Supplier_Name) || 0) + 1);
    return new Map(suppliers.map((s) => [s.Supplier_ID,
      uses.get(s.Supplier_Name) > 1 ? `${s.Supplier_Name} (ID ${s.Supplier_ID})` : s.Supplier_Name]));
  }

  /* Join each sale to its one product and that product's one supplier.
     It starts from the sales, so the join can never create extra rows. */
  function joinSales(data) {
    const products = new Map(data.products.map((p) => [p.Product_ID, p]));
    const suppliers = new Map(data.suppliers.map((s) => [s.Supplier_ID, s]));
    const names = supplierNames(data.suppliers);
    return data.sales.map((sale) => {
      const product = products.get(sale.Product_ID);
      const supplier = suppliers.get(product.Supplier_ID);
      return {
        id: sale.Sale_ID,
        date: sale.Sale_Date, // text such as "2026-03-01", which sorts in date order
        city: sale.Customer_City,
        units: sale.Quantity_Sold,
        pence: toPence(sale.Sales_Amount),
        productId: product.Product_ID,
        product: product.Product_Name,
        category: product.Category,
        supplierId: supplier ? String(supplier.Supplier_ID) : NO_SUPPLIER,
        supplier: supplier ? names.get(supplier.Supplier_ID) : "No supplier recorded",
      };
    });
  }

  /* An empty filter means "all". */
  function filterSales(sales, f) {
    return sales.filter((s) =>
      (!f.from || s.date >= f.from) &&
      (!f.to || s.date <= f.to) &&
      (!f.city || s.city === f.city) &&
      (!f.category || s.category === f.category) &&
      (!f.supplier || s.supplierId === f.supplier));
  }

  /* Stock is one snapshot. It has no date and no customer, so only the
     category and supplier filters apply to it. */
  function filterProducts(products, f) {
    return products.filter((p) =>
      (!f.category || p.Category === f.category) &&
      (!f.supplier || String(p.Supplier_ID ?? NO_SUPPLIER) === f.supplier));
  }

  const sum = (rows, field) => rows.reduce((total, row) => total + row[field], 0);

  function kpis(sales, products) {
    const pence = sum(sales, "pence");
    return {
      salesValue: pence / 100,
      unitsSold: sum(sales, "units"),
      transactions: sales.length,
      averageSale: sales.length ? pence / sales.length / 100 : null,
      stock: sum(products, "Stock_Quantity"),
      products: products.length,
    };
  }

  /* Add up sales for each value of a field, largest first. */
  function salesBy(sales, field) {
    const groups = new Map();
    for (const sale of sales) {
      const g = groups.get(sale[field]) || { label: sale[field], pence: 0, units: 0, count: 0 };
      g.pence += sale.pence;
      g.units += sale.units;
      g.count += 1;
      groups.set(sale[field], g);
    }
    return [...groups.values()]
      .map((g) => ({ label: g.label, value: g.pence / 100, units: g.units, count: g.count }))
      .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
  }

  /* Every month between two dates, including months with no sales. */
  function salesByMonth(sales, from, to) {
    const found = new Map(salesBy(sales.map((s) => ({ ...s, month: s.date.slice(0, 7) })), "month")
      .map((g) => [g.label, g]));
    const months = [];
    let [year, month] = from.slice(0, 7).split("-").map(Number);
    const last = to.slice(0, 7);
    for (;;) {
      const key = `${year}-${String(month).padStart(2, "0")}`;
      if (key > last) break;
      months.push(found.get(key) || { label: key, value: 0, units: 0, count: 0 });
      month += 1;
      if (month === 13) { month = 1; year += 1; }
    }
    return months;
  }

  function stockByCategory(products) {
    const groups = new Map();
    for (const p of products) {
      const g = groups.get(p.Category) || { label: p.Category, value: 0, count: 0 };
      g.value += p.Stock_Quantity;
      g.count += 1;
      groups.set(p.Category, g);
    }
    return [...groups.values()].sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
  }

  /* The products with the least stock. Ties are in name order. */
  function lowestStock(products, howMany) {
    return products
      .map((p) => ({ label: p.Product_Name, value: p.Stock_Quantity, store: p.Store_City }))
      .sort((a, b) => a.value - b.value || a.label.localeCompare(b.label))
      .slice(0, howMany);
  }

  /* One row per product, with its stock and its sales in the current selection. */
  function productTable(products, sales) {
    const sold = new Map();
    for (const s of sales) {
      const g = sold.get(s.productId) || { pence: 0, units: 0 };
      g.pence += s.pence;
      g.units += s.units;
      sold.set(s.productId, g);
    }
    return products.map((p) => {
      const g = sold.get(p.Product_ID) || { pence: 0, units: 0 };
      return {
        product: p.Product_Name, category: p.Category, store: p.Store_City,
        price: p.Unit_Price, stock: p.Stock_Quantity, units: g.units, value: g.pence / 100,
      };
    });
  }

  const api = { NO_SUPPLIER, supplierNames, joinSales, filterSales, filterProducts, kpis, salesBy,
    salesByMonth, stockByCategory, lowestStock, productTable };
  if (typeof module !== "undefined") module.exports = api;
  else root.Metrics = api;
})(typeof window !== "undefined" ? window : globalThis);
