# Power BI Data Model and DAX

**Project:** Recruitment Analytics – SQL & Power BI  
**Dataset:** 240 synthetic applications  
**Report status:** Prototype and specification only. No Power BI report was built because Power BI Desktop is not installed on the machine used for this project.

> **Important:** The dashboard on the portfolio is an HTML prototype. It is not a Power BI report, and this project does not claim completed Power BI experience.

---

## 1. Recommended model for a beginner

Start with one fact table and one date table. This is enough for the seven KPIs and six visuals.

```text
DimDate (calculated)
  1
  |
  *
Applications (CSV import)
  1
  |
  *
Funnel Stage (disconnected table for the funnel visual)
```

### `Applications`

Import `recruitment-data-synthetic.csv`. Set these data types:

| Column | Type |
|---|---|
| `candidate_id` | Text |
| `application_date` | Date |
| `job_role` | Text |
| `recruitment_source` | Text |
| `experience_level` | Text |
| `screening_status` | Text |
| `shortlisting_status` | Text |
| `interview_status` | Text |
| `hiring_status` | Text |
| `time_to_hire_days` | Whole number |
| `recruiter_id` | Text |

Set `application_date` to Date before you create the relationship.

### `DimDate`

Create a calculated table:

```dax
DimDate =
ADDCOLUMNS (
    CALENDAR ( DATE ( 2025, 1, 1 ), DATE ( 2025, 12, 31 ) ),
    "Year", YEAR ( [Date] ),
    "Month Number", MONTH ( [Date] ),
    "Month", FORMAT ( [Date], "MMM" ),
    "Month Year", FORMAT ( [Date], "MMM YYYY" ),
    "Month Sort", YEAR ( [Date] ) * 100 + MONTH ( [Date] )
)
```

Mark `DimDate` as a date table. Sort `Month` by `Month Sort`.

### Relationship

Create a one-to-many relationship:

```text
DimDate[Date] 1 ──── * Applications[application_date]
```

Single direction. Do not create a relationship for `Funnel Stage`.

### Optional star schema

For a larger real dataset, add:

- `DimJobRole` — one row per role, with department.
- `DimSource` — one row per source, with source type.
- `DimRecruiter` — one row per recruiter, with team and location.
- `DimExperience` — Entry, Mid, Senior.

Connect each dimension to `Applications` with one-to-many relationships. Hide the key columns from the report view. For 240 rows, the single-table model is easier and performs well.

---

## 2. DAX measures

Create a dedicated measure table called `_Measures`. Put every measure there, not on `Applications`.

```dax
Total Applications =
COUNTROWS ( Applications )
```

```dax
Screened Candidates =
CALCULATE (
    [Total Applications],
    Applications[screening_status] = "Passed"
)
```

```dax
Shortlisted Candidates =
CALCULATE (
    [Total Applications],
    Applications[shortlisting_status] = "Shortlisted"
)
```

```dax
Interviewed Candidates =
CALCULATE (
    [Total Applications],
    Applications[interview_status] = "Interviewed"
)
```

```dax
Hired Candidates =
CALCULATE (
    [Total Applications],
    Applications[hiring_status] = "Hired"
)
```

```dax
Hiring Conversion Rate =
DIVIDE ( [Hired Candidates], [Total Applications] )
```

```dax
Average Time to Hire =
AVERAGE ( Applications[time_to_hire_days] )
```

```dax
Screening Pass Rate =
DIVIDE ( [Screened Candidates], [Total Applications] )
```

```dax
Shortlist Rate =
DIVIDE ( [Shortlisted Candidates], [Total Applications] )
```

```dax
Interview Rate =
DIVIDE ( [Interviewed Candidates], [Shortlisted Candidates] )
```

```dax
Offer Rate =
DIVIDE ( [Hired Candidates], [Interviewed Candidates] )
```

```dax
Applications per Hire =
DIVIDE ( [Total Applications], [Hired Candidates] )
```

```dax
Latest Application Date =
MAX ( Applications[application_date] )
```

### Formatting

| Measure | Format |
|---|---|
| Total Applications | Whole number, thousands separator |
| Screened / Shortlisted / Interviewed / Hired | Whole number |
| Hiring Conversion Rate | Percentage, 1 decimal |
| Screening Pass Rate | Percentage, 1 decimal |
| Shortlist Rate | Percentage, 1 decimal |
| Interview Rate | Percentage, 1 decimal |
| Offer Rate | Percentage, 1 decimal |
| Average Time to Hire | Decimal number, 1 decimal, suffix " days" |
| Applications per Hire | Decimal number, 1 decimal |

