# Power BI Implementation Guide

**Project:** Recruitment Analytics – SQL & Power BI  
**Goal:** rebuild the HTML dashboard prototype in Power BI Desktop  
**Level:** Beginner  
**Estimated time:** 60–90 minutes

> **Status note.** Power BI Desktop was not installed on the machine used to build this portfolio. No `.pbix` file is included. This guide and the DAX file are the implementation specification. The HTML prototype is a separate design preview.

---

## 1. Before you start

You need:

- Power BI Desktop for Windows.
- The file `recruitment-data-synthetic.csv`.
- This guide and `power-bi-model-and-dax.md`.
- Optional: the file `dax/recruitment_measures.dax`.

Open Power BI Desktop. Save a new file as:

```text
Recruitment-Analytics.pbix
```

Do not publish until the model checks in section 11 pass.

---

## 2. Load the CSV

1. Select **Home → Get data → Text/CSV**.
2. Choose `recruitment-data-synthetic.csv`.
3. Select **Transform Data**.
4. Check the delimiter is comma and the first row is a header.
5. Confirm 11 columns and 240 rows.
6. Select **Close & Apply**.

### Set data types

In Power Query:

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

Rename the query to `Applications`.

### Check the row count

Create a temporary card with `Count of candidate_id`. It must show **240**. Remove the temporary card after the check.

---

## 3. Create the date table

1. Select **Modeling → New table**.
2. Enter the formula from `power-bi-model-and-dax.md`.
3. Rename the table to `DimDate`.
4. Select the `Date` column and choose **Table tools → Mark as date table**.
5. Select the `Month` column and use **Sort by column → Month Sort**.

Create the relationship:

```text
DimDate[Date] 1  →  * Applications[application_date]
```

Use a single-direction relationship.

---

## 4. Create the measure table

1. Select **Modeling → New table**.
2. Enter:

```dax
_Measures = ROW ( "Placeholder", 0 )
```

3. Hide or delete the placeholder column.
4. Add each measure from `power-bi-model-and-dax.md` to `_Measures`.
5. Set the format for each measure.

### Minimum measure set

- Total Applications
- Screened Candidates
- Shortlisted Candidates
- Interviewed Candidates
- Hired Candidates
- Hiring Conversion Rate
- Average Time to Hire
- Screening Pass Rate
- Shortlist Rate
- Interview Rate

---

## 5. Add the funnel stage table

1. Create the disconnected table `Funnel Stage` with the DAX in the model document.
2. Add the `Funnel Value` measure.
3. Sort `Funnel Stage[Stage]` by `Sort Order`.
4. Do not create a relationship.

---

## 6. Build the report page

Use a blank page with a dark background. Set the canvas to 1440 × 900.

### Header

Add a text box:

```text
Recruitment performance, 2025
Synthetic demonstration data · 240 applications
```

Add a small badge:

```text
DASHBOARD PROTOTYPE
```

### KPI row

Add seven **Card** visuals:

1. Total Applications
2. Screened Candidates
3. Shortlisted Candidates
4. Interviewed Candidates
5. Hired Candidates
6. Hiring Conversion Rate
7. Average Time to Hire

Use the same panel colour and a thin border. Keep the labels short.

### Recruitment funnel

Add a **Funnel** visual:

- Category: `Funnel Stage[Stage]`
- Values: `Funnel Value`
- Sort: `Sort Order`

If the funnel visual is hard to format, use a **Stacked bar chart** with the same fields.

### Applications by source

Add a **Clustered bar chart**:

- Y-axis: `Applications[recruitment_source]`
- X-axis: `[Total Applications]`
- Sort descending by applications.

Add a tooltip with:

- Total Applications
- Hired Candidates
- Hiring Conversion Rate

### Hiring by job role

Add a **Clustered bar chart**:

- Y-axis: `Applications[job_role]`
- X-axis: `[Hired Candidates]`
- Tooltip: Applications, Hiring Conversion Rate, Average Time to Hire.

### Candidate status distribution

Add a **Donut chart**:

- Legend: `Applications[screening_status]`
- Values: `[Total Applications]`

