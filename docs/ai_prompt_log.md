# AI prompt log

**Assistant:** Claude Opus 5.6 (Anthropic)
**Dates:** 29 and 30 December 2026

## Who did what

| Part | Who |
|---|---|
| Choice of project, business aims, required features and rules | Me, in the briefs below |
| The SQL script and data | From my existing SQL repository. This log does not cover how that was made |
| Dashboard code, design, tests and documents | Written by the AI assistant from my briefs |
| Automated tests | Run by the AI assistant in its own workspace |
| Final check on my computer and online | Me, recorded at the end of this file |

## Problems found, and how they were checked

| Problem | How it was found | What was done |
|---|---|---|
| The repository's CSV files did not match the final database | Every row was compared after running the script in MySQL | The final database is used, and the differences are listed in the README |
| Sale 51's amount is not quantity × list price | A checking query | The recorded amount is kept, and the difference is documented |
| The source script declares no primary or foreign keys. The first validation report did not mention this | Reading the script again for the second brief | Keys were added to a temporary copy, which accepted them. The finding is now in the report |
| The first version could not answer "which products have low stock?" at a glance | Comparing it with the second brief | A lowest stock chart was added |
| The supplier chart added together different suppliers that share a name. The first tests missed it, because the MySQL check grouped by name too | Seeing repeated names in the supplier list on the live site | The supplier ID is added to repeated names, the MySQL check was corrected, and a new test covers it |
| The first version of the export script failed, because MySQL options were in the wrong order | The script stopped with an error | Order corrected and the script run again |
| A copy of the source SQL script would have repeated the supplier phone numbers | A search for phone numbers before packaging | The script is linked and not copied |
| Some value labels were cut off at the edge of the charts | Looking at screenshots | More space added, then checked again |
| Month names were slanted on a phone-sized screen | Looking at screenshots | Names split over two lines |
| Sales and stock bars had the same colour | Looking at screenshots | Stock given its own colour |

## Prompts used

Two prompts are copied in full.

<details>
<summary>Prompt 1, 29 December: build both dashboards</summary>

````text
Act as a senior data analyst, SQL developer, frontend developer, dashboard designer and technical documentation reviewer.

MY OBJECTIVE

I am completing the SkillVersed PGDA0526 Post Graduation in Data Analytics with Gen AI.

SkillVersed's portfolio checklist includes two live web projects.

I want to turn two existing SQL projects into professional, interactive, publicly accessible web dashboards suitable for recruiter demonstrations and portfolio submission.

MY EXISTING PROJECTS

1. Retail Store SQL Portfolio
https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio

2. UK Hotel Management SQL
https://github.com/abuhurairahkhan1997-wq/UK-Hotel-Management-SQL

MY GITHUB PROFILE

https://github.com/abuhurairahkhan1997-wq

WORKING ORDER

Complete Project 1 (Retail Store) first.
Then complete Project 2 (Hotel Management).

Use the actual existing SQL scripts, CSV files and documentation.

If you cannot access a repository, tell me exactly which ZIP or files I need to upload.

Do not invent data, results or project history.

==================================================
PROJECT 1 — RETAIL STORE LIVE DASHBOARD
==================================================

Use the existing retail project with Products, Suppliers and Sales tables.

Review the SQL script and CSVs. Check whether the CSVs reflect the final state after SQL INSERT, UPDATE and DELETE operations.

If they differ, establish and document the correct analytical dataset before building the dashboard.

BUSINESS OBJECTIVE

Help a retail manager understand sales performance, inventory levels, product categories and supplier contribution.

DASHBOARD FEATURES

Include appropriate KPIs calculated from the data, such as

- Total sales value
- Total units sold
- Number of sales transactions
- Average transaction value
- Current stock quantity

Include interactive charts such as

- Sales by product category
- Sales by city
- Monthly sales trends
- Top products by sales value
- Inventory levels
- Supplier contribution

Only include metrics supported by the actual fields.

FILTERS

Where supported, provide filters for

- Date range
- City
- Product category
- Supplier

Include a Reset Filters button.

Make all applicable KPIs and charts respond correctly to filters.

==================================================
PROJECT 2 — UK HOTEL MANAGEMENT LIVE DASHBOARD
==================================================

Use the existing SQL project with guest, room, bookings and stay_options tables.

