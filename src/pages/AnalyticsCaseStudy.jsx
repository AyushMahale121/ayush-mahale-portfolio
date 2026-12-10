import { ChartNoAxesCombined, Database } from "lucide-react";
import {
  Callout,
  CaseDisclaimer,
  CaseFooterNav,
  CaseHero,
  CaseSection,
  CaseToc,
  DataTable,
} from "../components/CaseStudy";
import StatusBadge from "../components/StatusBadge";
import { getProject, projectNeighbours } from "../data/projects";
import { usePageMeta } from "../lib/seo";

const project = getProject("recruitment-analytics");
const { previous, next } = projectNeighbours("recruitment-analytics");

const sections = [
  { id: "context", label: "Context and objective" },
  { id: "questions", label: "Questions to answer" },
  { id: "metrics", label: "Planned metrics" },
  { id: "data-model", label: "Planned data model" },
  { id: "approach", label: "Approach" },
  { id: "dashboard-plan", label: "Dashboard plan" },
  { id: "learning", label: "Learning roadmap" },
  { id: "publication", label: "What will be published" },
];

const metrics = [
  ["Application volume", "Count of applications received in the selected period", "Intake"],
  ["Screening conversion", "Screened candidates ÷ applications received", "Screening"],
  ["Shortlisting conversion", "Shortlisted candidates ÷ screened candidates", "Shortlisting"],
  ["Interview conversion", "Candidates interviewed ÷ shortlisted candidates", "Interview"],
  ["Hire conversion", "Hires ÷ candidates interviewed", "Offer"],
  ["Source mix", "Applications from a source ÷ total applications", "Intake"],
  ["Funnel drop-off", "Candidates at stage n − candidates at stage n + 1", "All stages"],
];

const fields = [
  ["application_id", "Text", "One row per application; the grain of the fact table"],
  ["candidate_id", "Text", "Anonymous candidate key, to avoid duplicate applications"],
  ["role_id", "Text", "Role applied for, for role-level comparisons"],
  ["source", "Text", "Recruitment channel, for source analysis"],
  ["applied_at", "Date", "Volume trends and date filtering"],
  ["screened_at", "Date / null", "Whether and when screening happened"],
  ["screening_outcome", "Text", "Advanced, held or rejected at screening"],
  ["shortlisted_at", "Date / null", "Shortlisting conversion"],
  ["interview_at", "Date / null", "Interview conversion"],
  ["outcome", "Text", "Hired, rejected or withdrawn"],
];

const roadmap = [
  {
    phase: "Foundations",
    title: "SQL fundamentals",
    detail: "Filtering, joins and aggregation against a structured dataset.",
    tone: "progress",
    label: "In progress",
  },
  {
    phase: "Step 01",
    title: "Prepare the data",
    detail: "Validate the export, remove duplicates, handle missing dates and define the reporting period.",
    tone: "planned",
    label: "Planned",
  },
  {
    phase: "Step 02",
    title: "Query the funnel",
    detail: "Aggregate counts and conversion rates per stage; compare sources and roles.",
    tone: "planned",
    label: "Planned",
  },
  {
    phase: "Step 03",
    title: "Model for Power BI",
    detail: "Shape a small star schema: one fact table with date, role and source dimensions.",
    tone: "planned",
    label: "Planned",
  },
  {
    phase: "Step 04",
    title: "Visualise and explain",
    detail: "Build the dashboard, then document three to five findings and their limitations.",
    tone: "planned",
    label: "Planned",
  },
];

const learning = [
  ["SQL joins and aggregations", "Query the funnel without duplicating applications", "progress", "Learning"],
  ["Window functions", "Cohort and stage-to-stage analysis", "planned", "Planned"],
  ["Power BI data modelling", "A reliable star schema and relationships", "planned", "Planned"],
  ["DAX measures", "Conversion measures that stay correct under filters", "planned", "Planned"],
  ["Dashboard design", "A single screen a recruiter can read without training", "planned", "Planned"],
];