---

## 3. Funnel visual support

A Power BI funnel visual needs one category column and one value measure. Create a disconnected table:

```dax
Funnel Stage =
DATATABLE (
    "Stage", STRING,
    "Sort Order", INTEGER,
    {
        { "Applications", 1 },
        { "Screened", 2 },
        { "Shortlisted", 3 },
        { "Interviewed", 4 },
        { "Hired", 5 }
    }
)
```

Create the value measure:

```dax
Funnel Value =
SWITCH (
    SELECTEDVALUE ( 'Funnel Stage'[Stage] ),
    "Applications", [Total Applications],
    "Screened", [Screened Candidates],
    "Shortlisted", [Shortlisted Candidates],
    "Interviewed", [Interviewed Candidates],
    "Hired", [Hired Candidates],
    BLANK ()
)
```

Use `Funnel Stage[Stage]` as the category, `Funnel Value` as the value, and sort the category by `Sort Order`.

### Alternative without DAX

Use a stacked bar chart with `Stage` on the axis and `Funnel Value` as the value. This is easier for a first report.

---

## 4. Visual mapping

| Visual | Type | Fields |
|---|---|---|
| Total Applications | Card | `[Total Applications]` |
| Screened Candidates | Card | `[Screened Candidates]` |
| Shortlisted Candidates | Card | `[Shortlisted Candidates]` |
| Interviewed Candidates | Card | `[Interviewed Candidates]` |
| Hired Candidates | Card | `[Hired Candidates]` |
| Hiring Conversion Rate | Card | `[Hiring Conversion Rate]` |
| Average Time to Hire | Card | `[Average Time to Hire]` |
| Recruitment funnel | Funnel | `Funnel Stage[Stage]`, `[Funnel Value]` |
| Applications by source | Clustered bar | `recruitment_source`, `[Total Applications]` |
| Hiring by job role | Clustered bar | `job_role`, `[Hired Candidates]` |
| Candidate status distribution | Donut | `screening_status`, `[Total Applications]` |
| Monthly application trend | Line and clustered column | `DimDate[Month]`, `[Total Applications]`, `[Hired Candidates]` |
| Average time to hire | Clustered bar | `job_role`, `[Average Time to Hire]` |

---

## 5. Page layout

Recommended canvas: **1280 × 720** or **1440 × 900**.

```text
Header: Recruitment performance, 2025 · synthetic data badge
Filters: Source · Job role · Month
Row 1: 7 KPI cards
Row 2: Funnel (60%) · Applications by source (40%)
Row 3: Monthly trend (55%) · Hiring by role (45%)
Row 4: Candidate status (40%) · Average time to hire (60%)
Footer: synthetic data notice and data refresh date
```

### Theme colours

| Use | Hex |
|---|---|
| Background | `#05070D` |
| Panel | `#090E18` |
| Primary blue | `#3B82F6` |
| Bright blue | `#6AA5FF` |
| Text | `#EEF2F9` |
| Muted text | `#8A96A9` |
| Positive | `#5EE69B` |
| Warning | `#F5C76A` |

Use the same dark navy and electric blue as the portfolio. Keep labels short. Do not add 3D charts, gauges or decorative images.

---

## 6. Filter behaviour

Add slicers for:

- `recruitment_source`
- `job_role`
- `experience_level`
- `DimDate[Month]` or `DimDate[Year]`

Every KPI should respond to the slicers. The funnel should use the same filter context. The average time to hire should ignore blank values automatically.

Add a clear reset instruction or use the Power BI **Reset all slicers** action.

---

## 7. Model checks

Before publishing:

1. `Total Applications` equals 240 with no filters.
2. `Screened` equals 160.
3. `Shortlisted` equals 81.
4. `Interviewed` equals 42.
5. `Hired` equals 21.
6. `Hiring Conversion Rate` equals 8.8%.
7. `Average Time to Hire` equals 38.8.
8. The funnel values match the SQL `v_funnel` output.
9. The date relationship filters the monthly visual correctly.
10. No visual shows a blank category without a documented reason.

---

## 8. Limits of this model

- The dataset is a single flat file. There are no vacancy, cost or offer tables.
- A single-table model is enough for 240 rows, but a star schema is better for a real data warehouse.
- The dashboard prototype and the Power BI specification are separate deliverables. A `.pbix` file is not included.
- The model does not include row-level security, incremental refresh or a gateway. Those are out of scope for a beginner portfolio project.
