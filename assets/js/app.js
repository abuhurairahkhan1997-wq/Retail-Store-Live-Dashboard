/*
 * app.js: connects the filters to the page.
 * Every change runs update(), which filters the data once and then redraws
 * every figure from that same selection, so they can never disagree.
 */
(function () {
  "use strict";

  const data = RETAIL_DATA;
  const allSales = Metrics.joinSales(data);
  const dates = allSales.map((s) => s.date).sort();
  const firstDate = dates[0];
  const lastDate = dates[dates.length - 1];

  const LOW_STOCK = 30; // Task 20 of the SQL project lists products with stock below 30

  const $ = (id) => document.getElementById(id);
  const inputs = { from: $("f-from"), to: $("f-to"), city: $("f-city"), category: $("f-category"), supplier: $("f-supplier") };

  // ---------- Formatting ----------
  const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  const gbpShort = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
  const whole = new Intl.NumberFormat("en-GB");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthName = (key) => `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;
  const dayName = (iso) => `${Number(iso.slice(8))} ${monthName(iso)}`;
  const plural = (n, word) => `${whole.format(n)} ${word}${n === 1 ? "" : "s"}`;
  const share = (part, total) => `${(100 * part / total).toFixed(1)}%`;

  // ---------- Filters ----------
  function addOptions(select, options) {
    for (const [value, text] of options) select.add(new Option(text, value));
  }
  const unique = (values) => [...new Set(values)].sort((a, b) => a.localeCompare(b));
  addOptions(inputs.city, unique(allSales.map((s) => s.city)).map((c) => [c, c]));
  addOptions(inputs.category, unique(data.products.map((p) => p.Category)).map((c) => [c, c]));
  addOptions(inputs.supplier, [...Metrics.supplierNames(data.suppliers)]
    .map(([id, name]) => [String(id), name])
    .sort((a, b) => a[1].localeCompare(b[1], "en", { numeric: true })));
  addOptions(inputs.supplier, [[Metrics.NO_SUPPLIER, "No supplier recorded"]]);
  for (const box of [inputs.from, inputs.to]) { box.min = firstDate; box.max = lastDate; }

  function reset() {
    inputs.from.value = firstDate;
    inputs.to.value = lastDate;
    inputs.city.value = inputs.category.value = inputs.supplier.value = "";
    update();
  }

  // ---------- Sentences above the charts ----------
  function leader(rows, format, total) {
    if (!rows.length || !total) return "";
    const tied = rows.filter((r) => r.value === rows[0].value);
    if (tied.length > 1) return `${tied.length} are level on ${format(rows[0].value)}.`;
    if (rows.length === 1) return `Only ${rows[0].label}: ${format(rows[0].value)}.`;
    return `${rows[0].label} leads with ${format(rows[0].value)}, ${share(rows[0].value, total)} of the total.`;
  }
  const note = (id, text) => { $(id).querySelector(".note").textContent = text; };

  // ---------- Update everything ----------
  const salesColumns = (heading) => [
    [heading, (r) => r.label], ["Sales", (r) => gbp.format(r.value), true],
    ["Units", (r) => whole.format(r.units), true], ["Transactions", (r) => whole.format(r.count), true]];
  const salesTooltip = (r) => [gbp.format(r.value), `${plural(r.units, "unit")} in ${plural(r.count, "sale")}`];

  let selection = { sales: [], products: [] };

  function update() {
    const f = Object.fromEntries(Object.entries(inputs).map(([name, box]) => [name, box.value]));
    const badDates = f.from && f.to && f.from > f.to;
    const sales = badDates ? [] : Metrics.filterSales(allSales, f);
    const products = Metrics.filterProducts(data.products, f);
    selection = { sales, products };

    $("status").classList.toggle("problem", Boolean(badDates));
    $("status").textContent = badDates
      ? "The From date is after the To date. Change one of them to see sales."
      : `Showing ${sales.length} of ${allSales.length} sales and ${products.length} of ${data.products.length} products.`;

    const k = Metrics.kpis(sales, products);
    $("k-sales").textContent = gbp.format(k.salesValue);
    $("k-units").textContent = whole.format(k.unitsSold);
    $("k-count").textContent = whole.format(k.transactions);
    $("k-average").textContent = k.averageSale === null ? "–" : gbp.format(k.averageSale);
    $("k-stock").textContent = whole.format(k.stock);

    const from = f.from || firstDate;
    const to = f.to || lastDate;
    const months = sales.length ? Metrics.salesByMonth(sales, from, to) : [];
    const best = [...months].sort((a, b) => b.value - a.value)[0];
    const partial = to.slice(0, 7) === lastDate.slice(0, 7) ? ` ${monthName(lastDate)} stops at the ${Number(lastDate.slice(8))}th.` : "";
    note("c-month", best ? `${monthName(best.label)} is the highest, at ${gbp.format(best.value)}.${partial}` : "");
    Charts.drawBars("c-month", months.map((m) => ({ ...m, label: monthName(m.label) })), {
      format: (v) => (v ? gbpShort.format(v) : ""), tooltip: salesTooltip, columns: salesColumns("Month") });

    const sideways = (id, rows, heading, total) => {
      note(id, leader(rows, gbp.format, total));
      Charts.drawBars(id, rows.slice(0, 10), { sideways: true, format: gbpShort.format,
        tooltip: salesTooltip, columns: salesColumns(heading) });
    };
    sideways("c-category", Metrics.salesBy(sales, "category"), "Category", k.salesValue);
    sideways("c-product", Metrics.salesBy(sales, "product"), "Product", k.salesValue);
    sideways("c-supplier", Metrics.salesBy(sales, "supplier"), "Supplier", k.salesValue);
    sideways("c-city", Metrics.salesBy(sales, "city"), "City", k.salesValue);

    const stock = Metrics.stockByCategory(products);
    note("c-stock", leader(stock, (v) => `${whole.format(v)} units`, k.stock));
    Charts.drawBars("c-stock", stock, { sideways: true, colour: "--bar-stock", format: whole.format,
      tooltip: (r) => `${plural(r.value, "unit")} across ${plural(r.count, "product")}`,
      columns: [["Category", (r) => r.label], ["Units in stock", (r) => whole.format(r.value), true], ["Products", (r) => whole.format(r.count), true]] });

    const lowest = Metrics.lowestStock(products, 10);
    const below = products.filter((p) => p.Stock_Quantity < LOW_STOCK).length;
    note("c-low", lowest.length ? `${below || "No"} product${below === 1 ? " is" : "s are"} below ${LOW_STOCK} units, the level checked in the SQL project.` : "");
    Charts.drawBars("c-low", lowest, { sideways: true, colour: "--bar-stock", format: whole.format,
      tooltip: (r) => [plural(r.value, "unit"), `${r.store} store`],
      columns: [["Product", (r) => r.label], ["Store", (r) => r.store], ["Units in stock", (r) => whole.format(r.value), true]] });

    drawProducts();
  }

  function drawProducts() {
    const rows = Metrics.productTable(selection.products, selection.sales);
    const byName = (a, b) => a.product.localeCompare(b.product);
    const order = {
      unsold: (a, b) => (a.units > 0) - (b.units > 0) || b.stock - a.stock || byName(a, b),
      lowest: (a, b) => a.stock - b.stock || byName(a, b),
      value: (a, b) => b.value - a.value || byName(a, b),
    }[$("t-sort").value];
    rows.sort(order);
    const unsold = rows.filter((r) => r.units === 0);
    $("t-note").textContent = rows.length
      ? `${unsold.length} of ${plural(rows.length, "product")} had no sales in this selection.`
      : "No products match these filters.";
    Charts.fillTable($("t-products"), [
      ["Product", (r) => r.product], ["Store", (r) => r.store], ["In stock", (r) => whole.format(r.stock), true],
      ["Sold", (r) => whole.format(r.units), true], ["Sales", (r) => gbp.format(r.value), true]], rows);
  }

  // ---------- Start ----------
  $("data-from").textContent = dayName(firstDate);
  $("data-to").textContent = dayName(lastDate);
  $("filters").addEventListener("input", update);
  $("filters").addEventListener("submit", (event) => event.preventDefault());
  $("reset").addEventListener("click", reset);
  $("t-sort").addEventListener("change", drawProducts);
  reset(); // also clears values that a browser kept from the last visit
})();
