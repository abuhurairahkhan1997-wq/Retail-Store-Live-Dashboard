/*
 * Compares the dashboard's calculations with answers calculated by MySQL.
 * Run from the project folder (needs Node.js, nothing to install):
 *     node tests/test_metrics.js
 */
const assert = require("node:assert/strict");
const data = require("../data/retail_data.js");
const Metrics = require("../assets/js/metrics.js");
const expected = require("./expected_from_mysql.json");

const sales = Metrics.joinSales(data);
let passed = 0;
let failed = 0;
function test(name, check) {
  try { check(); passed += 1; console.log("PASS", name); }
  catch (error) { failed += 1; console.log("FAIL", name, "\n    ", error.message); }
}
const pounds = (n) => Number(n.toFixed(2));
const plain = (rows) => rows.map((r) => [r.label, pounds(r.value), r.units, r.count]);
const byLabel = (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]);

test("Row counts: 52 products, 50 suppliers, 50 sales", () =>
  assert.deepEqual([data.products.length, data.suppliers.length, data.sales.length], [52, 50, 50]));

test("Every ID is unique", () => {
  for (const [rows, id] of [[data.products, "Product_ID"], [data.suppliers, "Supplier_ID"], [data.sales, "Sale_ID"]])
    assert.equal(new Set(rows.map((r) => r[id])).size, rows.length);
});

test("Every sale has a product, and every supplier ID on a product exists", () => {
  const products = new Set(data.products.map((p) => p.Product_ID));
  const suppliers = new Set(data.suppliers.map((s) => s.Supplier_ID));
  assert.ok(data.sales.every((s) => products.has(s.Product_ID)));
  assert.ok(data.products.every((p) => p.Supplier_ID === null || suppliers.has(p.Supplier_ID)));
});

test("Joining the tables keeps 50 sales", () => assert.equal(sales.length, 50));

test("Every date is a real date", () => {
  for (const s of data.sales) {
    assert.match(s.Sale_Date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(s.Sale_Date + "T00:00:00Z").toISOString().slice(0, 10), s.Sale_Date);
  }
});

test("Missing values: only 5 products with no supplier", () => {
  const missing = Object.values(data).flat().flatMap((row) => Object.entries(row).filter(([, v]) => v === null || v === ""));
  assert.equal(missing.length, 5);
  assert.ok(missing.every(([column]) => column === "Supplier_ID"));
});

test("Supplier phone numbers are not in the data", () =>
  assert.doesNotMatch(JSON.stringify(data), /Contact|07\d{9}/));

test(`Key figures match MySQL for ${expected.totals.length} filter choices`, () => {
  for (const e of expected.totals) {
    const k = Metrics.kpis(Metrics.filterSales(sales, e.filter), Metrics.filterProducts(data.products, e.filter));
    assert.deepEqual([k.salesValue, k.unitsSold, k.transactions, k.stock, k.products],
      [e.sales, e.units, e.count, e.stock, e.products], JSON.stringify(e.filter));
    if (e.count) assert.ok(Math.abs(k.averageSale - e.sales / e.count) < 1e-9);
    else assert.equal(k.averageSale, null);
  }
});

test(`Chart figures match MySQL for ${expected.groups.length} filter choices`, () => {
  for (const e of expected.groups) {
    const chosen = Metrics.filterSales(sales, e.filter);
    for (const field of ["category", "product", "supplier", "city"])
      assert.deepEqual(plain(Metrics.salesBy(chosen, field)), [...e[field]].sort(byLabel), field + JSON.stringify(e.filter));
    const months = Metrics.salesByMonth(chosen, e.filter.from || "2026-01-01", e.filter.to || "2026-07-17");
    assert.deepEqual(plain(months.filter((m) => m.count)), e.month);
    const stock = Metrics.stockByCategory(Metrics.filterProducts(data.products, e.filter));
    assert.deepEqual(stock.map((r) => [r.label, r.value, r.count]), [...e.stock].sort(byLabel));
  }
});

test(`Lowest stock matches MySQL for ${expected.lowest.length} filter choices`, () => {
  for (const e of expected.lowest)
    assert.deepEqual(Metrics.lowestStock(Metrics.filterProducts(data.products, e.filter), 10).map((r) => [r.label, r.value]), e.rows, JSON.stringify(e.filter));
});

test("Figures match the results listed in the original SQL project's README", () => {
  const amounts = data.sales.map((s) => s.Sales_Amount);
  assert.deepEqual([Math.max(...amounts), Math.min(...amounts)], [2239.2, 34.4]);
  assert.equal(pounds(data.products.reduce((t, p) => t + p.Unit_Price, 0) / data.products.length), 107.52);
  assert.deepEqual(Metrics.stockByCategory(data.products).map((r) => [r.label, r.value]),
    [["Electronics", 1912], ["Home", 1476], ["Office Supplies", 1422], ["Personal Care", 1343]]);
  const units = Object.fromEntries(Metrics.salesBy(sales, "city").map((r) => [r.label, r.units]));
  assert.deepEqual([units.Birmingham, units.Sheffield, units.Bristol], [53, 29, 29]);
});

test("Suppliers that share a name are kept apart", () => {
  const names = [...Metrics.supplierNames(data.suppliers).values()];
  assert.equal(new Set(names).size, 50);
  const totals = Object.fromEntries(Metrics.salesBy(sales, "supplier").map((r) => [r.label, r.value]));
  assert.equal(totals["Anchor Distributors Ltd (ID 42)"], 1347.41);
  assert.equal(totals["Anchor Distributors Ltd (ID 41)"], 599.83);
});

test("Months with no sales are shown as zero, also across a new year", () => {
  const months = Metrics.salesByMonth([], "2025-11-05", "2026-02-01");
  assert.deepEqual(months.map((m) => [m.label, m.value]), [["2025-11", 0], ["2025-12", 0], ["2026-01", 0], ["2026-02", 0]]);
});

test("Product table adds up to the totals, with 22 products unsold", () => {
  const rows = Metrics.productTable(data.products, sales);
  assert.equal(pounds(rows.reduce((t, r) => t + r.value, 0)), 21621.63);
  assert.equal(rows.reduce((t, r) => t + r.stock, 0), 6153);
  assert.equal(rows.filter((r) => r.units === 0).length, expected.productsWithNoSales);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
