-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 04_basic_queries.sql
-- Purpose: beginner SELECT, WHERE and ORDER BY examples.
-- Each query answers one small business question.
-- ============================================================

-- Q1. What does one application record look like?
-- Business use: confirm the imported fields and status values.
SELECT
    candidate_id,
    application_date,
    job_role,
    recruitment_source,
    experience_level,
    screening_status,
    shortlisting_status,
    interview_status,
    hiring_status,
    time_to_hire_days,
    recruiter_id
FROM v_applications
ORDER BY application_date
LIMIT 10;

-- Q2. Which applications arrived in January 2025?
-- Business use: check the first month of the reporting period.
SELECT
    candidate_id,
    application_date,
    job_role,
    recruitment_source,
    hiring_status
FROM v_applications
WHERE application_date >= '2025-01-01'
  AND application_date < '2025-02-01'
ORDER BY application_date;

-- Q3. Which candidates came from Employee Referral?
-- Business use: inspect one source before comparing performance.
SELECT
    candidate_id,
    application_date,
    job_role,
    experience_level,
    shortlisting_status,
    hiring_status
FROM v_applications
WHERE recruitment_source = 'Employee Referral'
ORDER BY application_date DESC;

-- Q4. Which are the most recent applications?
-- Business use: review current pipeline activity.
SELECT
    candidate_id,
    application_date,
    job_role,
    recruitment_source,
    screening_status
FROM v_applications
ORDER BY application_date DESC
LIMIT 15;

-- Q5. Which candidates are shortlisted but not yet interviewed?
-- Business use: identify candidates waiting for interview scheduling.
SELECT
    candidate_id,
    application_date,
    job_role,
    recruitment_source,
    recruiter_id
FROM v_applications
WHERE shortlisting_status = 'Shortlisted'
  AND interview_status = 'Not Interviewed'
ORDER BY application_date;

-- Q6. Which Business Analyst applications passed screening?
-- Business use: inspect the qualified pipeline for one role.
SELECT
    candidate_id,
    application_date,
    recruitment_source,
    experience_level,
    screening_status
FROM v_applications
WHERE job_role = 'Business Analyst'
  AND screening_status = 'Passed'
ORDER BY application_date;

-- Q7. Which hires took longer than 40 days?
-- Business use: find slow hires for a process review.
SELECT
    candidate_id,
    application_date,
    job_role,
    recruitment_source,
    experience_level,
    time_to_hire_days
FROM v_applications
WHERE hiring_status = 'Hired'
  AND time_to_hire_days > 40
ORDER BY time_to_hire_days DESC;

-- Q8. Which roles and sources appear in the dataset?
-- Business use: confirm the categories used in the dashboard.
SELECT DISTINCT job_role
FROM v_applications
ORDER BY job_role;

SELECT DISTINCT recruitment_source
FROM v_applications
ORDER BY recruitment_source;
