# Validation report

Tested on 29 and 30 December 2026 on Linux, with MySQL 8.0.46, Node.js and Chromium.

**PASS** = run and passed. **FAIL** = run and failed. **UNVERIFIED** = not run.

## Source data

| Check | Status | Result |
|---|---|---|
| Source script runs in an empty MySQL database | PASS | No errors |
| Row counts | PASS | 52 products, 50 suppliers, 50 sales |
| Repository CSVs match the final database | **FAIL** | They were saved before later changes. The final database is used instead (see the README) |
| Source script declares primary and foreign keys | **FAIL** | It declares none, although the diagram in its README shows them |
| The data would be accepted by primary and foreign keys | PASS | Added to a temporary copy, with no errors |
| IDs are unique, so there are no duplicate records | PASS | All three tables |
| Every sale has a product, and every supplier ID exists | PASS | No unmatched rows |
| Supplier names are unique | **FAIL** | 8 names are used by more than one supplier. The dashboard adds the ID to those names |
| Joins do not add rows | PASS | 50 sales and £21,621.63 before and after |
| Dates | PASS | All 50 are real dates, 1 January to 17 July 2026 |
| Sale amount equals quantity × list price | **FAIL** | 49 of 50 match. Sale 51 differs, and the recorded amount is kept |
| Missing values in the dashboard data | PASS | Only 5 products with no supplier, as expected |
| Supplier phone numbers left out | PASS | None in the project |

The source database also has 5 sales with no payment method. That column is not used here.

## Calculations

| Check | Status | Result |
|---|---|---|
| Key figures match MySQL | PASS | 400 filter choices |
| Category, product, supplier, city, month and stock charts match MySQL | PASS | 20 filter choices |
| Lowest stock chart matches MySQL | PASS | 84 filter choices |
| Figures match those in the original SQL project's README | PASS | Highest and lowest sale, average price, stock by category, units in the top three cities |

All 14 calculation tests passed. Opening figures: £21,621.63 revenue, 235 units, 50 transactions, £432.43 average transaction, 6,153 units in stock.

## In a browser

| Check | Status |
|---|---|
| Opens from the file, and from a local web server at the same folder path GitHub Pages will use | PASS |
| Category, city, supplier and date filters | PASS |
| Reset brings back every figure and chart | PASS |
| Charts and tables update together | PASS |
| No matching sales, and From after To | PASS |
| Tooltip opens on a chart | PASS |
| Keyboard use of a filter | PASS |
| Links within the page work, and no file is missing | PASS |
| No sideways scrolling at 1280, 768, 390 and 320 pixels | PASS |
| Loads nothing from other websites | PASS |
| No errors in the browser console | PASS |

All 31 browser checks passed, both ways of opening it.

## On the published website

Checked on 30 December 2026 in Chromium, at https://abuhurairahkhan1997-wq.github.io/Retail-Store-Live-Dashboard/

| Check | Status |
|---|---|
| Opens without signing in, with the same opening figures | PASS |
| Category filter and reset | PASS |
| Phone-sized window | PASS |

These checks used the first published version, before the supplier name fix.

## Not run

| Check | Status |
|---|---|
| Published website, after the supplier name fix | UNVERIFIED until the update is pushed |
| Firefox or Safari | UNVERIFIED |
| A real phone (a phone-sized window was used) | UNVERIFIED |
| A screen reader | UNVERIFIED |
