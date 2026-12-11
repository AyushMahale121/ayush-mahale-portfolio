# Data Dictionary — Recruitment Analytics

**Dataset:** `recruitment-data-synthetic.csv`  
**Rows:** 240 applications  
**Period:** 1 January 2025 to 31 December 2025  
**Grain:** one row per candidate application  
**Primary key:** `candidate_id`

> **Synthetic data notice.** This dataset is synthetic demonstration data. It does not describe AMVett customers, real candidates, real recruiters or a real employer. It was generated to practise SQL, KPI design and dashboard planning.

---

## 1. Fields

| Field | Type | Allowed values | Description |
|---|---|---|---|
| `candidate_id` | Text | `C001` to `C240` | Unique candidate application ID. |
| `application_date` | Date | `YYYY-MM-DD`, 2025 | Date the application was received. |
| `job_role` | Text | Software Engineer, Data Analyst, Business Analyst, HR Coordinator, Sales Executive | Role applied for. |
| `recruitment_source` | Text | LinkedIn, Job Board, Company Website, Employee Referral, Campus Drive, Recruitment Agency | Channel that produced the application. |
| `experience_level` | Text | Entry, Mid, Senior | Candidate experience band. |
| `screening_status` | Text | Passed, Failed, Pending | Result of the initial screening step. |
| `shortlisting_status` | Text | Shortlisted, Not Shortlisted | Whether the candidate reached the shortlist. |
| `interview_status` | Text | Interviewed, Not Interviewed | Whether the candidate attended an interview. |
| `hiring_status` | Text | Hired, Not Hired | Final outcome in this extract. |
| `time_to_hire_days` | Integer | 14–58 or blank | Days from application to hire. Present only for hired candidates. |
| `recruiter_id` | Text | R01–R06 | Recruiter who owned the application. |

---

## 2. Funnel rules

The statuses are sequential:

```text
Application
    → Screening: Passed / Failed / Pending
        → Shortlisted (only if screening = Passed)
            → Interviewed (only if shortlisted)
                → Hired (only if interviewed)
```

A candidate with `screening_status = Failed` or `Pending` is not counted as screened. A candidate who is not shortlisted cannot be interviewed. A candidate who is not interviewed cannot be hired.

`time_to_hire_days` is blank for every record that is not hired.

---

## 3. Dimensions in the SQL project

### `recruiters`

| Field | Description |
|---|---|
| `recruiter_id` | Key used in `applications`. |
| `recruiter_name` | Fictional display name. |
| `team` | Team the recruiter belongs to. |
| `location` | Fictional office or remote location. |

### `job_roles`

| Field | Description |
|---|---|
| `job_role_id` | Key used in `applications`. |
| `job_role` | Role name. |
| `department` | Department that owns the role. |

### `recruitment_sources`

| Field | Description |
|---|---|
| `source_id` | Key used in `applications`. |
| `source_name` | Source name. |
| `source_type` | Channel group such as referral, agency or owned channel. |

---

## 4. Data quality rules

| Rule | Expected result |
|---|---|
| Candidate IDs are unique | 240 distinct IDs |
| Required fields are not null | 0 nulls |
| Application dates are inside 2025 | 0 outside the period |
| Shortlisted implies screened | 0 violations |
| Interviewed implies shortlisted | 0 violations |
| Hired implies interviewed | 0 violations |
| Hired implies time to hire | 0 missing |
| Not hired implies no time to hire | 0 unexpected values |

The SQL file `sql/03_data_cleaning.sql` checks these rules and returns a summary.

---

## 5. Derived fields for reporting

| Derived field | Definition |
|---|---|
| Application month | `STRFTIME('%Y-%m', application_date)` |
| Screening pass rate | Passed screening ÷ all applications |
| Shortlist rate | Shortlisted ÷ all applications, or ÷ screened candidates |
| Interview rate | Interviewed ÷ shortlisted candidates |
| Hiring conversion rate | Hired ÷ all applications |
| Average time to hire | Average `time_to_hire_days` over hired candidates only |
| Source hire rate | Hires from a source ÷ applications from that source |

---

## 6. Known limitations

- The dataset has no salary, cost, offer, placement fee, client or vacancy-count fields.
- The dataset has no demographic fields, so it cannot support fairness testing.
- The dataset has no reason codes for rejection or withdrawal.
- The dataset does not identify duplicate candidates across applications. Each row is treated as one unique applicant.
- The data is deliberately shaped for a teaching example. It is not a random sample of a real labour market.

---

## 7. Suggested additions for a real project

1. Vacancy ID and vacancy open date.
2. Source cost and recruiter time cost.
3. Offer date, acceptance date and start date.
4. Rejection reason and withdrawal reason.
5. Hiring manager and department feedback.
6. Candidate consent and data-retention flags.
7. A quality review of source-system definitions with the recruitment team.
