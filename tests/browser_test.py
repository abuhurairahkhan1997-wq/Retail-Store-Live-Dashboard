"""
Opens the dashboard in a real browser, uses it like a visitor, and checks
what the page shows. Optional: it needs Playwright.
    pip install playwright
    playwright install chromium
    python tests/browser_test.py            (tests this folder)
    python tests/browser_test.py https://...   (tests a published site)
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PROJECT = Path(__file__).resolve().parent.parent
URL = sys.argv[1] if len(sys.argv) > 1 else (PROJECT / "index.html").as_uri()
results = []


def check(name, condition, detail=""):
    results.append(bool(condition))
    print("PASS" if condition else "FAIL", name, "" if condition else detail)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 900}, locale="en-GB")
    problems, requests, missing = [], [], []
    page.on("console", lambda m: problems.append(m.text) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: problems.append(str(e)))
    page.on("request", lambda r: requests.append(r.url))
    page.on("requestfailed", lambda r: missing.append(r.url))
    page.on("response", lambda r: missing.append(r.url) if r.status >= 400 else None)
    page.goto(URL)

    def kpis():
        return [page.inner_text(f"#k-{k}") for k in ("sales", "units", "count", "average", "stock")]

    def chart(name):
        """The labels and values that Chart.js is really drawing."""
        return page.evaluate("id => { const d = Charts.all[id].data; return d.labels.map((l, i) => [[].concat(l).join(' '), d.datasets[0].data[i]]); }", name)

    def table(name):
        """The numbers in the table under a chart (it is closed until opened)."""
        return page.evaluate("id => [...document.querySelectorAll(`#${id} tbody tr`)].map(r => [...r.cells].map(c => c.textContent))", name)

    start = ["£21,621.63", "235", "50", "£432.43", "6,153"]
    check("Opening figures match MySQL", kpis() == start, kpis())
    check("Seven months are drawn", len(chart("c-month")) == 7)
    check("Chart and table show the same rows", [r[0] for r in chart("c-city")] == [r[0] for r in table("c-city")])
    opening_charts = {c: chart(c) for c in ("c-month", "c-category", "c-product", "c-supplier", "c-city", "c-stock", "c-low")}

    page.select_option("#f-category", "Electronics")
    check("Category filter: sales and stock both change", kpis()[0] == "£10,086.81" and kpis()[4] == "1,912", kpis())
    check("Category filter: chart shows Electronics only", [r[0] for r in chart("c-category")] == ["Electronics"])
    check("Category filter: table shows Electronics only", len(table("c-category")) == 1)

    page.select_option("#f-city", "Birmingham")
    check("City filter: sales change and stock does not", kpis()[0] != "£10,086.81" and kpis()[4] == "1,912", kpis())

    page.click("#reset")
    check("Reset brings back every figure", kpis() == start, kpis())
    check("Reset brings back every chart", {c: chart(c) for c in opening_charts} == opening_charts)
    check("Reset clears every filter", page.evaluate("[...document.querySelectorAll('#filters select')].every(s => s.value === '')"))

    page.fill("#f-from", "2026-05-01")
    page.fill("#f-to", "2026-05-31")
    check("Date filter: May 2026 is £5,983.31 from 7 sales", kpis()[0] == "£5,983.31" and kpis()[2] == "7", kpis())
    check("Date filter: one month is drawn", len(chart("c-month")) == 1)

    page.fill("#f-from", "2026-06-15")
    check("From after To: a clear message appears", "after the To date" in page.inner_text("#status"))
    page.click("#reset")

    page.select_option("#f-supplier", "none")
    check("Products with no supplier: 5 products", "5 of 52 products" in page.inner_text("#status"), page.inner_text("#status"))
    page.click("#reset")

    page.select_option("#f-category", "Personal Care")
    page.select_option("#f-supplier", label="Clearview Electronics Ltd")
    page.select_option("#f-city", "Leicester")
    check("No matching sales: zero, a dash and a message", kpis()[0] == "£0.00" and kpis()[3] == "–"
          and page.locator("#c-month .empty").is_visible(), kpis())
    page.click("#reset")
    check("Charts come back after an empty result", page.locator("#c-month canvas").is_visible())

    low = chart("c-low")
    check("Lowest stock chart: ten products, starting with Digital Kitchen Scale at 35", len(low) == 10 and low[0] == ["Digital Kitchen Scale", 35], low)
    page.select_option("#f-category", "Personal Care")
    check("Category filter changes the lowest stock chart", chart("c-low")[0] == ["Electric Toothbrush", 50], chart("c-low")[:1])
    page.click("#reset")
    page.hover("#c-category canvas", position={"x": 200, "y": 40})
    page.wait_for_timeout(400)
    check("Hovering over a bar opens a tooltip", page.evaluate("Charts.all['c-category'].tooltip.opacity") > 0)

    page.select_option("#t-sort", "lowest")
    check("Product table sorts by lowest stock", page.inner_text("#t-products tbody tr:first-child td") == "Digital Kitchen Scale")

    page.focus("#f-category")
    page.keyboard.press("ArrowDown")
    check("Filters work from the keyboard", page.input_value("#f-category") == "Electronics")
    page.click("#reset")

    page.locator("#c-category summary").click()
    check("'Show as a table' opens the table", page.locator("#c-category table").is_visible())

    targets = page.evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].map(a => a.getAttribute('href').slice(1))")
    check("Every link within the page has a target", len(targets) == 8 and page.evaluate("ids => ids.every(id => document.getElementById(id))", targets), targets)
    check("Every file the page needs was found", not missing, missing)

    names = page.evaluate("[...document.querySelectorAll('#f-supplier option')].map(o => o.textContent)")
    check("Every name in the supplier list is different", len(names) == 52 and len(set(names)) == 52, len(set(names)))

    base = URL.rsplit("/", 1)[0]
    check("Nothing is loaded from another website", all(r.startswith((base, "data:")) for r in requests), requests)

    for width in (1280, 768, 390, 320):
        page.set_viewport_size({"width": width, "height": 800})
        page.wait_for_timeout(300)
        extra = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
        check(f"No sideways scrolling at {width} pixels wide", extra <= 0, extra)
    check("No errors or warnings in the browser console", not problems, problems)
    browser.close()

print(f"\n{sum(results)} passed, {len(results) - sum(results)} failed")
sys.exit(0 if all(results) else 1)
