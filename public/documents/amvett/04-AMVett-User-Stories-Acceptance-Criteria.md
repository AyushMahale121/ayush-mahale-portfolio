# User Stories and Acceptance Criteria

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-US-001 |
| Version | 1.0 |
| Status | Completed documentation |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | Implemented product behaviour and the AMVett FRD |
| Related documents | BRD, FRD, Stakeholder Analysis, Process Analysis, UAT Plan |

> **Writing note.** Each story names the user, the capability and the business value. Each acceptance criterion is written as a testable Given/When/Then condition. The criteria describe expected behaviour; they are not claims that the behaviour has passed UAT.

## 1. Roles used in the stories

| Role | Description |
|---|---|
| Owner | The first administrator of the installation. Manages the company, team, licence and system. |
| Recruiter | A team member who creates jobs, uploads resumes, reviews candidates and shortlists. |
| Candidate | A person who receives a screening message and may answer through a token link. |
| System | The AMVett application, worker or licence check. Used only where no human actor is appropriate. |

## 2. Story map

| Epic | Stories | Outcome |
|---|---|---|
| Recruiter authentication and access | US-01 to US-04 | A trusted user reaches the right workspace with the right role. |
| Resume uploading | US-05 to US-07 | Resumes enter a job pipeline safely and visibly. |
| Resume extraction | US-08 to US-10 | The recruiter can see and judge extracted candidate data. |
| Candidate management | US-11 to US-15 | The recruiter can find, review, annotate and compare candidates. |
| AI-assisted screening | US-16 to US-20 | Job criteria, match scores and screening questions support a human decision. |
| Candidate shortlisting | US-21 to US-24 | The decision is recorded, visible and exportable. |

## 3. Recruiter authentication and access

### US-01 — First-run company setup

**As an** agency owner, **I want** to create my company and owner account on a new installation, **so that** my team has one private workspace with a known administrator.

**Priority:** Must  
**FRD:** FR-001, FR-002, FR-005

**Acceptance criteria**

```gherkin
Scenario: Create the first company and owner
Given no administrator exists on this installation
When I enter a company name, my name, a valid email and a password of at least 8 characters
Then the company and owner account are created
And I can sign in with those credentials
And the workspace opens on the dashboard

Scenario: Prevent a second company from being created
Given an administrator already exists
When I open the setup or registration page
Then I am redirected to the sign-in page
And no second company is created
```

### US-02 — Recruiter sign-in

**As a** recruiter, **I want** to sign in with my work email and password, **so that** I can reach the candidate pipeline without sharing another person's account.

**Priority:** Must  
**FRD:** FR-003, FR-004, FR-006

**Acceptance criteria**

```gherkin
Scenario: Successful sign-in
Given I have an active account
When I enter the correct email and password
Then a signed session is created
And I am taken to the dashboard or the page I originally requested

Scenario: Reject invalid credentials
Given I enter an unknown email or a wrong password
When I submit the sign-in form
Then I see a generic "Invalid email or password" message
And no session is created

Scenario: Reject a disabled account
Given my account is inactive
When I enter my correct email and password
Then sign-in is refused
And no workspace data is shown
```

### US-03 — Owner adds a team member

**As an** owner, **I want** to add a recruiter or another owner, **so that** the team can work in the product with separate logins and roles.

**Priority:** Must  
**FRD:** FR-009, FR-010

**Acceptance criteria**

```gherkin
Scenario: Add a recruiter within the seat limit
Given I am signed in as an owner
And the licence has at least one free user seat
When I enter a name, a unique email and the recruiter role
Then the account is created
And the new user can sign in

Scenario: Block a new user when seats are full
Given every licence seat is in use
When I try to add another user
Then the account is not created
And I see a message that explains the licence seat limit
```

### US-04 — Access boundary

**As an** owner, **I want** recruiter accounts to be unable to open licence and system administration, **so that** sensitive installation controls stay with authorised administrators.

**Priority:** Must  
**FRD:** FR-007, FR-008; NFR-002, NFR-004

**Acceptance criteria**

```gherkin
Scenario: Recruiter cannot open the system page
Given I am signed in as a recruiter
When I request the system or licence administration page
Then I am redirected away from the page
And no licence or system controls are shown

Scenario: Signed-out visitor cannot read candidate data
Given I am not signed in
When I request a candidate, resume or job record
Then I am redirected to sign-in or receive an access denial
And no candidate personal data is returned
```

## 4. Resume uploading

### US-05 — Upload a batch of resumes

**As a** recruiter, **I want** to upload several resumes against one job, **so that** I can process a candidate batch without filing each file by hand.

**Priority:** Must  
**FRD:** FR-017 to FR-021, FR-023 to FR-025