export default function AnalyticsCaseStudy() {
  usePageMeta({
    title: "Recruitment Analytics case study — SQL & Power BI (in progress)",
    description:
      "An in-progress recruitment analytics project by Ayush Mahale: planned funnel metrics, data model, SQL and Power BI approach. No results are published before the dashboard exists.",
  });

  return (
    <>
      <CaseHero
        project={project}
        summary="A recruitment analytics project designed to analyse recruitment performance using structured candidate data. The metric definitions and design are documented here; the SQL analysis and Power BI dashboard are still being built, so no results appear yet."
        meta={[
          { label: "Role", value: "Independent learning project" },
          { label: "Status", value: "In progress — no results published" },
          { label: "Tools", value: "SQL · Microsoft Power BI · Excel" },
          { label: "Level", value: "Beginner, actively learning" },
        ]}
      />

      <div className="case-body">
        <div className="container">
          <div className="case-layout">
            <div className="case-content">
              <Callout tone="warn" title="This project is in progress">
                <p>
                  There is no dashboard, no SQL output and no metric value
                  published yet. Everything visual on this page is a labelled
                  layout plan, not data.
                </p>
              </Callout>

              <CaseSection
                id="context"
                number="01"
                title="Context and objective"
              >
                <p>
                  Recruitment produces a natural funnel: applications are
                  screened, candidates are shortlisted, some are interviewed and
                  fewer are hired. A recruiter can usually feel where the
                  friction is, but structured data can show it — and show which
                  sources produce candidates who progress.
                </p>
                <p>
                  The objective is to practise the full analytics path while
                  keeping the business analysis discipline: define the
                  questions, fix metric definitions, model the data, write SQL,
                  build a Power BI dashboard and explain what it does and does
                  not show.
                </p>
                <p>
                  The dataset will be synthetic or fully anonymised. No AMVett
                  customer data and no real candidate personal data will be used
                  in this project.
                </p>
                <Callout tone="warn" title="Honest scope">
                  <p>
                    This is a learning project. It is not presented as production
                    business intelligence work, and it is not evidence of
                    advanced SQL or Power BI proficiency.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection
                id="questions"
                number="02"
                title="Questions to answer"
              >
                <p>
                  The dashboard is only useful if it answers specific questions.
                  These are fixed before any query is written.
                </p>
                <ul className="bullets">
                  <li>
                    Which recruitment sources produce candidates that progress
                    furthest through the funnel?
                  </li>
                  <li>
                    At which stage is the largest drop-off, in absolute terms
                    and as a conversion rate?
                  </li>
                  <li>
                    How do application volumes change by role and by month?
                  </li>
                  <li>
                    What share of screened candidates are shortlisted, and what
                    share of shortlisted candidates are interviewed?
                  </li>
                  <li>
                    How does screening conversion differ between sources?
                  </li>
                  <li>
                    Which roles show unusually low or high conversion, and is
                    that difference meaningful at this data volume?
                  </li>
                </ul>
              </CaseSection>

              <CaseSection id="metrics" number="03" title="Planned metrics">
                <p>
                  Definitions are fixed before querying so the SQL and the
                  dashboard cannot quietly disagree. Each metric names its
                  denominator as well as its numerator.
                </p>
                <DataTable
                  caption="Planned recruitment metrics and definitions"
                  columns={["Metric", "Definition", "Stage"]}
                  rows={metrics}
                />
                <p className="case-note">
                  No metric values are shown on this page. Values will only be
                  published with the dashboard and will include the data
                  period, row count and limitations.
                </p>
              </CaseSection>

              <CaseSection
                id="data-model"
                number="04"
                title="Planned data model"
              >
                <p>
                  The grain of the analysis is one application. A candidate can
                  apply for more than one role, so the model counts applications
                  rather than people unless the question explicitly asks about
                  candidates.
                </p>
                <DataTable
                  caption="Planned application-level data fields"
                  columns={["Field", "Type", "Purpose"]}
                  rows={fields}
                />
                <Callout title="No personal data">
                  <p>
                    The model contains no names, email addresses, phone numbers
                    or resume text. Those fields are unnecessary for funnel
                    analysis and would add privacy risk without analytical value.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="approach" number="05" title="Approach">
                <p>
                  The work moves from preparation to explanation. Tooling:
                  Excel for initial inspection, SQL in a local relational
                  database for the analysis, and Power BI for the model and
                  visuals.
                </p>
                <div className="roadmap">
                  {roadmap.map((step) => (
                    <div key={step.title} className="roadmap-item">
                      <span className="roadmap-phase">{step.phase}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </div>
                      <StatusBadge tone={step.tone} label={step.label} />
                    </div>
                  ))}
                </div>
                <div className="scope-grid">
                  <article className="scope-card">
                    <h3>
                      <Database aria-hidden="true" /> Data preparation
                    </h3>
                    <ul>
                      <li>Check uniqueness, missing dates and impossible stage sequences.</li>
                      <li>Keep raw data unchanged; document every cleaning decision.</li>
                      <li>Record the row count that each finding is based on.</li>
                    </ul>
                  </article>
                  <article className="scope-card">
                    <h3>
                      <ChartNoAxesCombined aria-hidden="true" /> Analysis
                    </h3>
                    <ul>
                      <li>Calculate stage counts and conversions with explicit denominators.</li>
                      <li>Compare sources and roles only where volumes are large enough to be meaningful.</li>
                      <li>Separate description from interpretation in the notes.</li>
                    </ul>
                  </article>
                </div>
              </CaseSection>

              <CaseSection
                id="dashboard-plan"
                number="06"
                title="Dashboard plan"
              >
                <p>
                  The design intent is one screen, funnel first, with filters
                  for date range, role and source. Metric definitions belong on
                  the same page as the numbers.
                </p>

                <div
                  className="wireframe"
                  role="img"
                  aria-label="Illustrative dashboard layout with planned tiles and a chart placeholder; no data"
                >
                  <div className="wireframe-bar">
                    <i />
                    <i />
                    <i />
                    <span className="wireframe-label">
                      Layout plan — no data
                    </span>
                  </div>
                  <div className="wireframe-body">
                    <div className="wire-tile">
                      <span>Application volume</span>
                      <b />
                    </div>
                    <div className="wire-tile">
                      <span>Screening conversion</span>
                      <b />
                    </div>
                    <div className="wire-tile">
                      <span>Shortlist conversion</span>
                      <b />
                    </div>
                    <div className="wire-tile">
                      <span>Source performance</span>
                      <b />
                    </div>
                    <div className="wire-tile">
                      <span>Role comparison</span>
                      <b />
                    </div>
                    <div className="wire-tile">
                      <span>Open roles</span>
                      <b />
                    </div>
                    <div className="wire-chart" aria-hidden="true">
                      <i style={{ "--h": "38%" }} />
                      <i style={{ "--h": "56%" }} />
                      <i style={{ "--h": "44%" }} />
                      <i style={{ "--h": "72%" }} />
                      <i style={{ "--h": "60%" }} />
                      <i style={{ "--h": "86%" }} />
                      <i style={{ "--h": "68%" }} />
                    </div>
                  </div>
                </div>
                <p className="wire-caption">
                  Illustrative layout only. The bars are placeholders and do not
                  represent data.
                </p>

                <ul className="bullets">
                  <li>
                    <strong>Funnel first</strong> — stage counts and conversion
                    rates together, not a chart of raw numbers.
                  </li>
                  <li>
                    <strong>Three filters</strong> — date range, role and
                    source; all measures respect the active filter context.
                  </li>
                  <li>
                    <strong>Definitions on page</strong> — a recruiter should
                    not need to ask what a percentage means.
                  </li>
                  <li>
                    <strong>Accessible colour</strong> — no colour-only
                    encoding; labels and values carry the meaning.
                  </li>
                </ul>
              </CaseSection>

              <CaseSection id="learning" number="07" title="Learning roadmap">
                <p>
                  The project is being built alongside deliberate study. Nothing
                  below is presented as a completed competency.
                </p>
                <div className="roadmap">
                  {learning.map(([title, detail, tone, label]) => (
                    <div key={title} className="roadmap-item">
                      <span className="roadmap-phase">Focus</span>
                      <div>
                        <h3>{title}</h3>
                        <p>{detail}</p>
                      </div>
                      <StatusBadge tone={tone} label={label} />
                    </div>
                  ))}
                </div>
                <p className="case-note">
                  Current level: beginner in both SQL and Power BI. The roadmap
                  will be updated as each stage is genuinely completed.
                </p>
              </CaseSection>

              <CaseSection
                id="publication"
                number="08"
                title="What will be published"
              >
                <p>
                  This page will change from <em>In Progress</em> only when the
                  dashboard exists. At that point it will carry:
                </p>
                <ul className="bullets">
                  <li>Annotated SQL queries and the metric definitions they implement.</li>
                  <li>The data dictionary and the cleaning decisions made.</li>
                  <li>Dashboard screenshots (and a PDF export where sharing PBIX is impractical).</li>
                  <li>Three to five findings written in plain language, with limitations.</li>
                  <li>The data period, row counts and what the data cannot answer.</li>
                </ul>
                <Callout tone="warn" title="What will not be published">
                  <p>
                    No invented numbers, no real candidate data and no claim of
                    advanced proficiency. If a finding is weak or ambiguous, it
                    will be presented that way rather than rounded into a
                    success story.
                  </p>
                </Callout>
                <p>
                  The intended visual direction is a clean, single-screen
                  dashboard: a funnel, a source comparison, a role table and a
                  monthly trend, all filtered from one control area.
                </p>
              </CaseSection>

              <CaseFooterNav previous={previous} next={next} />

              <CaseDisclaimer>
                Recruitment Analytics is an in-progress learning project. No
                dashboard, SQL output or metric values have been published. The
                layout shown is illustrative, not data.
              </CaseDisclaimer>
            </div>

            <CaseToc sections={sections} />
          </div>
        </div>
      </div>
    </>
  );
}
