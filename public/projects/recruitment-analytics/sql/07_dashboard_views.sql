-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 07_dashboard_views.sql
-- Purpose: reusable reporting views for a dashboard, Power BI
-- import or a spreadsheet export.
-- Run after 01_schema.sql and 02_seed_data.sql.
-- ============================================================

DROP VIEW IF EXISTS v_time_to_hire_by_source;
DROP VIEW IF EXISTS v_time_to_hire_by_role;
DROP VIEW IF EXISTS v_status_distribution;
DROP VIEW IF EXISTS v_monthly_trend;
DROP VIEW IF EXISTS v_role_performance;
DROP VIEW IF EXISTS v_source_performance;
DROP VIEW IF EXISTS v_funnel;
DROP VIEW IF EXISTS v_kpi_summary;

-- One-row KPI summary for card visuals.
CREATE VIEW v_kpi_summary AS
SELECT
    COUNT(*) AS total_applications,
    SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) AS screened_candidates,
    SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted_candidates,
    SUM(CASE WHEN interview_status = 'Interviewed' THEN 1 ELSE 0 END) AS interviewed_candidates,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired_candidates,
    ROUND(
        100.0 * SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS hiring_conversion_rate_pct,
    ROUND(AVG(time_to_hire_days), 1) AS average_time_to_hire_days,
    ROUND(
        100.0 * SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS screening_pass_rate_pct,
    ROUND(
        100.0 * SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END)
        / NULLIF(SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END), 0),
        1
    ) AS shortlist_rate_pct,
    ROUND(
        100.0 * SUM(CASE WHEN interview_status = 'Interviewed' THEN 1 ELSE 0 END)
        / NULLIF(SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END), 0),
        1
    ) AS interview_rate_pct
FROM applications;

-- Funnel stage table. Use with a bar or funnel visual.
CREATE VIEW v_funnel AS
WITH counts AS (
    SELECT
        COUNT(*) AS applications,
        SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) AS screened,
        SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted,
        SUM(CASE WHEN interview_status = 'Interviewed' THEN 1 ELSE 0 END) AS interviewed,
        SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired
    FROM applications
)
SELECT
    '1. Applications' AS stage,
    applications AS candidates,
    100.0 AS pct_of_applications,
    100.0 AS pct_of_previous_stage
FROM counts
UNION ALL
SELECT
    '2. Screened',
    screened,
    ROUND(100.0 * screened / NULLIF(applications, 0), 1),
    ROUND(100.0 * screened / NULLIF(applications, 0), 1)
FROM counts
UNION ALL
SELECT
    '3. Shortlisted',
    shortlisted,
    ROUND(100.0 * shortlisted / NULLIF(applications, 0), 1),
    ROUND(100.0 * shortlisted / NULLIF(screened, 0), 1)
FROM counts
UNION ALL
SELECT
    '4. Interviewed',
    interviewed,
    ROUND(100.0 * interviewed / NULLIF(applications, 0), 1),
    ROUND(100.0 * interviewed / NULLIF(shortlisted, 0), 1)
FROM counts
UNION ALL
SELECT
    '5. Hired',
    hired,
    ROUND(100.0 * hired / NULLIF(applications, 0), 1),
    ROUND(100.0 * hired / NULLIF(interviewed, 0), 1)
FROM counts;

-- Source scorecard: volume plus funnel conversion.
CREATE VIEW v_source_performance AS
SELECT
    rs.source_name AS recruitment_source,
    rs.source_type,
    COUNT(*) AS applications,
    SUM(CASE WHEN a.screening_status = 'Passed' THEN 1 ELSE 0 END) AS screened,
    SUM(CASE WHEN a.shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted,
    SUM(CASE WHEN a.interview_status = 'Interviewed' THEN 1 ELSE 0 END) AS interviewed,
    SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired,
    ROUND(
        100.0 * SUM(CASE WHEN a.screening_status = 'Passed' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS screening_rate_pct,
    ROUND(
        100.0 * SUM(CASE WHEN a.shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS shortlist_rate_pct,
    ROUND(
        100.0 * SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS hire_rate_pct,
    ROUND(AVG(a.time_to_hire_days), 1) AS average_time_to_hire_days
FROM applications AS a
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
GROUP BY rs.source_name, rs.source_type;

-- Role scorecard: demand and hiring output.
CREATE VIEW v_role_performance AS
SELECT
    jr.job_role,
    jr.department,
    COUNT(*) AS applications,
    SUM(CASE WHEN a.screening_status = 'Passed' THEN 1 ELSE 0 END) AS screened,
    SUM(CASE WHEN a.shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted,
    SUM(CASE WHEN a.interview_status = 'Interviewed' THEN 1 ELSE 0 END) AS interviewed,
    SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired,
    ROUND(
        100.0 * SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS hire_rate_pct,
    ROUND(AVG(a.time_to_hire_days), 1) AS average_time_to_hire_days
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
GROUP BY jr.job_role, jr.department;

-- Monthly trend for a line chart.
CREATE VIEW v_monthly_trend AS
SELECT
    STRFTIME('%Y-%m', application_date) AS application_month,
    COUNT(*) AS applications,
    SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) AS screened,
    SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired,
    ROUND(AVG(time_to_hire_days), 1) AS average_time_to_hire_days
FROM applications
GROUP BY STRFTIME('%Y-%m', application_date);

-- Stage status distribution. Useful for a stacked bar or donut.
CREATE VIEW v_status_distribution AS
SELECT 'Screening' AS funnel_stage, screening_status AS status, COUNT(*) AS candidates
FROM applications
GROUP BY screening_status
UNION ALL
SELECT 'Shortlisting', shortlisting_status, COUNT(*)
FROM applications
GROUP BY shortlisting_status
UNION ALL
SELECT 'Interview', interview_status, COUNT(*)
FROM applications
GROUP BY interview_status
UNION ALL
SELECT 'Hiring', hiring_status, COUNT(*)
FROM applications
GROUP BY hiring_status;

-- Time to hire by role.
CREATE VIEW v_time_to_hire_by_role AS
SELECT
    jr.job_role,
    COUNT(*) AS hires,
    ROUND(AVG(a.time_to_hire_days), 1) AS average_time_to_hire_days,
    MIN(a.time_to_hire_days) AS shortest_time_to_hire_days,
    MAX(a.time_to_hire_days) AS longest_time_to_hire_days
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
WHERE a.hiring_status = 'Hired'
GROUP BY jr.job_role;

-- Time to hire by source.
CREATE VIEW v_time_to_hire_by_source AS
SELECT
    rs.source_name AS recruitment_source,
    COUNT(*) AS hires,
    ROUND(AVG(a.time_to_hire_days), 1) AS average_time_to_hire_days
FROM applications AS a
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
WHERE a.hiring_status = 'Hired'
GROUP BY rs.source_name;

-- Quick verification queries.
SELECT * FROM v_kpi_summary;
SELECT * FROM v_funnel;
