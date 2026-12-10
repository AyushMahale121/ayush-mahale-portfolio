# Ayush Mahale — Business Analyst Portfolio

A premium, responsive portfolio for **Ayush Mahale**, an aspiring Business
Analyst targeting IT and consulting companies in Dubai, UAE.

Built as a real, working site — not a template. Dark navy surfaces, electric
blue accents, glass details, restrained motion and a typographic layout
inspired by Linear, Stripe and Vercel.

> **Project folder:** `D:\AMVett AI\Ayush Portfolio BA`
> **Live site:** not deployed yet. See the deployment steps below.

---

## Highlights

- **Complete single-page home** — hero, about, three featured projects, skills,
  documentation library and contact.
- **Three full case studies** with their own URLs, sticky contents navigation
  and prev/next project links.
- **AMVett case study** with all twelve requested sections: business problem,
  objectives, target users, stakeholder analysis, functional and non-functional
  requirements, As-Is / To-Be workflows, user stories, acceptance criteria,
  solution overview, testing approach and lessons learned.
- **Honest status system** — AMVett is "Built & evolving"; Recruitment Analytics
  and UAT are clearly "In progress"; documentation is "Planned". No fabricated
  metrics, test results, customer numbers or employment history.
- **CV download wired to the supplied PDF** — the button checks the asset and
  downloads it. If the file is ever removed, an honest dialog replaces the link
  instead of a broken download.
- **Responsive** from 320 px to widescreen, with a keyboard-accessible mobile
  menu and modal.
- **SEO and accessibility foundations** — per-route titles and descriptions,
  JSON-LD Person data, semantic landmarks, skip link, focus styles, reduced
  motion support, sitemap and robots.
- **Cloudflare Pages ready** — automatic SPA fallback, security headers and a
  documented GitHub → Pages workflow on the free tier.

---

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 19 |
| Build | Vite 8 |
| Routing | React Router 7 (`BrowserRouter`) |
| Icons | lucide-react 1.x + two inline brand marks |
| Styling | Hand-written modern CSS (no framework) |
| Fonts | Inter + Space Grotesk (Google Fonts, preconnected) |
| Hosting | Cloudflare Pages (static) |

No API keys, servers, databases or paid services are used.

---

## Local development

Requires **Node.js 20.19+** or **22.12+** (developed on Node 26) and npm.

```bash
cd "D:\AMVett AI\Ayush Portfolio BA"
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

---

## Routes

| URL | Page |
|---|---|
| `/` | Home with all six sections |
| `/work/amvett` | AMVett case study |
| `/work/recruitment-analytics` | Recruitment Analytics (in progress) |
| `/work/user-acceptance-testing` | UAT (in progress) |
| anything else | Designed 404 page |

Deep links work in development via Vite's SPA fallback and in production via
Cloudflare Pages' automatic SPA fallback. No `_redirects` catch-all is shipped.

---

## Project structure

```text
Ayush Portfolio BA/
├── public/
│   ├── Ayush-Mahale-CV.pdf      # supplied CV, served by every Download CV button
│   ├── ayush-mahale.webp        # supplied portrait used in the brand mark
│   ├── _headers                 # Cloudflare security headers
│   ├── favicon.svg              # AM monogram
│   ├── robots.txt               # placeholder sitemap host
│   └── sitemap.xml              # placeholder production URLs
├── src/
│   ├── components/
│   │   ├── BrandIcons.jsx       # GitHub / LinkedIn marks
│   │   ├── CaseStudy.jsx        # shared case-study primitives
│   │   ├── Cv.jsx               # CV provider, button and dialog
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx           # chrome, scroll and focus management
│   │   ├── Navbar.jsx
│   │   ├── Reveal.jsx
│   │   ├── SectionHeading.jsx
│   │   └── StatusBadge.jsx
│   ├── data/
│   │   ├── documents.js         # documentation library
│   │   ├── profile.js           # identity + verified contact details
│   │   ├── projects.js          # project records and statuses
│   │   └── skills.js            # skills + honest level labels
│   ├── lib/
│   │   ├── cv-context.js
│   │   └── seo.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AmvettCaseStudy.jsx
│   │   ├── AnalyticsCaseStudy.jsx
│   │   ├── UatCaseStudy.jsx
│   │   └── NotFound.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Documentation.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   ├── base.css             # tokens, typography, buttons
│   │   ├── layout.css           # nav, footer, modal, 404
│   │   ├── home.css             # home sections
│   │   └── case-study.css       # case studies and tables
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── MISSING_INFO.md              # what Ayush must supply
├── package.json
└── vite.config.js
```

---

## Editing content

- **Personal details and contact links** — `src/data/profile.js`. Email, phone,
  LinkedIn and GitHub are filled with verified values.
- **Projects** — `src/data/projects.js` drives the cards and footer links.
- **Skills** — `src/data/skills.js`. Levels are `applied`, `developing`,
  `learning` and `confirm`; avoid inventing percentages.
- **Documentation** — `src/data/documents.js`. Add an `href` only when the file
  actually exists in `public/`.
- **Portrait** — `public/ayush-mahale.webp` is the supplied avatar used in the
  navbar and footer. Replacing it at the same path updates both marks.
- **Case-study prose** — the three page components in `src/pages/`.
- **Colours and spacing** — CSS custom properties at the top of
  `src/styles/base.css`.

### CV

The supplied CV lives at:

```text
public/Ayush-Mahale-CV.pdf
```

The "Download CV" buttons send a `HEAD` request for that exact path and only
download when the response is a PDF. Replacing the file at the same path updates
the download; if it is removed, a dialog explains that the CV is unavailable
rather than presenting a broken link.

### Contact details

The verified email, phone number, LinkedIn profile and GitHub account are
published in the contact section and footer. Every contact card is now an
active, checked link. See [MISSING_INFO.md](MISSING_INFO.md) for what remains.

---

## Production build

```bash
npm run build
npm run preview
```

Output is written to `dist/`. The current build produces:

| File | Size | Gzip |
|---|---|---|
| `dist/index.html` | 3.68 kB | 1.37 kB |
| `dist/assets/index-*.css` | 48.17 kB | 9.63 kB |
| `dist/assets/index-*.js` | 364.57 kB | 111.26 kB |

There are no build warnings. Vite copies the CV, portrait, `_headers`,
`robots.txt`, `sitemap.xml` and the favicon from `public/` into `dist/`.

---

## Source control

The project is initialised as a Git repository on `main`, with the remote
configured as:

**https://github.com/AyushMahale121/ayush-mahale-portfolio**

The deployable source and CV are tracked. `node_modules/`, `dist/`, `.env*`,
`.freebuff/` and key files are ignored. GitHub's free plan is sufficient.

```bash
cd "D:\AMVett AI\Ayush Portfolio BA"
git push -u origin main
```

If Git has no saved GitHub credentials on this machine, Git Credential Manager
will open a browser sign-in for the `AyushMahale121` account. After that, future
pushes do not need it again.

---

## Deploy to Cloudflare Pages (free)

1. Sign in at <https://dash.cloudflare.com> and open **Workers & Pages**.
2. Choose **Create → Pages → Connect to Git**.
3. Authorise GitHub and select the portfolio repository.
4. Set the project name (for example `ayush-portfolio-ba`).
5. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** leave blank
6. Add an environment variable `NODE_VERSION` = `22` (Vite 8 requires Node
   20.19+; this removes ambiguity on the build image).
7. Choose **Save and Deploy**.

Cloudflare installs dependencies, builds the site and serves `dist/`. The first
deployment gives a URL like `https://ayush-portfolio-ba.pages.dev`. Every push
to `main` redeploys; other branches can produce preview URLs.

