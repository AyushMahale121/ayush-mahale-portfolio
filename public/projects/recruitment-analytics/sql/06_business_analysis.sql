-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 06_business_analysis.sql
-- Purpose: answer the eight core business questions.
-- All results come from the synthetic demonstration dataset.
-- ============================================================

-- ------------------------------------------------------------
-- Q1. How many candidates applied?
-- Business question: what is the total application volume?
-- ------------------------------------------------------------
SELECT COUNT(*) AS total_applications
FROM applications;

-- ------------------------------------------------------------
-- Q2. Which recruitment source generated the most candidates?
-- Business question: where does application volume come from?
-- ------------------------------------------------------------
SELECT
    rs.source_name AS recruitment_source,
    COUNT(*) AS applications
FROM applications AS a
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
GROUP BY rs.source_name
ORDER BY applications DESC, recruitment_source;

-- ------------------------------------------------------------
-- Q3. What percentage of candidates passed screening?
-- Business question: how much of the intake is qualified enough
-- to enter shortlisting?
-- Note: the denominator includes pending candidates.
-- ------------------------------------------------------------
SELECT
    COUNT(*) AS total_applications,
    SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) AS passed_screening,
    SUM(CASE WHEN screening_status = 'Pending' THEN 1 ELSE 0 END) AS pending_screening,
    ROUND(
        100.0 * SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS screening_pass_rate_pct
FROM applications;

-- ------------------------------------------------------------
-- Q4. What percentage of candidates were shortlisted?
-- Business question: how many applications reach the shortlist?
-- The second rate shows shortlist conversion from screened
-- candidates only, which is more useful for a funnel review.
-- ------------------------------------------------------------
SELECT
    COUNT(*) AS total_applications,
    SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) AS shortlisted,
    ROUND(
        100.0 * SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS shortlisted_pct_of_applications,
    ROUND(
        100.0 * SUM(CASE WHEN shortlisting_status = 'Shortlisted' THEN 1 ELSE 0 END)
        / NULLIF(SUM(CASE WHEN screening_status = 'Passed' THEN 1 ELSE 0 END), 0),
        1
    ) AS shortlisted_pct_of_screened
FROM applications;

-- ------------------------------------------------------------
-- Q5. Which job role received the most applications?
-- Business question: where is candidate demand concentrated?
-- ------------------------------------------------------------
SELECT
    jr.job_role,
    jr.department,
    COUNT(*) AS applications,
    SUM(CASE WHEN a.hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
GROUP BY jr.job_role, jr.department
ORDER BY applications DESC, job_role;

-- ------------------------------------------------------------
-- Q6. What is the overall hiring conversion rate?
-- Business question: how many applications become hires?
-- ------------------------------------------------------------
SELECT
    COUNT(*) AS total_applications,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hired,
    ROUND(
        100.0 * SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) / COUNT(*),
        1
    ) AS hiring_conversion_rate_pct
FROM applications;

-- ------------------------------------------------------------
-- Q7. What is the average time to hire?
-- Business question: how long does a successful hire take?
-- Only hired candidates have a time-to-hire value.
-- ------------------------------------------------------------
SELECT
    COUNT(*) AS hires_with_time_to_hire,
    ROUND(AVG(time_to_hire_days), 1) AS average_time_to_hire_days,
    MIN(time_to_hire_days) AS shortest_time_to_hire_days,
    MAX(time_to_hire_days) AS longest_time_to_hire_days
FROM applications
WHERE hiring_status = 'Hired';

-- ------------------------------------------------------------
-- Q8. Which recruitment sources perform best?
-- Business question: which sources produce hires efficiently,
-- not just high application volume?
-- Small samples are shown next to the rates so a manager does not
-- read a rate without its base.
-- ------------------------------------------------------------
SELECT
    rs.source_name AS recruitment_source,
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
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
GROUP BY rs.source_name
HAVING COUNT(*) >= 10
ORDER BY hire_rate_pct DESC, applications DESC;

-- ------------------------------------------------------------
-- Bonus 1. Funnel counts in one result set
-- Business question: where does the largest drop occur?
-- ------------------------------------------------------------
SELECT 'Applications' AS stage, COUNT(*) AS candidates FROM applications
UNION ALL
SELECT 'Screened', COUNT(*) FROM applications WHERE screening_status = 'Passed'
UNION ALL
SELECT 'Shortlisted', COUNT(*) FROM applications WHERE shortlisting_status = 'Shortlisted'
UNION ALL
SELECT 'Interviewed', COUNT(*) FROM applications WHERE interview_status = 'Interviewed'
UNION ALL
SELECT 'Hired', COUNT(*) FROM applications WHERE hiring_status = 'Hired';

-- ------------------------------------------------------------
-- Bonus 2. Monthly application and hiring trend
-- Business question: when does demand rise or fall?
-- ------------------------------------------------------------
SELECT
    STRFTIME('%Y-%m', application_date) AS application_month,
    COUNT(*) AS applications,
    SUM(CASE WHEN hiring_status = 'Hired' THEN 1 ELSE 0 END) AS hires
FROM applications
GROUP BY STRFTIME('%Y-%m', application_date)
ORDER BY application_month;
