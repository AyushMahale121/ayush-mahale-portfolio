# Recruitment Analytics SQL Project

**Project:** Recruitment Analytics – SQL & Power BI  
**Dataset:** 240 synthetic application records, 2025  
**Database:** SQLite 3  
**Prepared by:** Ayush Mahale  
**Level:** Beginner-friendly portfolio project

> **Synthetic data notice.** Every record is synthetic demonstration data. It does not describe AMVett customers, a real recruitment agency, real candidates or real recruiters. The results below are sample findings, not business outcomes.

---

## 1. Files

| File | Purpose |
|---|---|
| `01_schema.sql` | Creates the four tables, constraints, indexes and `v_applications` reporting view. |
| `02_seed_data.sql` | Loads 6 recruiters, 5 job roles, 6 sources and 240 applications. |
| `03_data_cleaning.sql` | Runs duplicate, null, funnel-logic, time-to-hire and orphan-key checks. |
| `04_basic_queries.sql` | SELECT, WHERE, ORDER BY and LIMIT examples. |
| `05_aggregations_joins.sql` | GROUP BY, aggregate functions, CASE and JOIN examples. |
| `06_business_analysis.sql` | Answers the eight core business questions. |
| `07_dashboard_views.sql` | Creates reusable KPI, funnel, source, role, trend and time-to-hire views. |

The ready-built database is `../recruitment_analytics.db`.

---

## 2. Schema

The schema is a small star-style model:

```text
recruiters              job_roles              recruitment_sources
    |                       |                          |
    +-----------+-----------+------------+-------------+
                            |
                      applications
                            |
                    v_applications (flat reporting view)
```

### Tables

- `recruiters` — recruiter ID, name, team and location.
- `job_roles` — job role ID, role name and department.
- `recruitment_sources` — source ID, source name and source type.
- `applications` — one row per candidate application, with funnel statuses and time to hire.

### Grain

One row = one candidate application. `candidate_id` is the primary key.

### Funnel rules enforced by the schema

- A candidate cannot be shortlisted before passing screening.
- A candidate cannot be interviewed before shortlisting.
- A candidate cannot be hired before an interview.
- Time to hire is required for a hire and must be empty for every other record.

---

## 3. How to run

### Option A: open the ready database

1. Install DB Browser for SQLite or another SQLite client.
2. Open `recruitment_analytics.db`.
3. Open the **Execute SQL** tab.
4. Paste a query from `04`, `05` or `06` and run it.

### Option B: rebuild from scripts

```bash
cd public/projects/recruitment-analytics
sqlite3 recruitment_analytics.db < sql/01_schema.sql
sqlite3 recruitment_analytics.db < sql/02_seed_data.sql
sqlite3 recruitment_analytics.db < sql/03_data_cleaning.sql
sqlite3 recruitment_analytics.db < sql/07_dashboard_views.sql
```

On Windows, use a SQLite client if the `sqlite3` command is not installed. Run the scripts in the order above. Scripts `04`, `05` and `06` are read-only analysis files.

### Option C: use Python

```python
import sqlite3
from pathlib import Path

root = Path("public/projects/recruitment-analytics")
connection = sqlite3.connect(root / "recruitment_analytics.db")

for row in connection.execute("SELECT * FROM v_kpi_summary"):
    print(row)

connection.close()
```

---

## 4. Business questions and synthetic results

These are the actual results of the supplied synthetic dataset.

| # | Business question | Synthetic result |
|---|---|---|
| 1 | How many candidates applied? | **240** |
| 2 | Which source generated the most candidates? | **Job Board, 67 applications** (LinkedIn 64) |
| 3 | What percentage passed screening? | **66.7%** (160 of 240) |
| 4 | What percentage were shortlisted? | **33.8%** of all applications; **50.6%** of screened candidates |
| 5 | Which job role received the most applications? | **Software Engineer, 73 applications** |
| 6 | What is the overall hiring conversion rate? | **8.8%** (21 hires) |
| 7 | What is the average time to hire? | **38.8 days** across 21 hires |
| 8 | Which sources perform best? | **Employee Referral 18.5%**, Company Website 15.2%, Campus Drive 12.9% |

### Funnel

| Stage | Candidates | % of applications | % of previous stage |
|---|---:|---:|---:|
| Applications | 240 | 100.0% | 100.0% |
| Screened | 160 | 66.7% | 66.7% |
| Shortlisted | 81 | 33.8% | 50.6% |
| Interviewed | 42 | 17.5% | 51.9% |
| Hired | 21 | 8.8% | 50.0% |

### Source scorecard

| Source | Applications | Screened | Shortlisted | Interviewed | Hired | Hire rate | Avg. days |
|---|---:|---:|---:|---:|---:|---:|---:|
| Job Board | 67 | 40 | 15 | 6 | 3 | 4.5% | 49.7 |
| LinkedIn | 64 | 49 | 25 | 9 | 4 | 6.3% | 44.5 |
| Company Website | 33 | 26 | 14 | 9 | 5 | 15.2% | 34.2 |
| Campus Drive | 31 | 14 | 9 | 6 | 4 | 12.9% | 40.8 |
| Employee Referral | 27 | 23 | 13 | 10 | 5 | 18.5% | 30.6 |
| Recruitment Agency | 18 | 8 | 5 | 2 | 0 | 0.0% | No hires |

---

## 5. Data quality

`03_data_cleaning.sql` returns a summary view. The supplied dataset returns zero issues:

| Check | Issues |
|---|---:|
| Duplicate candidate IDs | 0 |
| Invalid funnel rows | 0 |
| Hired without time to hire | 0 |
| Not hired with time to hire | 0 |
| Applications outside 2025 | 0 |

---

## 6. Query notes

- The SQL uses SQLite syntax. `STRFTIME`, `NULLIF`, `ROUND` and `ROWID` are SQLite features.
- `v_applications` joins the fact table to the three dimensions. Beginners can use it without writing joins.
- `06_business_analysis.sql` uses `INNER JOIN`, `GROUP BY`, conditional `SUM(CASE...)` and `HAVING`.
- Percentages in the source table use all applications as the denominator. Funnel rates in `v_funnel` also show conversion from the previous stage.
- Small samples matter. A hire rate of 0% from 18 agency applications is a signal to investigate, not proof that the source is poor.

---

## 7. Limitations

- The data is synthetic and deliberately shaped to create a useful teaching example.
- There is no cost, salary, offer, placement fee or client data. Cost per hire and return on source spend cannot be calculated.
- There is no demographic data, so no fairness or adverse-impact analysis is possible.
- There is no causal evidence. A higher referral hire rate does not prove that referrals cause better hiring.
- A real project would need a data dictionary, source-system validation and stakeholder review.

---

## 8. What this demonstrates

- Schema design with primary keys, foreign keys and check constraints.
- Repeatable data loading and data-quality checks.
- Beginner-to-intermediate SQL: SELECT, WHERE, ORDER BY, GROUP BY, CASE, joins, CTEs, conditional aggregation and views.
- Business question framing and honest interpretation of a small synthetic dataset.