### Why deep links work

Cloudflare Pages automatically serves the root `index.html` for unmatched paths
when the build contains no top-level `404.html`. This project's 404 is a React
route, not a physical file, so direct requests such as `/work/amvett` receive
the SPA shell and React Router renders the correct page.

Do **not** add a `_redirects` catch-all such as `/* /index.html 200`. Cloudflare
normalises `/index.html` back to `/`, so its loop detector rejects that rule and
the deployment fails validation. A broader `/* / 200` rule is also unsafe: it
would intercept real JavaScript and CSS assets. `_headers` still adds
`nosniff`, a referrer policy, a permissions policy and frame denial.

### After the first deployment

1. Replace the placeholder hostname in `public/robots.txt` and
   `public/sitemap.xml` with the real Pages URL (or a custom domain, if one is
   already owned — do not buy one for this project).
2. Update `siteUrl` in `src/data/profile.js`.
3. Re-deploy and test `/work/amvett` directly in a new tab, not only by
   client-side navigation.

No paid hosting, database or domain is required. A custom domain is optional;
the free `*.pages.dev` address is sufficient.

---

## Verification and QA

The site was checked as follows before delivery:

- `npm run lint` — **0 errors, 0 warnings**.
- `npm run build` — **success**, no warnings; sizes above.
- All four routes render and are reachable by direct URL.
- Internal links, hero actions, project cards, nav, footer and 404 links were
  checked; no dead `href="#"` placeholders.
- Verified email, phone, LinkedIn and GitHub links resolve to `mailto:`, `tel:`
  and the supplied profile URLs; the contact layout has no overflow at desktop
  or mobile widths.
- Responsive layouts inspected at mobile, tablet and desktop widths.
- Browser console checked for errors on the home page and all case studies.
- Supplied CV verified in the production build: the server returns
  `application/pdf`, and the Download CV button opens the file rather than the
  fallback dialog. The fallback was separately verified with the file removed.
- Cloudflare redirect validation conflict removed: `dist/` has no `_redirects`
  and no top-level `404.html`, so Pages' automatic SPA fallback applies.
- Keyboard: skip link, nav toggle, dialog Escape/focus return and visible focus
  states.

Not run: Lighthouse scoring, cross-browser testing beyond Chromium, real-device
testing, and a deployed Cloudflare verification (deployment is intentionally
left to Ayush).

---

## Content integrity

This project is intentionally restrained:

- No employment experience is claimed.
- No customer counts, revenue, adoption or outcome metrics are invented.
- SQL and Power BI are labelled as currently learning.
- UAT is labelled as planned and not executed.
- Documentation placeholders are not linked to non-existent files.
- Only supplied contact details are published, with no invented handles.

Keep those rules when updating the site.
