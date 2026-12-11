# Recruitment Analytics – SQL & Power BI

**Project type:** Business Analytics / Data Analytics  
**Prepared by:** Ayush Mahale  
**Status:** SQL project complete · dashboard prototype complete · Power BI implementation guide complete · `.pbix` not built  
**Dataset:** 240 synthetic recruitment applications, 2025

> **Synthetic data notice.** Every record is synthetic demonstration data. It does not describe AMVett customers, a real recruitment agency, real candidates or real recruiters. The results are sample findings, not real business outcomes.

---

## 1. What this project is

This is a beginner-friendly recruitment analytics project. It shows how a recruitment team could use application data to answer practical questions:

- How many candidates applied?
- Which source generated the most applications?
- What share passed screening and shortlisting?
- Which role received the most applications?
- What is the hiring conversion rate?
- What is the average time to hire?
- Which sources perform best?

The project contains a SQL analysis, a dashboard design prototype and a Power BI implementation specification.

---

## 2. What is included

| File or folder | What it contains |
|---|---|
| `recruitment-data-synthetic.csv` | The 240-row synthetic dataset. |
| `recruitment_analytics.db` | Ready SQLite database. Open it in DB Browser for SQLite. |
| `sql/01_schema.sql` | Tables, constraints, indexes and a reporting view. |
| `sql/02_seed_data.sql` | 240 sample records and dimension rows. |
| `sql/03_data_cleaning.sql` | Data-quality checks and safe cleaning steps. |
| `sql/04_basic_queries.sql` | SELECT, WHERE and ORDER BY examples. |
| `sql/05_aggregations_joins.sql` | GROUP BY, CASE and JOIN examples. |
| `sql/06_business_analysis.sql` | The eight core business questions. |
| `sql/07_dashboard_views.sql` | KPI and chart-ready views. |
| `sql/README.md` | SQL setup, schema and result guide. |
| `recruitment-dashboard.html` | Self-contained interactive dashboard prototype. |
| `dashboard-preview.png` | Screenshot of the prototype. |
| `data-dictionary.md` | Field definitions, status rules and limitations. |
| `business-insights-report.md` | Sample insights, bottlenecks and recommendations. |
| `power-bi-model-and-dax.md` | Data model and DAX measures. |
| `power-bi-implementation-guide.md` | Step-by-step Power BI build guide. |
| `dax/recruitment_measures.dax` | DAX measures ready to copy into Power BI. |

---

## 3. Quick results

| KPI | Result |
|---|---:|
| Total applications | 240 |
| Screened | 160 |
| Shortlisted | 81 |
| Interviewed | 42 |
| Hired | 21 |
| Hiring conversion rate | 8.8% |
| Average time to hire | 38.8 days |
| Screening pass rate | 66.7% |
| Shortlist rate, screened candidates | 50.6% |
| Interview rate, shortlisted candidates | 51.9% |

### Top findings

1. Job Board produced the most applications (67), but only 3 hires (4.5%).
2. Employee Referral produced 27 applications and 5 hires (18.5%).
3. Company Website produced 33 applications and 5 hires (15.2%).
4. Software Engineer received the most applications (73), with a 6.8% hire rate.
5. Business Analyst had the highest role hire rate at 11.9%.
6. 39 of 81 shortlisted candidates were not interviewed.
7. Recruitment Agency produced no hires from 18 applications. The sample is small.

These are synthetic findings. Read the business insights report for the full interpretation and limitations.

---

## 4. Open the dashboard prototype

Open `recruitment-dashboard.html` in a browser. It is self-contained and works offline.

The prototype includes:

- Seven KPI cards.
- Recruitment funnel.
- Applications by source.
- Hiring by job role.
- Candidate status distribution.
- Monthly application and hiring trend.
- Average time to hire by role.
- Source and role filters.

It is an **HTML prototype**, not a Power BI report. It exists to show the intended layout and interactions.

---

## 5. Run the SQL

The ready database is `recruitment_analytics.db`.

### DB Browser for SQLite

1. Open the database.
2. Go to **Execute SQL**.
3. Open a file from `sql/`.
4. Run the query.

### Rebuild from scripts

```bash
sqlite3 recruitment_analytics.db < sql/01_schema.sql
sqlite3 recruitment_analytics.db < sql/02_seed_data.sql
sqlite3 recruitment_analytics.db < sql/03_data_cleaning.sql
sqlite3 recruitment_analytics.db < sql/07_dashboard_views.sql
```

Then run `04`, `05` or `06` for analysis.

The SQL uses SQLite syntax. `04`, `05` and `06` are read-only.

---

## 6. Power BI status

Power BI Desktop was **not installed** on the machine used to build this project. No `.pbix` file was created. The project does not claim a completed Power BI dashboard.

The Power BI deliverables are:

- `power-bi-model-and-dax.md` — model, relationships, visual mapping and DAX.
- `power-bi-implementation-guide.md` — beginner build steps.
- `dax/recruitment_measures.dax` — measures ready to copy.

### Manual work still needed

1. Install Power BI Desktop.
2. Load `recruitment-data-synthetic.csv`.
3. Create `DimDate` and mark it as a date table.
4. Add the measures.
5. Build the visuals.
6. Test filters and KPI values.
7. Save the `.pbix`.
8. Capture a Power BI screenshot.
9. Publish only if a shareable report is wanted.

---

## 7. Data quality

The SQL check returns zero issues:

| Check | Issues |
|---|---:|
| Duplicate candidate IDs | 0 |
| Invalid funnel rows | 0 |
| Hired without time to hire | 0 |
| Not hired with time to hire | 0 |
| Applications outside 2025 | 0 |

The schema prevents shortlisting before screening, interviewing before shortlisting and hiring before interview.

---

## 8. Limitations

- The data is synthetic and deliberately shaped for teaching.
- There is no cost, salary, placement fee or recruiter time data. Cost per hire and return on source spend cannot be calculated.
- There are no stage timestamps beyond total time to hire.
- There is no demographic data, so fairness testing is not possible.
- The report describes patterns. It does not claim causation.
- The dashboard is an HTML prototype, not a Power BI report.
- A real project needs source-system validation, a data dictionary and stakeholder review.

---

## 9. Skills demonstrated

- Data dictionary and schema design.
- Synthetic data generation with clear labelling.
- SQL data cleaning and quality checks.
- SELECT, WHERE, ORDER BY, GROUP BY, CASE, JOIN, CTE and conditional aggregation.
- KPI definition and funnel analysis.
- Dashboard layout and visual selection.
- DAX measure design.
- Business insight writing with limitations.
- Honest reporting of project status.

---

## 10. Dataset note

The dataset was generated with a fixed random seed for reproducibility. It is not a random sample of a real labour market. Candidate names are not included. Recruiter names are fictional. The data is for demonstration only.
