-- ============================================================
-- Recruitment Analytics - SQL & Power BI
-- 01_schema.sql
-- Database: SQLite 3
-- Purpose: create a small star-style schema for synthetic
-- recruitment demonstration data.
-- ============================================================

PRAGMA foreign_keys = ON;

-- Drop dependent views first so the script is rerunnable.
DROP VIEW IF EXISTS v_time_to_hire_by_source;
DROP VIEW IF EXISTS v_time_to_hire_by_role;
DROP VIEW IF EXISTS v_status_distribution;
DROP VIEW IF EXISTS v_monthly_trend;
DROP VIEW IF EXISTS v_role_performance;
DROP VIEW IF EXISTS v_source_performance;
DROP VIEW IF EXISTS v_funnel;
DROP VIEW IF EXISTS v_kpi_summary;
DROP VIEW IF EXISTS v_data_quality_checks;
DROP VIEW IF EXISTS v_applications;

DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS recruitment_sources;
DROP TABLE IF EXISTS job_roles;
DROP TABLE IF EXISTS recruiters;

-- ------------------------------------------------------------
-- Dimension: recruiters
-- ------------------------------------------------------------
CREATE TABLE recruiters (
    recruiter_id    TEXT PRIMARY KEY,
    recruiter_name  TEXT NOT NULL,
    team            TEXT NOT NULL,
    location        TEXT NOT NULL
);

-- ------------------------------------------------------------
-- Dimension: job roles
-- ------------------------------------------------------------
CREATE TABLE job_roles (
    job_role_id  TEXT PRIMARY KEY,
    job_role     TEXT NOT NULL UNIQUE,
    department   TEXT NOT NULL
);

-- ------------------------------------------------------------
-- Dimension: recruitment sources
-- ------------------------------------------------------------
CREATE TABLE recruitment_sources (
    source_id    TEXT PRIMARY KEY,
    source_name  TEXT NOT NULL UNIQUE,
    source_type  TEXT NOT NULL
);

-- ------------------------------------------------------------
-- Fact: applications
-- One row per candidate application. The funnel columns must
-- stay consistent: a candidate cannot be shortlisted before
-- passing screening, interviewed before shortlisting, or hired
-- before an interview.
-- ------------------------------------------------------------
CREATE TABLE applications (
    candidate_id         TEXT PRIMARY KEY,
    application_date     TEXT NOT NULL CHECK (length(application_date) = 10),
    job_role_id          TEXT NOT NULL,
    source_id            TEXT NOT NULL,
    experience_level     TEXT NOT NULL CHECK (experience_level IN ('Entry', 'Mid', 'Senior')),
    screening_status     TEXT NOT NULL CHECK (screening_status IN ('Passed', 'Failed', 'Pending')),
    shortlisting_status  TEXT NOT NULL CHECK (shortlisting_status IN ('Shortlisted', 'Not Shortlisted')),
    interview_status     TEXT NOT NULL CHECK (interview_status IN ('Interviewed', 'Not Interviewed')),
    hiring_status        TEXT NOT NULL CHECK (hiring_status IN ('Hired', 'Not Hired')),
    time_to_hire_days    INTEGER CHECK (time_to_hire_days IS NULL OR time_to_hire_days BETWEEN 1 AND 180),
    recruiter_id         TEXT NOT NULL,
    FOREIGN KEY (job_role_id) REFERENCES job_roles(job_role_id),
    FOREIGN KEY (source_id) REFERENCES recruitment_sources(source_id),
    FOREIGN KEY (recruiter_id) REFERENCES recruiters(recruiter_id),
    CHECK (shortlisting_status <> 'Shortlisted' OR screening_status = 'Passed'),
    CHECK (interview_status <> 'Interviewed' OR shortlisting_status = 'Shortlisted'),
    CHECK (hiring_status <> 'Hired' OR interview_status = 'Interviewed'),
    CHECK (
        (hiring_status = 'Hired' AND time_to_hire_days IS NOT NULL)
        OR
        (hiring_status = 'Not Hired' AND time_to_hire_days IS NULL)
    )
);

CREATE INDEX idx_applications_date ON applications(application_date);
CREATE INDEX idx_applications_role ON applications(job_role_id);
CREATE INDEX idx_applications_source ON applications(source_id);
CREATE INDEX idx_applications_hiring ON applications(hiring_status);

-- ------------------------------------------------------------
-- Reporting view: readable flat application record
-- Use this view for beginner queries and CSV-style exports.
-- ------------------------------------------------------------
CREATE VIEW v_applications AS
SELECT
    a.candidate_id,
    a.application_date,
    jr.job_role,
    rs.source_name AS recruitment_source,
    a.experience_level,
    a.screening_status,
    a.shortlisting_status,
    a.interview_status,
    a.hiring_status,
    a.time_to_hire_days,
    a.recruiter_id,
    r.recruiter_name,
    jr.department,
    rs.source_type
FROM applications AS a
INNER JOIN job_roles AS jr ON jr.job_role_id = a.job_role_id
INNER JOIN recruitment_sources AS rs ON rs.source_id = a.source_id
INNER JOIN recruiters AS r ON r.recruiter_id = a.recruiter_id;