**Acceptance criteria**

```gherkin
Scenario: Upload valid files
Given I am signed in and a job exists
And I select PDF, DOCX, TXT, MD or image files within the limits
When I upload the files against the job
Then each valid file creates a candidate, a resume record and an application
And each application starts with status NEW and processing status QUEUED
And a background batch is queued

Scenario: Enforce the batch count
Given I select more than 100 files
When I upload the batch
Then the batch is rejected before storage
And I see the maximum-files message
```

### US-06 — See processing progress

**As a** recruiter, **I want** to see whether uploaded resumes are queued, processing, completed or failed, **so that** I do not assume a candidate is ready when the file has not been read.

**Priority:** Must  
**FRD:** FR-024, FR-025, FR-030, FR-031

**Acceptance criteria**

```gherkin
Scenario: Show queued and completed states
Given a batch has been accepted
When I open the job candidate list
Then I can see processing state for the batch
And the progress display updates until completed or failed

Scenario: Show a failed state
Given a resume cannot be processed
When the worker exhausts its retry attempts
Then the application is marked FAILED
And the processing error is visible to the recruiter
```

### US-07 — Handle an invalid file

**As a** recruiter, **I want** a clear per-file error for an unsupported or oversized file, **so that** one bad file does not block the rest of the batch.

**Priority:** Must  
**FRD:** FR-019 to FR-022

**Acceptance criteria**

```gherkin
Scenario: Reject an unsupported file type
Given I select one unsupported file and one valid PDF
When I upload the batch
Then the unsupported file is rejected with a clear reason
And the valid PDF is still accepted and queued

Scenario: Reject a file over 10 MB
Given I select a file larger than 10 MB
When I upload the batch
Then that file is rejected with a size message
And no resume record is created for it

Scenario: Reject an empty file
Given I select a zero-byte file
When I upload the batch
Then that file is rejected as empty
And no candidate record is created for it
```

## 5. Resume extraction

### US-08 — Review the extracted candidate profile

**As a** recruiter, **I want** to see the details extracted from a resume, **so that** I can verify what the system understood before I rely on it.

**Priority:** Must  
**FRD:** FR-028, FR-044

**Acceptance criteria**

```gherkin
Scenario: Show extracted fields
Given a readable resume has completed processing
When I open the candidate record
Then I can see name, contact details, experience, education, skills, certifications, companies, projects and summary where present
And fields that were not found are shown as not stated rather than invented

Scenario: Keep the original file available
Given a candidate has a resume on file
When I open the candidate record
Then I can preview or open the original resume
```

### US-09 — See how the resume was read

**As a** recruiter, **I want** to see whether the resume was read as text or with OCR, and how confident the extraction is, **so that** I can judge whether to trust a thin or unusual profile.

**Priority:** Must  
**FRD:** FR-029

**Acceptance criteria**

```gherkin
Scenario: Show extraction method and confidence
Given a resume has been processed
When I open the extraction details
Then I can see the extraction method
And the extraction confidence and name confidence when available
And whether OCR was used and how many attempts were made
And whether the extraction was full or partial
```

### US-10 — Handle an unreadable resume

**As a** recruiter, **I want** an unreadable resume to fail honestly, **so that** I do not mistake an empty parse for a weak candidate.

**Priority:** Must  
**FRD:** FR-030, FR-031

**Acceptance criteria**

```gherkin
Scenario: Mark an unreadable resume as failed
Given a resume has no usable text and OCR cannot recover enough content
When processing finishes
Then the application is marked FAILED
And the candidate is not presented as successfully extracted
And the error is visible on the candidate record
```

## 6. Candidate management

### US-11 — Find a candidate

**As a** recruiter, **I want** to search, filter and sort the candidate list, **so that** I can reach the right person without scrolling through the whole pool.

**Priority:** Must  
**FRD:** FR-040 to FR-043

**Acceptance criteria**

```gherkin
Scenario: Search by candidate detail
Given a job has candidates
When I search by name, email, skill or company
Then the list shows matching candidates
And the result count reflects the filter

Scenario: Filter and sort
Given a job has candidates with different scores and statuses
When I choose a status, a minimum score and a sort order
Then the list shows only matching candidates in the chosen order
And pagination remains usable
```

### US-12 — Open a candidate record

**As a** recruiter, **I want** one candidate page with the profile, resume, score and screening, **so that** I can review a person without switching between tools.

**Priority:** Must  
**FRD:** FR-044

**Acceptance criteria**

```gherkin
Scenario: Show the complete candidate view
Given a processed candidate exists
When I open the candidate record
Then I can see the extracted profile
And the resume preview
And the score breakdown
And the screening panel
And the recruiter notes
```

### US-13 — Add a private note