Use blue for Passed, grey for Failed and amber for Pending.

### Monthly application trend

Add a **Line and clustered column chart**:

- X-axis: `DimDate[Month]`
- Column values: `[Total Applications]`
- Line values: `[Hired Candidates]`

Sort by `DimDate[Month Sort]`.

### Average time to hire

Add a **Clustered bar chart**:

- Y-axis: `Applications[job_role]`
- X-axis: `[Average Time to Hire]`
- Sort descending.

Add a tooltip with Hired Candidates and Average Time to Hire.

### Slicers

Add slicers for:

- `recruitment_source`
- `job_role`
- `experience_level`
- `DimDate[Month]`

Place them in one row under the header.

### Footer

Add a text box:

```text
Synthetic demonstration data. Not AMVett customer data.
Prototype specification, not a completed production report.
```

---

## 7. Apply the theme

Use **View → Themes → Customize current theme**.

| Element | Colour |
|---|---|
| Page background | `#05070D` |
| Visual background | `#090E18` |
| Border | `rgba(255,255,255,0.08)` |
| Title text | `#EEF2F9` |
| Body text | `#C2CBDA` |
| Muted text | `#8A96A9` |
| Primary | `#3B82F6` |
| Accent | `#6AA5FF` |
| Positive | `#5EE69B` |
| Warning | `#F5C76A` |

Set the page background and visual background in the theme JSON if you want a consistent look.

---

## 8. Format the visuals

- Remove background shadows.
- Use 1 px borders.
- Use 12–14 px titles.
- Use 28–36 px KPI values.
- Keep axis labels at 9–10 px.
- Turn off unnecessary gridlines.
- Use tooltips for extra detail, not extra cards.
- Do not use 3D charts, gauges or pie charts with many categories.

---

## 9. Test the filters

Use **View → Performance analyzer** or manual checks.

1. Clear all slicers. Check the KPI values against section 11.
2. Select `Employee Referral`. Check the total changes to 27.
3. Select `Business Analyst`. Check the total changes to 42.
4. Select `Employee Referral` and `Business Analyst` together. Check the result is consistent with the CSV.
5. Clear the slicers. Confirm the totals return to 240.
6. Check the funnel always uses the same filter context.

---

## 10. Add a data-quality note

Add a hidden or documentation page called **Data quality** with:

- Row count: 240
- Duplicate candidate IDs: 0
- Invalid funnel rows: 0
- Hired without time to hire: 0
- Not hired with time to hire: 0

This makes the report easier to trust.

---

## 11. Model checks

| Check | Expected |
|---|---:|
| Total Applications | 240 |
| Screened Candidates | 160 |
| Shortlisted Candidates | 81 |
| Interviewed Candidates | 42 |
| Hired Candidates | 21 |
| Hiring Conversion Rate | 8.8% |
| Average Time to Hire | 38.8 |
| Employee Referral applications | 27 |
| Business Analyst applications | 42 |
| Job Board applications | 67 |

If a value differs, check the data types and the filter context first.

---

## 12. Publish and share

Only after the checks pass:

1. Save the `.pbix` file.
2. Select **Publish**.
3. Choose a workspace.
4. Set the report name:

```text
Recruitment Analytics – SQL & Power BI
```

5. Add a description:

```text
Synthetic demonstration dashboard for a recruitment analytics portfolio project. Not real customer data.
```

6. Test the published report in a browser.
7. Check the mobile layout in the Power BI mobile app or mobile view.

Publishing is optional. The portfolio can link to a screenshot and this guide without a public Power BI report.

---

## 13. What remains manual

These tasks need a person with Power BI Desktop:

1. Build the `.pbix` file.
2. Check the DAX measures in the actual model.
3. Format the visuals on the canvas.
4. Test slicers and cross-filtering.
5. Capture a final Power BI screenshot.
6. Publish to a workspace if a public or shareable report is wanted.
7. Replace the HTML prototype link with the Power BI report link, if one is published.

The portfolio currently shows an HTML prototype. It does not claim a completed Power BI report.
