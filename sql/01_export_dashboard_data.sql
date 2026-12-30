-- =====================================================================
-- EXPORT FOR THE DASHBOARD
-- Run this after SQL_Assignment_Retail_Store.sql (from the Retail Store
-- SQL Portfolio repository), in the same database.
-- It reads the FINAL tables, after every INSERT, UPDATE and DELETE.
-- Supplier phone numbers are left out on purpose.
-- scripts/build_data.py runs these three queries and saves the results.
-- =====================================================================

-- name: products
SELECT Product_ID, Product_Name, Category, Store_City, Supplier_ID, Unit_Price, Stock_Quantity
FROM Products
ORDER BY Product_ID;

-- name: suppliers
SELECT Supplier_ID, Supplier_Name, Supplier_City, Rating
FROM Suppliers
ORDER BY Supplier_ID;

-- name: sales
SELECT Sale_ID, Product_ID, Sale_Date, Customer_City, Quantity_Sold, Sales_Amount
FROM Sales
ORDER BY Sale_ID;
