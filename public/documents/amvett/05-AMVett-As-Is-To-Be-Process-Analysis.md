# AS-IS and TO-BE Process Analysis

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-PA-001 |
| Version | 1.0 |
| Status | Draft |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | Assumed traditional workflow and implemented AMVett workflow |
| Related documents | BRD, FRD, Stakeholder Analysis, User Stories, UAT Plan |

> **Important distinction.** The AS-IS workflow is a **conceptual baseline**. No client process was observed, timed, recorded or measured. The TO-BE workflow describes the **implemented product** and intended use. It is not a claim that every AMVett customer follows the same process, or that the TO-BE process has produced a measured improvement.

## 1. Purpose

This document compares the manual recruitment workflow with the workflow supported by AMVett. It shows where work moves, which steps remain human-owned, what the product records, and where control gaps remain.

The comparison is used to:

- test whether the product solves the stated business problem;
- identify handoffs and failure points;
- define UAT scenarios;
- avoid claiming benefits that have not been measured.

## 2. Method

| Item | Approach |
|---|---|
| AS-IS source | Assumed common practice for a small recruitment agency or in-house HR team. |
| TO-BE source | Implemented AMVett screens, routes, worker behaviour and Local Edition documentation. |
| Evidence level | Desk review. No client observation, interview or time study. |
| Notation | Numbered steps, actor labels, handoff arrows and control notes. |
| Validation | To be reviewed with a recruiter and administrator during UAT. |

## 3. AS-IS process

### 3.1 AS-IS narrative

1. **Role brief.** A hiring manager describes the role in an email, chat or document. The recruiter interprets the requirement.
2. **Resume intake.** Candidates send resumes by email, messaging apps or job boards. Files arrive in different formats and locations.
3. **Manual first pass.** The recruiter opens each file and decides whether the candidate is worth further review.
4. **Shortlist.** The recruiter records names in an email thread, a personal spreadsheet or a note.
5. **Screening.** The recruiter sends questions by email and collects replies in separate threads.
6. **Interview and tracker.** Interview notes and the final status are kept in another place, often a spreadsheet.

### 3.2 AS-IS diagram

![AS-IS traditional recruitment workflow](diagrams/as-is-recruitment.svg)

### 3.3 AS-IS pain points

| Area | Pain point | Effect on the team |
|---|---|---|
| Intake | Resumes arrive in different channels and formats. | Files are hard to find and easy to duplicate or lose. |
| First pass | A person must open and read each resume. | Repetitive effort competes with candidate contact and interview work. |
| Decision trail | Reasons for shortlisting live in email or memory. | A colleague cannot easily reconstruct why a candidate moved forward. |
| Screening | Questions and answers sit in separate threads. | The recruiter must manually connect answers to the candidate record. |
| Reporting | Status is rebuilt from several sources. | Handover and manager updates take longer than they should. |
| Data control | Resumes may be sent to third-party tools or stored in personal folders. | The agency has less control over where candidate data sits. |

### 3.4 AS-IS assumptions

- The agency receives a volume of resumes that makes manual review repetitive.
- More than one person may need to see the pipeline.
- The team already uses email, messaging or spreadsheets for some part of the process.
- The agency wants to keep candidate data under its own control.
- The agency does not have a single integrated recruitment system, or uses one that does not cover the full workflow.

These assumptions must be checked with real users. They are not measured facts.

## 4. TO-BE process

### 4.1 TO-BE narrative

1. **Create job.** The recruiter creates a job and pastes the job description. AMVett analyses it into a summary, required and preferred skills, minimum experience, education, certifications and job-specific criteria.
2. **Upload resumes.** The recruiter uploads a batch against the job. AMVett validates file type, size and count.
3. **Extract text.** The worker reads text-based documents or runs local OCR for scans and images. It extracts a structured candidate profile.
4. **Score.** The deterministic engine compares the profile with the job criteria and produces a 0–100 score with a category breakdown.
5. **Review.** The recruiter opens the ranked list, reviews the profile, resume, score reasons and gaps, and decides what to do.
6. **Screen.** The recruiter generates screening questions and a ready-to-send message, then sends it from their own email or WhatsApp.
7. **Answer.** The candidate opens a token link or replies directly. The recruiter records the answer or the candidate submits it through the link.
8. **Shortlist and record.** The recruiter records shortlisted, rejected or interview status. The dashboard updates. The recruiter can export CSV and the owner can back up the data.

### 4.2 TO-BE diagram

![TO-BE AMVett-supported recruitment workflow](diagrams/to-be-amvett.svg)

### 4.3 Actor responsibilities

| Step | Recruiter | AMVett | Candidate | Owner / administrator |
|---|---|---|---|---|
| Create job | Enters title and JD. | Analyses JD into criteria. | — | — |
| Upload resumes | Selects files. | Validates, stores and queues. | — | — |
| Extract and score | Monitors processing. | Extracts, OCRs and scores. | — | — |
| Review | Reads profile, resume and breakdown. | Shows ranked list and reasons. | — | — |
| Screen | Generates and sends message. | Generates questions and message. | Receives message. | — |
| Answer | Reviews or records answer. | Stores answer and updates status. | Answers or replies. | — |
| Shortlist | Chooses status. | Stores status and audit event. | — | — |
| Export / backup | Can export if licensed. | Produces CSV; backs up data. | — | Creates and restores backups. |

## 5. Step-by-step comparison

