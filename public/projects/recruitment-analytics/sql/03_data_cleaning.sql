-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 03_data_cleaning.sql
-- Purpose: validate and standardise the imported dataset.
-- The supplied CSV is already clean. These checks prove that
-- and provide a repeatable cleaning step for future imports.
-- Run after 01_schema.sql and 02_seed_data.sql.
-- ============================================================

PRAGMA foreign_keys = ON;

-- ------------------------------------------------------------
-- 1. Duplicate candidate IDs
-- Business question: is each candidate counted only once?
-- ------------------------------------------------------------
SELECT
    candidate_id,
    COUNT(*) AS duplicate_rows
FROM applications
GROUP BY candidate_id
HAVING COUNT(*) > 1;

-- ------------------------------------------------------------
-- 2. Missing required values
-- Business question: can every application enter the funnel?
-- ------------------------------------------------------------
SELECT
    candidate_id,
    application_date,
    job_role_id,
    source_id,
    recruiter_id
FROM applications
WHERE application_date IS NULL
   OR job_role_id IS NULL
   OR source_id IS NULL
   OR recruiter_id IS NULL
   OR experience_level IS NULL;

-- ------------------------------------------------------------
-- 3. Invalid screening values
-- Business question: are status values consistent?
-- ------------------------------------------------------------
SELECT candidate_id, screening_status
FROM applications
WHERE screening_status NOT IN ('Passed', 'Failed', 'Pending');

-- ------------------------------------------------------------
-- 4. Funnel logic errors
-- Business question: does any candidate skip a funnel stage?
-- ------------------------------------------------------------
SELECT
    candidate_id,
    screening_status,
    shortlisting_status,
    interview_status,
    hiring_status
FROM applications
WHERE (shortlisting_status = 'Shortlisted' AND screening_status <> 'Passed')
   OR (interview_status = 'Interviewed' AND shortlisting_status <> 'Shortlisted')
   OR (hiring_status = 'Hired' AND interview_status <> 'Interviewed');

-- ------------------------------------------------------------
-- 5. Time-to-hire errors
-- Business question: is time to hire present only for hires?
-- ------------------------------------------------------------
SELECT candidate_id, hiring_status, time_to_hire_days
FROM applications
WHERE (hiring_status = 'Hired' AND time_to_hire_days IS NULL)
   OR (hiring_status = 'Not Hired' AND time_to_hire_days IS NOT NULL)
   OR time_to_hire_days < 0;

-- ------------------------------------------------------------
-- 6. Orphan dimension keys
-- Business question: does every application link to a role,
-- source and recruiter?
-- ------------------------------------------------------------
SELECT a.candidate_id, a.job_role_id, a.source_id, a.recruiter_id
FROM applications AS a
LEFT JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
LEFT JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
LEFT JOIN recruiters AS r ON r.recruiter_id = a.recruiter_id
WHERE jr.job_role_id IS NULL
   OR rs.source_id IS NULL
   OR r.recruiter_id IS NULL;

-- ------------------------------------------------------------
-- 7. Standardise text values
-- These updates are safe to run many times. The supplied
-- extract has no extra spaces or mixed-case labels.
-- ------------------------------------------------------------
UPDATE applications
SET experience_level = TRIM(experience_level),
    screening_status = TRIM(screening_status),
    shortlisting_status = TRIM(shortlisting_status),
    interview_status = TRIM(interview_status),
    hiring_status = TRIM(hiring_status);

UPDATE applications
SET application_date = DATE(application_date)
WHERE application_date <> DATE(application_date);

-- ------------------------------------------------------------
-- 8. Remove exact duplicate candidate rows
-- Keep the first row for each candidate ID. This is a safety
-- step for future imports; the synthetic extract returns none.
-- ------------------------------------------------------------
DELETE FROM applications
WHERE rowid NOT IN (
    SELECT MIN(rowid)
    FROM applications
    GROUP BY candidate_id
);

-- ------------------------------------------------------------
-- 9. Reusable data-quality summary
-- ------------------------------------------------------------
DROP VIEW IF EXISTS v_data_quality_checks;
CREATE VIEW v_data_quality_checks AS
SELECT 'duplicate_candidate_ids' AS check_name,
       COUNT(*) AS issue_count
FROM (
    SELECT candidate_id
    FROM applications
    GROUP BY candidate_id
    HAVING COUNT(*) > 1
)
UNION ALL
SELECT 'invalid_funnel_rows', COUNT(*)
FROM applications
WHERE (shortlisting_status = 'Shortlisted' AND screening_status <> 'Passed')
   OR (interview_status = 'Interviewed' AND shortlisting_status <> 'Shortlisted')
   OR (hiring_status = 'Hired' AND interview_status <> 'Interviewed')
UNION ALL
SELECT 'hired_without_time_to_hire', COUNT(*)
FROM applications
WHERE hiring_status = 'Hired' AND time_to_hire_days IS NULL
UNION ALL
SELECT 'not_hired_with_time_to_hire', COUNT(*)
FROM applications
WHERE hiring_status = 'Not Hired' AND time_to_hire_days IS NOT NULL
UNION ALL
SELECT 'applications_outside_2025', COUNT(*)
FROM applications
WHERE application_date < '2025-01-01' OR application_date > '2025-12-31';

SELECT * FROM v_data_quality_checks;