**As a** recruiter, **I want** to add a note to a candidate application, **so that** the reason for my decision is kept with the candidate.

**Priority:** Should  
**FRD:** FR-046

**Acceptance criteria**

```gherkin
Scenario: Add a note
Given I am on a candidate record
When I add a non-empty note
Then the note is stored against the application
And it shows my name and the time it was added

Scenario: Reject an empty note
Given the note field is empty
When I try to add it
Then no note is created
```

### US-14 — Compare candidates

**As a** recruiter, **I want** to compare up to five candidates side by side, **so that** I can make a consistent shortlist decision.

**Priority:** Should  
**FRD:** FR-045

**Acceptance criteria**

```gherkin
Scenario: Compare selected candidates
Given I select two to five candidates
When I open the comparison view
Then I can see their overall scores and category scores side by side
And the strongest candidate is shown first

Scenario: Prevent an invalid comparison
Given I select fewer than two candidates
When I try to compare
Then the comparison is not shown
And I am told to select at least two candidates
```

### US-15 — Delete a resume

**As an** owner or recruiter, **I want** to delete a candidate's resume after an explicit confirmation, **so that** I can remove personal data when it is no longer needed.

**Priority:** Should  
**FRD:** FR-047, FR-048

**Acceptance criteria**

```gherkin
Scenario: Delete a resume with one application
Given a candidate has one application
When I confirm deletion of the resume
Then the file and resume record are deleted
And the candidate and related application records are deleted

Scenario: Delete a resume with multiple applications
Given a candidate has more than one application
When I confirm deletion of the resume
Then the file and resume record are deleted
And the extracted profile is reset
And the other applications remain
```

## 7. AI-assisted screening

> **Terminology.** In AMVett, "AI-assisted screening" means the combination of AI-assisted job analysis and profile extraction, a deterministic match score, and AI-generated screening questions. The match score itself is not produced by a language model.

### US-16 — Analyse a job description

**As a** recruiter, **I want** the job description turned into structured criteria, **so that** every candidate is compared against the same requirements.

**Priority:** Must  
**FRD:** FR-011 to FR-015

**Acceptance criteria**

```gherkin
Scenario: Create a job and analyse the description
Given I am signed in as a recruiter
When I enter a title and a job description of at least 50 characters
Then the job is created
And I can see a summary, required skills, preferred skills, minimum experience, education, certifications and any job-specific criteria

Scenario: Reject an incomplete job
Given the job description is shorter than 50 characters
When I try to create the job
Then the job is not created
And I see a validation message
```

### US-17 — See a match score

**As a** recruiter, **I want** each processed candidate to receive a consistent match score, **so that** I can prioritise review without skipping anyone.

**Priority:** Must  
**FRD:** FR-033 to FR-036

**Acceptance criteria**

```gherkin
Scenario: Score a processed candidate
Given a job has structured criteria
And a candidate profile has been extracted
When processing completes
Then the candidate receives a score from 0 to 100
And the score uses the fixed category weights
And the same inputs produce the same score

Scenario: Exclude identity fields
Given two profiles have the same skills, experience, education, certifications and projects
But different names, email addresses or phone numbers
When both are scored against the same job
Then the scores are identical
```

### US-18 — Review the score breakdown

**As a** recruiter, **I want** to see why a candidate received a score, **so that** I can decide whether the ranking is useful and explain my decision.

**Priority:** Must  
**FRD:** FR-037 to FR-039

**Acceptance criteria**

```gherkin
Scenario: Show the breakdown
Given a scored candidate exists
When I open the candidate record
Then I can see the total score
And each category score and weight
And the reason for each category
And matched and missing items
And strengths, gaps, summary and bias note

Scenario: Show a neutral category
Given a job does not specify a requirement for one category
When the candidate is scored
Then that category shows a neutral score and a reason
```

### US-19 — Generate a screening message

**As a** recruiter, **I want** AMVett to write screening questions and a ready-to-send message, **so that** I can contact candidates consistently without an email server.

**Priority:** Must  
**FRD:** FR-049 to FR-054

**Acceptance criteria**

```gherkin
Scenario: Generate questions and a message
Given a candidate application exists
When I generate the screening message
Then the product creates the configured number of questions
And each question has a unique token and READY status
And I can copy the message or download it as a text file

Scenario: Never claim delivery
Given the message has been generated
When I view the screening panel
Then the product does not say the message was sent or delivered
And it explains that I must send the message myself
```

### US-20 — Candidate answers a question

**As a** candidate, **I want** to open a unique link and answer one screening question, **so that** the recruiter receives my response without an account or portal login.

**Priority:** Should  
**FRD:** FR-055 to FR-058

**Acceptance criteria**