Read the schema and insertion scripts carefully.

The project contains a small training dataset. Clearly label it as demonstration data.

BUSINESS OBJECTIVE

Help a hotel manager understand bookings, room demand, booking value and room performance.

DASHBOARD FEATURES

Where supported by the dataset, include

- Total bookings
- Total booking value
- Average booking value
- Average stay length
- Number of rooms
- Booking status breakdown

Possible charts

- Bookings by room type
- Booking value by room type
- Bookings over time
- Room demand
- Booking status distribution
- Length of stay distribution

FILTERS

Use relevant filters such as

- Booking date
- Room type
- Booking status

Only include filters when the source data supports them.

IMPORTANT

Do not calculate occupancy rates unless room capacity, stay dates and the relevant observation period support a valid calculation.

Avoid double-counting bookings when joining tables.

Do not publish guest names, phone numbers or email addresses in the dashboard or public data files.

==================================================
TECHNICAL IMPLEMENTATION
==================================================

Build two separate, complete web projects.

Prefer

- HTML
- CSS
- JavaScript
- A lightweight charting library if needed

Use a responsive design that works on desktop and mobile.

Use clear labels, accessible colours, readable charts and helpful tooltips.

Make the websites deployable using a static hosting service such as GitHub Pages or Netlify.

The dashboards should work after deployment without requiring a local database server.

Bundle the necessary public analytical data safely.

If local file restrictions prevent loading JSON or CSV by double-clicking index.html, document the correct local preview method.

Do not describe historical sample data as real-time data.

A live project here means a deployed, interactive web application.

==================================================
DATA VALIDATION
==================================================

Before finishing each project

1. Check source row counts.
2. Check unique identifiers and relationships.
3. Check missing values and duplicate records.
4. Check date parsing.
5. Recalculate KPI values from source data.
6. Verify joins do not multiply records.
7. Test filters and reset functionality.
8. Compare dashboard totals with source SQL results where available.
9. Check that charts and tables update correctly.
10. Record the tests actually executed.

Never claim a test passed unless you ran it.

If MySQL execution is unavailable, distinguish SQL inspection from execution.

==================================================
GITHUB PORTFOLIO STRUCTURE
==================================================

For each project, produce a clean folder containing

README.md
index.html
assets/
data/
docs/
tests/ (where useful)

Include source SQL or link to my existing SQL repository.

Include only data that is appropriate to publish.

Do not include credentials, private information, .git folders, caches or unnecessary files.

Keep existing source repositories unchanged.

==================================================
DOCUMENTATION
==================================================

Write a professional README for each web project.

Include

- Project overview
- Business problem
- Dataset source and limitations
- Technology stack
- Data preparation
- SQL-to-dashboard workflow
- KPI definitions
- Key findings backed by data
- Dashboard features
- Screenshots if actually generated
- Local setup instructions
- Deployment instructions
- Live URL placeholder until deployed
- Validation results
- Limitations
- Author: Pathan Abu Hurairah Rahman

Do not invent a deployed URL or screenshots.

Include a short case study explaining the business decisions the dashboard supports.

==================================================
SKILLVERSED AI DOCUMENTATION
==================================================

SkillVersed also asks for documented AI workflows for AI-infused projects.

Provide a prompt log containing the actual prompts used in this project, the resulting changes, errors discovered and how they were checked.

Do not invent historical prompts or time savings.

State clearly which parts AI assisted with.

==================================================
DEPLOYMENT
==================================================

Give me simple Windows instructions for

1. Extracting the final ZIP.
2. Opening the project locally.
3. Testing the dashboard.
4. Creating a GitHub repository using GitHub Desktop.
5. Committing and pushing files.
6. Deploying the website using GitHub Pages or Netlify.
7. Obtaining the public website URL.
8. Adding the live URL to the README.
9. Testing the public URL in an incognito browser.

Explain any hosting configuration needed.

Do not publish or modify my existing GitHub repositories automatically.

==================================================
FINAL DELIVERABLES
==================================================

If your environment supports file generation, provide

1. Retail-Store-Live-Dashboard.zip
2. Hotel-Management-Live-Dashboard.zip

Each ZIP should contain a complete deployable project.

If ZIP generation is unavailable, provide the full folder structure and complete contents of each required file.

