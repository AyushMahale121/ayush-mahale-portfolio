# Missing information and assets

Everything below is still outstanding or marked "being finalised" because it
must come from Ayush. No contact detail or metric has been invented.

## Still to confirm

| # | Item | Where it goes | Current state |
|---|---|---|---|
| 1 | **Excel proficiency level** | `src/data/skills.js` → Data Analytics → Microsoft Excel | Currently `confirm` / "To confirm", exactly as requested. Change to `learning`, `developing` or `applied` once decided. |
| 2 | **UAT execution evidence** | `public/documents/amvett/06-AMVett-UAT-Test-Plan-and-Test-Cases.md` → actual result and status columns | All 30 cases are `Not Run` and every actual-result field is blank. Do not mark a case passed until it has been executed. |
| 3 | **Power BI Desktop report** | `public/projects/recruitment-analytics/` and `/work/recruitment-analytics` | Only an HTML prototype and specification exist. Build and test the `.pbix`, then replace the prototype link if a real report is published. |

**Supplied.** The live site is https://ayush-portfolio-ba.pages.dev. The CV is at
`public/Ayush-Mahale-CV.pdf`. The verified email
`ayushmahale121@gmail.com`, phone `+91 9545764343`, LinkedIn profile
`linkedin.com/in/ayushmahale2003` and GitHub account `github.com/AyushMahale121`
are published in the contact section and footer. There are no remaining contact
placeholders. Replace the CV at the same path to update the download.

## Decisions worth confirming

- **AMVett external links** — the case study intentionally links to no live
  demo, repository or screenshot because none was supplied and a private
  deployment should not be exposed. If a public screenshot or demo exists, send
  it and the Solution Overview section can include it.
- **AMVett timeline wording** — currently "Independent project · ongoing".
  Confirm or replace with a truthful timeframe.
- **Location disclosure** — the site says "Based in India" only. No city, phone
  number or full address is published. Confirm that is the intended level of
  detail.
- **Photograph** — the supplied portrait is used as the rounded brand mark in
  the navbar and footer. Replace `public/ayush-mahale.webp` if a different image
  is preferred.

## When more artefacts are added

- **ICY documentation** (`src/pages/IcyCaseStudy.jsx`): add real product,
  architecture and workflow documents when they are written.
- **Recruitment Analytics Power BI report**: the dataset, SQL and HTML prototype
  are real, but no `.pbix` exists. Follow
  `public/projects/recruitment-analytics/power-bi-implementation-guide.md`.
  Do not describe the project as a completed Power BI dashboard until the
  report is built, checked and saved.
- **AMVett business-analysis documents** (`src/data/documents.js`): the BRD,
  FRD, stakeholder analysis, user stories, process analysis and UAT plan are
  published in `public/documents/amvett/`. The stakeholder and process documents
  are desk-based drafts; the UAT plan is a template because no test has been
  executed. Update statuses only when the evidence exists.
- **Project card statuses** (`src/data/projects.js`): change the labels and
  tones only when the underlying work is genuinely complete.

## Never add

- Invented customer numbers, revenue, adoption or hiring metrics.
- Invented test pass rates, defect counts or UAT sign-off.
- Expert-level claims for SQL, Power BI or Jira while they are still being
  learned.
- A placeholder email, phone number or social URL that looks real.