```gherkin
Scenario: Submit an answer
Given I have a valid screening link
When I open the link and submit a non-empty answer
Then my answer is stored against the question
And I see a confirmation

Scenario: Block a second answer
Given I have already answered this question
When I open the link again and try to submit
Then the second answer is rejected
And I am told the question has already been answered

Scenario: Mark screening complete
Given an application has several questions
When I answer the last unanswered question
Then the application screening status becomes ANSWERED
```

## 8. Candidate shortlisting

### US-21 — Shortlist a candidate

**As a** recruiter, **I want** to mark a candidate as shortlisted, **so that** the pipeline shows my decision and the candidate moves to the next step.

**Priority:** Must  
**FRD:** FR-040, FR-045, FR-069

**Acceptance criteria**

```gherkin
Scenario: Record a shortlist decision
Given a candidate has been reviewed for a job
When I set the status to SHORTLISTED
Then the status is stored on the application
And the candidate list shows the new status
And an audit event is recorded
And no other candidate's status changes
```

### US-22 — Record reject or interview

**As a** recruiter, **I want** to record rejected and interview states, **so that** the pipeline reflects the real stage of each candidate.

**Priority:** Must  
**FRD:** FR-040, FR-069

**Acceptance criteria**

```gherkin
Scenario: Record rejection
Given a candidate has been reviewed
When I set the status to REJECTED
Then the application status is REJECTED
And the dashboard count reflects the change

Scenario: Record interview
Given a shortlisted candidate is ready for interview
When I set the status to INTERVIEW
Then the application status is INTERVIEW
And the candidate is counted with shortlisted candidates in the dashboard summary
```

### US-23 — See the pipeline summary

**As an** owner or recruiter, **I want** a dashboard summary of active jobs and candidate states, **so that** I can see the workload and progress at a glance.

**Priority:** Should  
**FRD:** FR-040, FR-069

**Acceptance criteria**

```gherkin
Scenario: Show pipeline counts
Given jobs and applications exist
When I open the dashboard
Then I can see active jobs, total candidates, shortlisted plus interview, and rejected counts
And I can see counts for each pipeline stage
```

### US-24 — Export candidate data

**As an** owner or recruiter, **I want** to export the candidate and score data to CSV, **so that** I can review or share the shortlist outside the product.

**Priority:** Should  
**FRD:** FR-060, FR-061

**Acceptance criteria**

```gherkin
Scenario: Export when licensed
Given my licence includes advanced reporting
And a job has candidates
When I export the job
Then a CSV file downloads
And it includes rank, candidate details, score, status, screening, processing and category scores

Scenario: Block export when not licensed
Given my licence does not include advanced reporting
When I request the export
Then the export is refused
And I see a clear licence message
And existing candidate data remains readable
```

## 9. Definition of Ready

A story is ready for build when:

- the user role and business value are clear;
- the relevant FRD requirement IDs are linked;
- acceptance criteria are written and testable;
- the data and permission boundary is known;
- error and empty states are described;
- the story does not rely on an unverified assumption;
- UAT coverage is identified.

## 10. Definition of Done

A story is done when:

- the behaviour matches its acceptance criteria;
- role and tenant access are enforced;
- error states are handled without exposing stack traces;
- the change is covered by an appropriate automated or manual check;
- the UAT case is updated with an actual result when executed;
- documentation is updated if the behaviour changed;
- no customer, financial or performance outcome is claimed without evidence.

## 11. Traceability

| Story group | FRD requirements | UAT cases |
|---|---|---|
| US-01 to US-04 | FR-001 to FR-010 | UAT-TC-001 to UAT-TC-005, UAT-TC-029 |
| US-05 to US-07 | FR-017 to FR-022 | UAT-TC-008 to UAT-TC-013 |
| US-08 to US-10 | FR-028 to FR-031 | UAT-TC-015 to UAT-TC-017 |
| US-11 to US-15 | FR-040 to FR-048 | UAT-TC-020 |
| US-16 to US-20 | FR-011 to FR-015, FR-033 to FR-039, FR-049 to FR-058 | UAT-TC-006, UAT-TC-018, UAT-TC-019, UAT-TC-023 to UAT-TC-025 |
| US-21 to US-24 | FR-040, FR-045, FR-060, FR-061, FR-069 | UAT-TC-021, UAT-TC-022, UAT-TC-026 |

## 12. Out-of-scope stories

The following stories are not part of this release and must not be implied by the portfolio:

- automatic rejection based on score;
- automatic interview scheduling;
- email delivery from AMVett Local;
- candidate account creation;
- job-board publishing;
- offer-letter generation;
- payroll or onboarding;
- cloud sync;
- measured AI accuracy improvement;
- measured time or cost savings.