| # | AS-IS step | TO-BE step | Change | Product evidence |
|---|---|---|---|---|
| 1 | Role brief in email or chat. | Structured job with analysed criteria. | Requirement is captured once and reused for scoring. | Job create form, JD analysis fields. |
| 2 | Resumes arrive in mixed channels. | Batch upload against a job. | Intake is tied to a role. | Upload zone, resume records, applications. |
| 3 | Recruiter reads every file. | Worker extracts text and profile. | Repetitive reading is reduced; the recruiter still reviews. | Worker, extraction fields, OCR metadata. |
| 4 | No consistent first-pass ranking. | Deterministic match score with breakdown. | Candidates are ordered consistently against the same criteria. | Scoring engine, score badge, breakdown. |
| 5 | Shortlist in email or spreadsheet. | Status on the application. | Decision stays with the candidate and job. | Status control, audit event. |
| 6 | Screening by separate email thread. | Generated message and token answer page. | Questions are consistent; answers are stored against the candidate. | Screening panel, token route. |
| 7 | Status rebuilt from several sources. | Dashboard and job-level pipeline. | Current state is visible in one place. | Dashboard counts, candidate list. |
| 8 | Data in inboxes and personal folders. | Local database and resume storage. | Data location is controlled by the customer. | System page, local storage, backup. |

## 6. Human decision points

The TO-BE process deliberately keeps four decisions with the recruiter:

| Decision | Why it stays human | Product support |
|---|---|---|
| Is the extracted profile accurate enough? | Extraction can miss or misread details. | Original resume, extraction method, confidence, partial/failed state. |
| Is the candidate a good fit beyond the score? | A score cannot capture every relevant factor. | Breakdown, strengths, gaps, notes, resume preview. |
| Should the candidate be shortlisted, rejected or interviewed? | Hiring judgement and context sit with the recruiter. | Status control; no automatic rejection. |
| Is the screening answer acceptable? | Answers may be incomplete or need clarification. | Answer visible on the candidate record; recruiter can follow up. |

## 7. Handoffs and controls

| Handoff | From | To | Control |
|---|---|---|---|
| Job requirement | Hiring manager / recruiter | AMVett job record | Job description and analysed criteria are stored. |
| Resume file | Candidate / recruiter | AMVett storage | Type, size, count and storage checks. |
| Resume content | AMVett worker | Candidate profile | Extraction method, confidence and failure state. |
| Score | AMVett engine | Recruiter | Transparent breakdown and bias note. |
| Screening message | Recruiter | Candidate | Copy/download action; no false "sent" state. |
| Candidate answer | Candidate | Recruiter | Token link, one answer per question, answer stored on the application. |
| Shortlist decision | Recruiter | Pipeline | Status stored on the application and audit event recorded. |
| Backup | Owner | Local archive | Confirmation and safety copy before restore. |

## 8. Exception paths

| Exception | AS-IS handling | TO-BE handling |
|---|---|---|
| Unreadable resume | Recruiter guesses or asks for a new copy. | Processing fails honestly; error is visible; recruiter can request a clearer file. |
| Unsupported file | Recruiter converts or opens it manually. | File is rejected with a clear reason; valid files continue. |
| Too many files | Manual batch splitting. | Batch is rejected above 100 files; recruiter splits the batch. |
| File too large | Email or storage problem. | File is rejected above 10 MB. |
| Worker stopped | No visible state. | System page shows worker stopped; uploads stay queued. |
| Duplicate candidate | Depends on personal memory. | Each upload creates a new candidate; the recruiter must check for duplicates. This is a known limitation. |
| Candidate cannot open link | Recruiter sends questions by email. | Message includes a local-network caveat; candidate can reply directly. |
| Licence limit reached | No equivalent. | Clear block; existing data remains readable. |
| Restore overwrites data | Manual copy or loss. | Explicit confirmation and safety copy. |

## 9. Process measures

The following measures are proposed for a real pilot. No baseline or result is claimed.

| Measure | How it would be collected | Why it matters |
|---|---|---|
| Time from upload to reviewed shortlist | Timestamped UAT or pilot observation. | Tests whether the workflow reduces manual effort. |
| Percentage of resumes that extract successfully | Worker extraction status count. | Tests document coverage. |
| Percentage of failed scans | OCR and processing status. | Shows where source quality needs improvement. |
| Recruiter agreement with the score | Reviewer judgement on a sample. | Tests whether the ranking is useful. |
| Time to find a candidate's decision history | Observed task in UAT. | Tests whether the record is usable for handover. |
| Number of candidates who answer through the link | Screening status count. | Tests the answer path. |
| Support incidents per month | Support log. | Tests operational stability. |

These measures require real users and a real baseline. They are not reported as achieved.

## 10. Limitations

- The AS-IS process is an assumption, not an observed client workflow.
- The TO-BE process describes intended use; it is not a claim of universal adoption.
- No time, cost, quality or productivity improvement is measured.
- LAN access from a second physical computer has not been tested by the developer.
- A true power-loss reboot has not been tested end to end.
- Duplicate candidate detection is not implemented.
- The Local Edition does not send email; the recruiter must send the screening message.
- UAT has not been executed, so the workflow has not been user-accepted.

## 11. Review and sign-off

This is a template. No review is claimed.

| Reviewer | Role | Focus | Decision | Date |
|---|---|---|---|---|
|  | Recruiter | Daily workflow and decision points | Agreed / Changes requested |  |
|  | Owner | Data control, backup and access | Agreed / Changes requested |  |
|  | IT support | Installation, LAN and recovery | Agreed / Changes requested |  |
|  | UAT lead | Testability and coverage | Agreed / Changes requested |  |
