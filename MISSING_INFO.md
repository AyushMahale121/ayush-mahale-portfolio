# Missing information and assets

Everything below is still outstanding or marked "being finalised" because it
must come from Ayush. No contact detail or metric has been invented.

## Required before publishing

| # | Item | Where it goes | Current state |
|---|---|---|---|
| 1 | **GitHub profile URL** (full `https://…`) | `profile.js` → `contact.github` | Blank. The card and footer link show "Being finalised"; nothing is guessed. |
| 2 | **Final site URL** | `profile.js` → `siteUrl`; `public/robots.txt`; `public/sitemap.xml` | Placeholder `https://ayush-portfolio-ba.pages.dev` until Cloudflare Pages assigns the real URL. |
| 3 | **Excel proficiency level** | `src/data/skills.js` → Data Analytics → Microsoft Excel | Currently `confirm` / "To confirm", exactly as requested. Change to `learning`, `developing` or `applied` once decided. |

**Supplied.** The CV is at `public/Ayush-Mahale-CV.pdf`. The verified email
`ayushmahale121@gmail.com`, phone `+91 9545764343` and LinkedIn profile
`linkedin.com/in/ayushmahale2003` are published in the contact section and
footer. Replace the CV at the same path to update the download.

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
- **Photograph** — the design is deliberately typographic and uses no portrait.
  A headshot is not required; if one is wanted, it should be added as a
  designed element rather than dropped into the hero.

## When the in-progress projects are finished

- **Recruitment Analytics** (`src/pages/AnalyticsCaseStudy.jsx`): replace the
  "In progress" badges and warning callouts only after the SQL analysis and
  Power BI dashboard exist. Add the SQL file, data dictionary, dashboard
  screenshots and real findings. Keep the data period and limitations visible.
- **UAT** (`src/pages/UatCaseStudy.jsx`): update only after tests are executed.
  Replace planned scenarios with actual outcomes, attach the execution report
  and sign-off, and remove the "not executed" banner.
- **Documentation library** (`src/data/documents.js`): each placeholder gains a
  real `href` and a "Published" status when its PDF exists. Do not link to a
  file that is not in `public/`.
- **Project card statuses** (`src/data/projects.js`): change the labels and
  tones only when the underlying work is genuinely complete.

## Never add

- Invented customer numbers, revenue, adoption or hiring metrics.
- Invented test pass rates, defect counts or UAT sign-off.
- Expert-level claims for SQL, Power BI or Jira while they are still being
  learned.
- A placeholder email, phone number or social URL that looks real.