Also provide

- Validation report
- Known limitations
- Deployment checklist
- Short interview preparation notes
- Five likely interview questions with answers based on the actual project

Use clear statuses

PASS — actually tested successfully
FAIL — tested and failed
UNVERIFIED — not tested

Do not mark the entire project complete if deployment or validation remains outstanding.

Start with the Retail Store dashboard. Once it is complete, provide the Hotel Management dashboard.

Keep the work practical, professional and easy for me to explain in an interview.
````

</details>

<details>
<summary>Prompt 2, 30 December: Retail dashboard in detail</summary>

````text
Act as a senior data analyst, SQL developer, frontend developer, dashboard designer, software tester and technical documentation specialist.

PROJECT OBJECTIVE

I am completing the SkillVersed PGDA0526 Post Graduation in Data Analytics with Gen AI.

SkillVersed requires two live web projects in its portfolio checklist.

I want to convert my existing Retail Store SQL project into a professional, interactive, deployable web dashboard.

SOURCE PROJECT

GitHub:
https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio

Author:
Pathan Abu Hurairah Rahman

Use my existing SQL script, CSV files and README as the primary reference.

If you cannot access GitHub, tell me exactly which files I need to upload.

Do not invent data, results, test passes or project history.

==================================================
PHASE 1 — REVIEW THE EXISTING PROJECT
==================================================

Inspect all available project files.

Identify

- Products table
- Suppliers table
- Sales table
- SQL schema
- SQL queries
- CSV datasets
- Existing business findings
- README documentation

Check

1. Whether the SQL and CSV records agree.
2. Whether SQL UPDATE and DELETE operations change the final dataset.
3. Whether primary and foreign keys are valid.
4. Whether joins introduce duplicate sales.
5. Whether dates and numerical values are correctly formatted.
6. Whether the dataset contains missing values.
7. Whether the dataset is fictional or real.
8. Whether any information should be excluded from public files.

Use the final valid analytical data.

Document any assumptions.

Preserve my original SQL project.

==================================================
PHASE 2 — DEFINE THE BUSINESS PROBLEM
==================================================

Build a dashboard that helps a retail manager answer

- How much sales revenue has been generated?
- Which product categories perform best?
- Which products generate the most sales?
- Which cities have the strongest sales?
- Which suppliers contribute most?
- Which products have low stock?
- How do sales change over time?

Only answer questions supported by the actual data.

Do not invent business findings.

==================================================
PHASE 3 — BUILD THE LIVE DASHBOARD
==================================================

Project name

Retail Store Inventory & Sales Dashboard

Create a professional, responsive web application.

Prefer

- HTML
- CSS
- JavaScript

Use a lightweight chart library only if necessary.

The application must be deployable to a static hosting service such as GitHub Pages or Netlify.

The deployed dashboard should work without a running MySQL server.

Prepare a safe analytical dataset from the existing source files.

Do not expose credentials or private information.

DASHBOARD KPIs

Calculate these when supported

1. Total sales revenue
2. Total units sold
3. Total sales transactions
4. Average transaction value
5. Total available stock

Define each KPI precisely.

For stock levels, explain whether the value is a current product snapshot and how it behaves when sales filters are applied.

DASHBOARD CHARTS

Include relevant charts such as

1. Sales by product category
2. Monthly sales trend
3. Sales by city
4. Top 10 products by sales value
5. Supplier contribution
6. Product inventory levels

Use appropriate chart types.

Do not add charts that cannot be supported by the data.

INTERACTIVE FILTERS

Where the source fields permit, include

- Date range
- City
- Product category
- Supplier

Include a Reset Filters button.

Ensure relevant KPIs and charts update when filters change.

Handle empty results gracefully.

==================================================
PHASE 4 — DESIGN
==================================================

Create a clean, professional business dashboard.

Requirements

- Clear heading
- Brief project description
- Consistent colour palette
- Readable typography
- Responsive desktop and mobile layout
- Accessible contrast
- Clear chart labels
- GBP currency formatting
- Helpful tooltips
- Easy navigation
- No unnecessary animations

Keep the design suitable for recruiter demonstrations.

==================================================
PHASE 5 — TEST AND VALIDATE
==================================================

Perform actual tests when your environment allows.

Check

