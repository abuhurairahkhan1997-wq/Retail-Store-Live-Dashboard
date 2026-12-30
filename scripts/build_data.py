"""
Build the dashboard data from the final MySQL tables.

You only need this if the SQL changes. The dashboard already includes its data.

Before you run it, download SQL_Assignment_Retail_Store.sql from
https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio and load it:
    CREATE DATABASE retail_dashboard;          (use a new, empty database)
    mysql -u root -p retail_dashboard < SQL_Assignment_Retail_Store.sql
Then, from the project folder:
    python scripts/build_data.py -u root -p retail_dashboard
Everything after the script name is passed to the mysql program.
"""
import csv
import json
import re
import subprocess
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
WHOLE_NUMBERS = {"Product_ID", "Supplier_ID", "Sale_ID", "Stock_Quantity", "Quantity_Sold"}
DECIMALS = {"Unit_Price", "Sales_Amount", "Rating"}


def read_queries():
    """Split the export file into {name: query}."""
    text = (PROJECT / "sql" / "01_export_dashboard_data.sql").read_text(encoding="utf-8")
    return dict(re.findall(r"-- name: (\w+)\n(.*?);", text, flags=re.S))


def run_query(query, mysql_options):
    """Run one query and return its rows as dictionaries. NULL becomes None."""
    result = subprocess.run(["mysql", *mysql_options, "--batch", "-e", query],
                            capture_output=True, text=True, encoding="utf-8")
    if result.returncode != 0:
        sys.exit(result.stderr)
    lines = [line.split("\t") for line in result.stdout.rstrip("\n").split("\n")]
    rows = []
    for values in lines[1:]:
        row = {}
        for column, value in zip(lines[0], values):
            if value == "NULL":
                row[column] = None
            elif column in WHOLE_NUMBERS:
                row[column] = int(value)
            elif column in DECIMALS:
                row[column] = float(value)
            else:
                row[column] = value
        rows.append(row)
    return rows


def main():
    data = {}
    for name, query in read_queries().items():
        data[name] = run_query(query, sys.argv[1:])
        with open(PROJECT / "data" / f"{name}.csv", "w", newline="", encoding="utf-8") as file:
            writer = csv.DictWriter(file, fieldnames=list(data[name][0]), lineterminator="\n")
            writer.writeheader()
            writer.writerows(data[name])
        print(f"{name}: {len(data[name])} rows")

    # The same data as a script, so index.html also works when double-clicked.
    # Browsers block pages opened that way from reading CSV or JSON files.
    lines = ["// Created by scripts/build_data.py from the final MySQL tables. Do not edit by hand.",
             "const RETAIL_DATA = {"]
    for name, rows in data.items():
        lines.append(f"  {name}: [")
        lines += [f"    {json.dumps(row, ensure_ascii=False)}," for row in rows]
        lines.append("  ],")
    lines.append("};")
    lines.append('if (typeof module !== "undefined") module.exports = RETAIL_DATA;')
    (PROJECT / "data" / "retail_data.js").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
