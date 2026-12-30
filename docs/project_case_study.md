# Case study: what should the store manager look at first?

*The store and its data are fictional.*

## The business question

What sells, where does it sell, and which stock needs attention?

## The dataset

The data comes from my MySQL practice project: 52 products, 50 suppliers and 50 sales, from 1 January to 17 July 2026.

## The methodology

1. The full SQL script was run first, because it changes the data after the first load.
2. The result was compared with the CSV files. They were older than the final database, so the database was used.
3. Only the columns the page needs were exported, without supplier phone numbers.
4. JavaScript calculates the figures, and automated tests compare them with MySQL.

An AI assistant did this work from my briefs. See the [AI prompt log](ai_prompt_log.md).

## The dashboard

One page shows five key figures, seven charts and a product table. Filters for date, city, category and supplier update them together.

## Findings and recommendations

| Finding | What the manager could do |
|---|---|
| Electronics brings in 46.7% of revenue and holds the most stock (31.1% of units) | Protect availability in this category first |
| Personal Care holds 21.8% of units but brings in 7.7% of revenue | Check whether that much stock is needed |
| 22 of 52 products had no sales. They hold 2,534 of 6,153 units, and LED Desk Lamp has the most, with 200 | Review these for promotion, or pause reordering |
| No product is below 30 units. Five of the ten lowest had no sales at all | Do not reorder on low stock alone. Look at sales too |
| Wireless Earbuds has 68 units left and sold 15, the most among the ten lowest | Watch this one first |
| Birmingham (27.1%) and Bristol (19.3%) are the strongest cities | Try local advertising there first |
| No supplier's products bring in more than 13.1% of revenue | No heavy dependence on one supplier |

## The limitations

- The data has no costs, so it cannot show profit.
- It cannot explain why May and June were high. One order of £2,239.20 is more than a third of May's revenue.
- Fifty sales is a small sample. A real manager should collect more data before acting.