1. Source row counts.
2. Unique IDs.
3. Relationships between tables.
4. Sales revenue calculations.
5. Units sold calculations.
6. Average transaction value.
7. Date parsing.
8. Filter behaviour.
9. Reset functionality.
10. Empty-filter results.
11. Chart updates.
12. Mobile layout.
13. Broken links and missing files.
14. Whether the application works after static deployment.

Compare results with the original SQL outputs where available.

If you cannot run MySQL, state that clearly.

If you cannot run browser tests, state that clearly.

Classify each check as

PASS — executed successfully
FAIL — executed and failed
UNVERIFIED — not executed

Never claim that a test passed when it was not run.

==================================================
PHASE 6 — CREATE THE PROJECT FOLDER
==================================================

Create a clean folder named

Retail-Store-Live-Dashboard

Suggested structure

Retail-Store-Live-Dashboard/
    index.html
    README.md
    assets/
        css/
        js/
    data/
    docs/
        validation_report.md
        project_case_study.md
        deployment_guide.md
        interview_notes.md
    tests/

Adjust the structure if a simpler implementation is more reliable.

Include all files required for the website to work.

Do not include

- .git directories
- credentials
- private information
- unnecessary caches
- unrelated files

Keep the original SQL repository unchanged.

==================================================
PHASE 7 — WRITE A PROFESSIONAL README
==================================================

The README must include

1. Project overview
2. Business problem
3. Business objectives
4. Dataset source
5. Data limitations
6. Technology stack
7. Data preparation process
8. SQL-to-web workflow
9. KPI definitions
10. Dashboard features
11. Verified findings
12. Project structure
13. Local setup
14. Deployment instructions
15. Validation results
16. Limitations
17. Live dashboard link placeholder
18. Author

Link to my original SQL project:

https://github.com/abuhurairahkhan1997-wq/Retail-Store-SQL-Portfolio

Do not invent a deployed website URL.

==================================================
PHASE 8 — SKILLVERSED DOCUMENTATION
==================================================

My SkillVersed checklist includes live web projects.

Prepare a concise case study explaining

- The business question
- The dataset
- The methodology
- The dashboard
- The findings
- The recommendations
- The limitations

If AI assistance was used, document the actual prompts and verification steps available from this session.

Do not fabricate historical prompts, errors or time savings.

==================================================
PHASE 9 — DEPLOYMENT GUIDE
==================================================

Give me beginner-friendly Windows instructions for

1. Extracting the final ZIP.
2. Opening the project locally.
3. Testing the dashboard.
4. Creating a GitHub repository with GitHub Desktop.
5. Committing the files.
6. Publishing to GitHub.
7. Deploying the website using GitHub Pages or Netlify.
8. Obtaining the live website URL.
9. Adding the live URL to README.md.
10. Testing the public URL in an incognito browser.

Explain any configuration needed.

Do not publish anything automatically.

==================================================
PHASE 10 — INTERVIEW PREPARATION
==================================================

Help me understand the project.

Provide

- A 60-second project introduction
- A simple explanation of the data model
- An explanation of each KPI
- An explanation of how the filters work
- The main verified findings
- The project's limitations
- 10 likely interview questions with accurate answers

Explain the main code files in beginner-friendly language.

==================================================
FINAL DELIVERABLES
==================================================

If your environment supports file generation, create

Retail-Store-Live-Dashboard.zip

The ZIP must contain the complete deployable project.

Also provide

1. Validation report
2. Change log
3. Deployment checklist
4. Interview notes
5. Known limitations
6. List of tests actually executed
7. Any steps I must perform manually

If ZIP generation is unavailable, provide the complete folder structure and full contents of every required file.

Before finishing, inspect your own output for missing files, incorrect paths, unsupported KPIs and inconsistent figures.

Make only justified changes.

Do not claim the website is live until it has actually been deployed and checked.

START NOW with the existing Retail Store SQL project.
````

</details>

## My own checks

To be completed by me before submission:

- [ ] I opened the dashboard and tried every filter
- [ ] I compared at least one figure with my own SQL query
- [ ] I read the code and can explain `metrics.js`
- [ ] I tested the published site
- What I changed or decided myself:
- I had the dashboard reviewed with Google Antigravity, which found and fixed cut-off chart labels on phones.