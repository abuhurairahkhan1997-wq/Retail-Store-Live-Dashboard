# Retail Store Inventory & Sales Dashboard

An interactive web dashboard of sales, stock and suppliers for a fictional UK retail store. It is built from my MySQL project with HTML, CSS and JavaScript.

**Live dashboard:** https://pathan-retail-dashboard.netlify.app

**Backup link:** https://abuhurairahkhan1997-wq.github.io/Retail-Store-Live-Dashboard/

![The dashboard on a desktop computer](docs/dashboard_desktop.png)

> **Fictional sample data.** 50 sales from 1 January to 17 July 2026. The data is fixed and does not update.

## Business problem

A store manager has sales, product and supplier records in a database. Each question needs its own SQL query, and each answer is a separate table. The manager needs one page that answers everyday questions. The full story is in the [case study](docs/project_case_study.md).

## Business objectives

The dashboard answers seven questions:

1. How much sales revenue has been recorded?
2. Which categories perform best?
3. Which products sell the most by value?
4. Which cities have the strongest sales?
5. Which suppliers' products contribute most?
6. Which products have the lowest stock?
7. How do sales change by month?

## Verified findings

| Finding | Evidence |
|---|---|
| Electronics brings in nearly half of revenue | £10,086.81 of £21,621.63 (46.7%) |
| USB-C Charger is the top product by value | £2,243.15, only £3.95 ahead of HD Webcam Compact |
| May and June are the strongest months | £11,443.86 together, 52.9% of revenue |
| Birmingham is the strongest city | £5,848.71 (27.1%), from 9 of 50 sales |
| No product is below 30 units | The lowest is Digital Kitchen Scale, with 35 |
| 22 of 52 products had no sales | They hold 2,534 of 6,153 units in stock |

With only 50 sales, one large order can change these rankings. The biggest single sale (£2,239.20) is more than a third of May's total.

## Dashboard features

- Five key figures and seven charts
- Filters for date range, customer city, category and supplier, with a reset button
- A sentence above each chart that changes with the filters
- A table under every chart with the same figures
- A product table that shows stock beside sales
- Links at the top that jump to each section
- Works on desktop and mobile, with a keyboard, and without an internet connection

## KPI definitions

| KPI | How it is calculated |
|---|---|
| Total sales revenue | Sum of `Sales_Amount`. This is not profit |
| Units sold | Sum of `Quantity_Sold` |
| Transactions | Number of rows in `Sales` |
| Average transaction | Total sales revenue ÷ transactions |
| Units in stock | Sum of `Stock_Quantity` |

**Stock behaves differently from sales.** It is one snapshot, with no date and no customer. Only the category and supplier filters change it. Date and city filters do not.

## Dataset source

The source is my [Retail Store SQL Portfolio](https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio), a practice project with fictional data. It has three tables:

| Table | One row is | Links to |
|---|---|---|
| Products | One product | Suppliers, through `Supplier_ID` |
| Suppliers | One supplier | |
| Sales | One sale of one product | Products, through `Product_ID` |

## Data preparation

**The CSV files in the SQL repository are not the final data.** They were saved before the script's later INSERT, UPDATE and DELETE steps. This dashboard uses the final database:

| Table | Original CSV | Final database |
|---|---|---|
| Products | 50 | 52: two added (51 and 52), and the stock of product 1 rose from 91 to 131 |
| Suppliers | 50 | 50: the rating of supplier 3 changed from 4.9 to 4.8 |
| Sales | 50 | 50: sale 50 deleted and sale 51 added |

Total revenue is £21,649.47 in the CSV and £21,621.63 in the final database.

**Left out:** supplier phone numbers, for privacy, and payment method, because no chart uses it.

## Data limitations

- The data is fictional and small, so the findings show the method and not a real market.
- For sale 51, the amount (£145.50) is not quantity × list price (£113.97). The recorded amount is used.
- Some different suppliers share a name, such as four called Anchor Distributors Ltd. The dashboard adds the supplier ID to those names, so their sales stay apart.
- Five products have no supplier. They appear as "No supplier recorded".
- The SQL script does not declare primary or foreign keys. The IDs were checked instead: all are unique, and every link between tables is valid.

## SQL-to-web workflow

1. [`SQL_Assignment_Retail_Store.sql`](https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio), in my SQL repository, creates the tables and makes every change. It is linked and not copied here, because it holds the supplier phone numbers.
2. `sql/01_export_dashboard_data.sql` selects the final rows and the columns the page needs.
3. `scripts/build_data.py` runs those queries and saves the results in `data/`.
4. `assets/js/metrics.js` joins each sale to its product and supplier, then calculates the figures.
5. `assets/js/charts.js` draws the charts, and `assets/js/app.js` connects the filters.

The published page does not need MySQL.

## Technology stack

HTML, CSS, JavaScript and Chart.js 4.6.4 for the page. MySQL 8.0 and Python 3 to prepare the data. Node.js and Playwright for the tests.

## Project structure

| Path | Contents |
|---|---|
| `index.html` | The page |
| `assets/css`, `assets/js` | Design and code |
| `assets/vendor` | Chart.js and its MIT licence |
| `data/` | Final data as CSV, and the same data as a script for the page |
| `sql/` | Export queries and checking queries |
| `scripts/build_data.py` | Rebuilds `data/` from MySQL |
| `tests/` | Calculation tests and browser tests |
| `docs/` | Case study, validation report, deployment guide, change log, AI prompt log and screenshots |

## Local setup

Download the project and double-click `index.html`. No server or database is needed.

To rebuild the data, follow the notes at the top of `scripts/build_data.py`. You need MySQL 8.0 and Python 3.

## Deployment

This is a static site, so GitHub Pages or Netlify can host it. Follow the [deployment guide](docs/deployment_guide.md).

## Validation results

```
node tests/test_metrics.js
python tests/browser_test.py
```

The browser test needs Playwright for Python. All 14 calculation tests and all 31 browser checks passed on 30 December 2026. What was tested, and what was not, is in the [validation report](docs/validation_report.md).

## Limitations

- There is no cost data, so profit cannot be calculated.
- Stock is one snapshot. The data cannot show how it changed, or when a product will run out.
- The data has no reorder levels. The 30-unit level comes from Task 20 of my SQL project.
- July stops on the 17th, so it is not a full month.

## AI assistance

An AI assistant (Claude, Anthropic) wrote the dashboard code, tests and documentation from my briefs. Details are in the [AI prompt log](docs/ai_prompt_log.md).

## Author

**Pathan Abu Hurairah Rahman**, MSc Bioinformatics, University of Liverpool
[LinkedIn](https://www.linkedin.com/in/pathan-abuhurairah-rahman-1997-khan) · [GitHub](https://github.com/abuhurairahkhan1997-wq)
