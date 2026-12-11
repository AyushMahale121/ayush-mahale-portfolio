-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 05_aggregations_joins.sql
-- Purpose: GROUP BY, aggregate functions, CASE and JOIN
-- examples for recruitment reporting.
-- ============================================================

-- Q1. How many applications came from each source?
-- Business use: compare volume across acquisition channels.
SELECT
    rs.source_name AS recruitment_source,
    rs.source_type,
    COUNT(*) AS applications
FROM applications AS a
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
GROUP BY rs.source_name, rs.source_type
ORDER BY applications DESC;

-- Q2. How many applications and hires did each job role get?
-- Business use: compare demand and hiring output by role.
SELECT
    jr.job_role,
    jr.department,
    COUNT(*) AS applications,
    SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
GROUP BY jr.job_role, jr.department
ORDER BY applications DESC;

-- Q3. What is the workload and average time to hire by recruiter?
-- Business use: review workload balance. The sample is small, so
-- this is a planning view, not a performance rating.
SELECT
    r.recruiter_id,
    r.recruiter_name,
    r.team,
    COUNT(*) AS applications,
    SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires,
    ROUND(AVG(a.time_to_hire_days), 1) AS average_time_to_hire_days
FROM applications AS a
INNER JOIN recruiters AS r ON r.recruiter_id = a.recruiter_id
GROUP BY r.recruiter_id, r.recruiter_name, r.team
ORDER BY applications DESC;

-- Q4. How many applications arrived each month?
-- Business use: spot seasonal demand and plan recruiter capacity.
SELECT
    STRFTIME('%Y-%m', application_date) AS application_month,
    COUNT(*) AS applications,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires
FROM applications
GROUP BY STRFTIME('%Y-%m', application_date)
ORDER BY application_month;

-- Q5. What is the status distribution at each funnel stage?
-- Business use: see where candidates collect or drop out.
SELECT
    'Screening' AS funnel_stage,
    screening_status AS status,
    COUNT(*) AS candidates
FROM applications
GROUP BY screening_status
UNION ALL
SELECT
    'Shortlisting',
    shortlisting_status,
    COUNT(*)
FROM applications
GROUP BY shortlisting_status
UNION ALL
SELECT
    'Interview',
    interview_status,
    COUNT(*)
FROM applications
GROUP BY interview_status
UNION ALL
SELECT
    'Hiring',
    hiring_status,
    COUNT(*)
FROM applications
GROUP BY hiring_status;

-- Q6. Does experience level change the hire rate?
-- Business use: check whether the pipeline favours one level.
SELECT
    experience_level,
    COUNT(*) AS applications,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires,
    ROUND(
        100.0 * SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS hire_rate_pct,
    CASE
        WHEN experience_level = 'Entry' THEN 'Early career'
        WHEN experience_level = 'Mid' THEN 'Experienced'
        ELSE 'Senior'
    END AS experience_band
FROM applications
GROUP BY experience_level
ORDER BY applications DESC;

-- Q7. What does the joined application record contain?
-- Business use: one readable row for a dashboard export or review.
SELECT
    a.candidate_id,
    a.application_date,
    jr.job_role,
    jr.department,
    rs.source_name AS recruitment_source,
    a.experience_level,
    a.screening_status,
    a.shortlisting_status,
    a.interview_status,
    a.hiring_status,
    a.time_to_hire_days,
    r.recruiter_name
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
INNER JOIN recruiters AS r ON r.recruiter_id = a.recruiter_id
ORDER BY a.application_date DESC
LIMIT 20;

-- Q8. Which sources have more than 25 applications?
-- Business use: separate high-volume channels from niche channels.
SELECT
    rs.source_name,
    COUNT(a.candidate_id) AS applications
FROM recruitment_sources AS rs
LEFT JOIN applications AS a ON a.source_id = rs.source_id
GROUP BY rs.source_name
HAVING COUNT(a.candidate_id) > 25
ORDER BY applications DESC;
