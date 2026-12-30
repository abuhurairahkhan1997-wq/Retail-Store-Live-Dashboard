# Interview notes: Retail Store Inventory & Sales Dashboard

This file is for you. Do not upload it. Reading time: about 15 minutes.

## 60-second introduction

"This is a web dashboard for a fictional UK retail store. I started with my own MySQL project, which has three tables: products, suppliers and sales. The problem was that every answer was a separate SQL result, and a manager wouldn't read those.

When the source files were checked, the CSVs turned out to be older than the database, because the script changes the data later. So the dashboard uses the final tables.

It has five key figures, seven charts, and filters for date, city, category and supplier. The figures are tested against MySQL, and they match.

Electronics makes 46.7% of revenue, and 22 of the 52 products had no sales at all. The data is fictional and only has 50 sales, so I present it as a method, not market research. I used an AI assistant to write the dashboard code, and I can walk you through how it works."

*(Only say the last part once you have read the code.)*

## The data model

Think of a shop's paperwork:

- **Suppliers** is the address book: one line for each company.
- **Products** is the shelf list: one line for each product, with the supplier's number written beside it.
- **Sales** is the till roll: one line for each sale, with the product's number on it.

So a sale leads to one product, and that product leads to one supplier or none. One supplier can have many products, and one product can have many sales.

## The five KPIs

| KPI | In plain words |
|---|---|
| Total sales revenue, £21,621.63 | Everything on the till roll added up. Not profit, because there are no costs |
| Units sold, 235 | How many items left the shop |
| Transactions, 50 | How many lines are on the till roll |
| Average transaction, £432.43 | Revenue ÷ transactions |
| Units in stock, 6,153 | What is on the shelves now |

## How the filters work

1. You change a filter.
2. The page keeps only the sales that match every filter.
3. It works out every figure and chart again from that same list, so they always agree.

Stock follows only category and supplier. A box on a shelf has no sale date and no customer city.

## Main findings

- Electronics: 46.7% of revenue.
- USB-C Charger is the top product by value (£2,243.15). HD Webcam Compact is only £3.95 behind.
- May and June: 52.9% of revenue.
- Birmingham: 27.1% of revenue.
- No product is below 30 units. The lowest is Digital Kitchen Scale, with 35.
- 22 of 52 products had no sales, and they hold 2,534 units.

## Limitations

- Fictional data, and only 50 sales.
- No costs, so no profit.
- Stock is one snapshot, so it can't predict when something runs out.
- July stops on the 17th.

## The main code files

| File | What it does |
|---|---|
| `index.html` | The empty page: headings, filter boxes and spaces for the charts |
| `assets/css/style.css` | The look: colours, spacing and the phone layout |
| `data/retail_data.js` | The data, saved so the page can read it without a database |
| `assets/js/metrics.js` | The calculator: joins, filters and adds up. Learn this one first |
| `assets/js/charts.js` | Draws the bars and the tables under them |
| `assets/js/app.js` | The connector: when a filter changes, it asks `metrics.js` for new figures and `charts.js` to redraw |
| `tests/test_metrics.js` | Checks the calculator against MySQL's answers |

In `metrics.js`, be able to explain `joinSales`, `filterSales` and `kpis`. Allow about 30 minutes.

## Ten likely questions

**1. Why doesn't the site need a database?**
"The data is fixed, so it was exported once and included with the page. That makes it free to host. If the data changed daily, I would add a scheduled export or a server."

**2. How do you know the numbers are right?**
"MySQL calculated the answers for 400 filter choices, and an automated test compares the dashboard with them. All of them match."

**3. How do you avoid double-counting when you join tables?**
"The code starts from sales. Each sale has one product, and each product has at most one supplier, so the join can't add rows. It's 50 sales before and after."

**4. Does your database use primary and foreign keys?**
"The practice script doesn't declare them. The IDs are unique and every link is valid, and a test copy accepted the keys. In a real database I would declare them from the start, so bad data is rejected."

**5. Why are the CSV files different from the dashboard?**
"The CSVs were saved before the script's later changes. Two products were added, one sale was replaced, and a stock figure and a rating changed. The dashboard uses the final database."

**6. Why doesn't stock change when I choose a date or city?**
"Stock is a snapshot. It has no date and no customer, so filtering it that way would be misleading. The page says so."

**7. How do you define low stock?**
"The data has no reorder levels, so the dashboard uses 30 units, the level from my SQL project. Nothing is below it, so the chart shows the ten lowest. A real shop would set a level for each product, based on how fast it sells."

**8. What would you tell the manager to do first?**
"Review the 22 products with no sales. They hold 2,534 units, about 41% of the stock."

**9. What was a problem in the data?**
"One sale is recorded as £145.50, but quantity times price gives £113.97. The dashboard keeps the recorded amount and the README says so, because nothing shows which one is wrong."

**10. What did AI do, and what did you do?**
"I chose the project and set the aims and rules, using my own SQL project. The AI wrote the dashboard code, tests and documents. I reviewed it, tested it and can explain it."
*(Only say the last sentence once you have done it.)*
