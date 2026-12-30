-- =====================================================================
-- CHECKS: run after SQL_Assignment_Retail_Store.sql (from the Retail Store
-- SQL Portfolio repository), in the same database.
-- These totals should match the dashboard with no filters.
-- =====================================================================

-- Row counts: 52 products, 50 suppliers, 50 sales
SELECT (SELECT COUNT(*) FROM Products) AS products,
       (SELECT COUNT(*) FROM Suppliers) AS suppliers,
       (SELECT COUNT(*) FROM Sales) AS sales;

-- Key figures: 21621.63, 235, 50, 432.43
SELECT SUM(Sales_Amount) AS total_sales, SUM(Quantity_Sold) AS units_sold,
       COUNT(*) AS transactions, ROUND(AVG(Sales_Amount), 2) AS average_sale
FROM Sales;

-- Units in stock: 6153
SELECT SUM(Stock_Quantity) AS units_in_stock FROM Products;

-- The joins must not add rows: still 50 sales and 21621.63
SELECT COUNT(*) AS joined_rows, SUM(s.Sales_Amount) AS joined_total
FROM Sales s
JOIN Products p ON p.Product_ID = s.Product_ID
LEFT JOIN Suppliers x ON x.Supplier_ID = p.Supplier_ID;

-- Sales whose amount is not quantity x list price: one row (sale 51)
SELECT s.Sale_ID, s.Quantity_Sold, p.Unit_Price, s.Sales_Amount
FROM Sales s
JOIN Products p ON p.Product_ID = s.Product_ID
WHERE ABS(s.Sales_Amount - s.Quantity_Sold * p.Unit_Price) > 0.01;

-- Links between tables that a foreign key would reject: 0 and 0
SELECT (SELECT COUNT(*) FROM Sales s LEFT JOIN Products p ON p.Product_ID = s.Product_ID
        WHERE p.Product_ID IS NULL) AS sales_without_product,
       (SELECT COUNT(*) FROM Products p LEFT JOIN Suppliers x ON x.Supplier_ID = p.Supplier_ID
        WHERE p.Supplier_ID IS NOT NULL AND x.Supplier_ID IS NULL) AS unknown_suppliers;

-- Low stock, using the level in Task 20 of the SQL project: no rows
SELECT Product_Name, Stock_Quantity FROM Products WHERE Stock_Quantity < 30;

-- The ten products with the lowest stock: starts with Digital Kitchen Scale, 35
SELECT Product_Name, Store_City, Stock_Quantity
FROM Products
ORDER BY Stock_Quantity, Product_Name
LIMIT 10;
