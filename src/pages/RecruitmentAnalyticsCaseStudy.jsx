import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Check,
  Database,
  Lightbulb,
  Table2,
} from "lucide-react";
import {
  Callout,
  CaseDisclaimer,
  CaseFooterNav,
  CaseHero,
  CaseSection,
  CaseShot,
  CaseToc,
  DataTable,
} from "../components/CaseStudy";
import { getProject, projectNeighbours } from "../data/projects";
import { usePageMeta } from "../lib/seo";

const project = getProject("recruitment-analytics");
const { previous, next } = projectNeighbours("recruitment-analytics");

const base = "/projects/recruitment-analytics";

const sections = [
  { id: "overview", label: "Project overview" },
  { id: "problem", label: "Business problem" },
  { id: "dataset", label: "Dataset" },
  { id: "sql", label: "SQL skills" },
  { id: "questions", label: "Analytical questions" },
  { id: "dashboard", label: "Dashboard preview" },
  { id: "power-bi", label: "Power BI design" },
  { id: "insights", label: "Business insights" },
  { id: "downloads", label: "Downloads" },
  { id: "manual", label: "Manual work" },
  { id: "demonstrates", label: "What this demonstrates" },
];

const sqlFiles = [
  ["01_schema.sql", "Tables, keys, constraints and reporting view.", "01_schema.sql"],
  ["02_seed_data.sql", "Dimensions and 240 application records.", "02_seed_data.sql"],
  ["03_data_cleaning.sql", "Duplicates, nulls, funnel logic and time checks.", "03_data_cleaning.sql"],
  ["04_basic_queries.sql", "SELECT, WHERE, ORDER BY and LIMIT.", "04_basic_queries.sql"],
  ["05_aggregations_joins.sql", "GROUP BY, CASE and INNER / LEFT JOIN.", "05_aggregations_joins.sql"],
  ["06_business_analysis.sql", "The eight core business questions.", "06_business_analysis.sql"],
  ["07_dashboard_views.sql", "KPI, funnel, source and trend views.", "07_dashboard_views.sql"],
];

const questions = [
  ["How many candidates applied?", "240", "Total application volume."],
  ["Which source produced the most candidates?", "Job Board: 67", "LinkedIn follows with 64."],
  ["What percentage passed screening?", "66.7%", "160 of 240 applications."],
  ["What percentage were shortlisted?", "33.8% of all; 50.6% of screened", "Both funnel views are useful."],
  ["Which role received the most applications?", "Software Engineer: 73", "Business Analyst: 42."],
  ["What is the overall hiring conversion rate?", "8.8%", "21 hires from 240 applications."],
  ["What is the average time to hire?", "38.8 days", "Across 21 hires."],
  ["Which sources perform best?", "Employee Referral 18.5%; Company Website 15.2%", "Job Board: 4.5%."],
];

const measures = [
  ["Total Applications", "COUNTROWS ( Applications )"],
  ["Screened Candidates", "screening_status = \"Passed\""],
  ["Shortlisted Candidates", "shortlisting_status = \"Shortlisted\""],
  ["Interviewed Candidates", "interview_status = \"Interviewed\""],
  ["Hired Candidates", "hiring_status = \"Hired\""],
  ["Hiring Conversion Rate", "Hired ÷ Applications"],
  ["Average Time to Hire", "AVERAGE ( time_to_hire_days )"],
];

const insights = [
  {
    icon: BarChart3,
    title: "Source quality does not match volume",
    text: "Job Board produced 67 applications but only 3 hires (4.5%). Employee Referral produced 27 applications and 5 hires (18.5%).",
  },
  {
    icon: Table2,
    title: "Two clear funnel leaks",
    text: "33.3% of applications failed or missed screening. 39 of 81 shortlisted candidates were not interviewed.",
  },
  {
    icon: Database,
    title: "Role demand is not role conversion",
    text: "Software Engineer received 73 applications but converted 6.8%. Business Analyst converted 11.9% from 42 applications.",
  },
  {
    icon: Lightbulb,
    title: "Time to hire varies by role",
    text: "The average is 38.8 days. HR Coordinator (44.5) and Software Engineer (43.6) are above the average; Data Analyst (33.2) is below it.",
  },
];

const manualComplete = [
  "240-row synthetic CSV and SQLite database",
  "Schema, seed data, cleaning checks and eight business queries",
  "Seven dashboard-ready SQL views",
  "Interactive HTML dashboard prototype",
  "Data model, DAX measures and step-by-step Power BI guide",
  "Power BI report (.pbix) with four KPI cards and two charts",
  "Sample business insights report with limitations",
];

const manualRemaining = [
  "Publish the report to the Power BI service if a shareable link is wanted.",
  "Refresh the .pbix when a new data extract arrives.",
  "Add vacancy, cost and offer tables for a deeper model.",
  "Add shortlist and interview dates to explain the funnel drop-off.",
];

export default function RecruitmentAnalyticsCaseStudy() {
  usePageMeta({
    title: "Recruitment Analytics – SQL & Power BI case study",
    description:
      "A beginner-friendly analytics case study using 240 synthetic recruitment applications. SQL analysis, KPI design, an interactive dashboard prototype, Power BI model and business insights.",
  });

  return (
    <>
      <CaseHero
        project={project}
        summary="A beginner-friendly recruitment analytics project built on 240 synthetic applications. SQL answers eight hiring questions, and the finished Power BI report shows the results in four KPI cards and two charts."
        meta={[
          {
            label: "Project type",
            value: "Business Analytics / Data Analytics Project",
          },
          {
            label: "Dataset",
            value: "240 synthetic applications · January–December 2025",
          },
          {
            label: "Core tools",
            value: "SQLite · SQL · Power BI Desktop · DAX",
          },
          {
            label: "Project stage",
            value: "Complete · SQL, HTML prototype and Power BI report",
          },
        ]}
      />

      <div className="case-body">
        <div className="container">
          <div className="case-layout">
            <div className="case-content">
              <CaseSection id="overview" number="01" title="Project overview">
                <Callout title="Business Analytics / Data Analytics Project">
                  <p>
                    This project shows how a recruitment agency could use its
                    application data to understand hiring performance. It is a
                    beginner portfolio project, not a production analytics
                    solution.
                  </p>
                </Callout>
                <p>
                  240 synthetic recruitment applications were analysed with
                  SQL and Power BI. SQL cleans the data, builds a small
                  reporting model and answers eight business questions. The
                  results then drive an interactive HTML dashboard prototype and
                  a finished Power BI report (<code>.pbix</code>), which is
                  downloadable from this page.
                </p>
                <p>
                  The dashboard is designed to help a recruitment manager see
                  volume, conversion, source quality and time to hire in one
                  place. The business insights report explains what the sample
                  results could mean and what must be checked before acting.
                </p>

                <div className="analytics-kpi-grid" aria-label="Headline results">
                  <div className="analytics-kpi">
                    <span>Applications</span>
                    <strong>240</strong>
                    <small>Synthetic 2025 extract</small>
                  </div>
                  <div className="analytics-kpi">
                    <span>Hiring conversion</span>
                    <strong>8.8%</strong>
                    <small>21 hires</small>
                  </div>
                  <div className="analytics-kpi">
                    <span>Average time to hire</span>
                    <strong>38.8 Days</strong>
                    <small>Hired candidates only</small>
                  </div>
                  <div className="analytics-kpi">
                    <span>Shortlisted</span>
                    <strong>81</strong>
                    <small>50.6% of screened</small>
                  </div>
                </div>

                <h3>Reading the 8.8% hiring conversion rate</h3>
                <p>
                  In this sample, 240 applications produced 21 hires. That is a
                  hiring conversion rate of 8.8%, or about one hire for every 11
                  applications. The rate says how many applications end in a
                  hire. It does not say whether a hire was good, fast or
                  costly. It also says nothing about the wider job market.
                </p>
                <p>
                  Read with the funnel, the same 8.8% becomes more useful. Most
                  applications stop before screening, and most shortlisted
                  candidates are not interviewed. The rate points to questions a
                  manager can ask about source quality and interview capacity.
                  It is not a benchmark, because the data is synthetic and
                  covers one year.
                </p>

                <p className="case-note">
                  All figures come from the synthetic demonstration dataset. No
                  AMVett customer data is used.
                </p>
              </CaseSection>

              <CaseSection id="problem" number="02" title="Business problem">
                <p>
                  A recruitment team can collect many applications and still
                  lack a clear view of performance. Application counts alone do
                  not show whether a source produces suitable candidates, where
                  the funnel leaks, or how long a hire takes.
                </p>
                <p>
                  A manager needs to compare volume with quality. A high-volume
                  source can produce few hires. A small referral channel can
                  produce stronger candidates. Without a shared view, decisions
                  about source spend, recruiter capacity and interview time are
                  based on anecdotes.
                </p>
                <Callout title="Problem statement">
                  <p>
                    Recruitment teams need a simple, repeatable way to measure
                    application volume, funnel conversion, source performance,
                    role demand and time to hire.
                  </p>
                </Callout>
                <ul className="bullets">
                  <li>
                    <strong>Volume without quality:</strong> the busiest source
                    may not produce the most hires.
                  </li>
                  <li>
                    <strong>Unclear funnel leaks:</strong> a single application
                    count hides the drop between screening, shortlisting,
                    interview and hire.
                  </li>
                  <li>
                    <strong>Slow hires:</strong> total time to hire is visible,
                    but the cause of delay is not.
                  </li>
                </ul>
              </CaseSection>

              <CaseSection id="dataset" number="03" title="Dataset description">
                <p>
                  The dataset contains 240 applications across five job roles,
                  six recruitment sources and six recruiters. It covers the full
                  2025 calendar year. Each row is one unique candidate
                  application.
                </p>
                <DataTable
                  caption="Synthetic dataset profile"
                  columns={["Item", "Value"]}
                  rows={[
                    ["Records", "240 applications"],
                    ["Period", "1 January – 31 December 2025"],
                    ["Job roles", "5"],
                    ["Recruitment sources", "6"],
                    ["Recruiters", "6"],
                    ["Fields", "11"],
                    ["Primary key", "candidate_id"],
                  ]}
                />

                <Callout tone="warn" title="Synthetic demonstration data">
                  <p>
                    This dataset is synthetic. It does not describe AMVett
                    customers, real candidates, real recruiters or a real
                    employer. It was created to practise SQL and dashboard
                    design. The findings are sample findings, not business
                    outcomes.
                  </p>
                </Callout>

                <div className="analytics-actions">
                  <a
                    className="download-link download-link--primary"
                    href={`${base}/recruitment-data-synthetic.csv`}
                    download
                  >
                    Download dataset (CSV)
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/data-dictionary.md`}
                    download
                  >
                    Data dictionary
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/recruitment_analytics.db`}
                    download
                  >
                    SQLite database
                  </a>
                </div>

                <p>
                  The data dictionary defines every field, the allowed status
                  values and the funnel rules. It also lists the known
                  limitations, such as the absence of cost, offer and
                  demographic data.
                </p>
              </CaseSection>

              <CaseSection id="sql" number="04" title="SQL skills demonstrated">
                <p>
                  The SQL project uses SQLite. It is written for a beginner who
                  wants to see how a real analysis is structured, not just a
                  list of isolated commands.
                </p>
                <ul className="bullets">
                  <li>
                    <strong>Schema design:</strong> four tables with primary
                    keys, foreign keys and check constraints.
                  </li>
                  <li>
                    <strong>Data cleaning:</strong> duplicate, null, orphan-key,
                    funnel-logic and time-to-hire checks.
                  </li>
                  <li>
                    <strong>Query basics:</strong> SELECT, WHERE, ORDER BY,
                    LIMIT and DISTINCT.
                  </li>
                  <li>
                    <strong>Aggregation:</strong> GROUP BY, COUNT, SUM, AVG,
                    ROUND, HAVING and CASE.
                  </li>
                  <li>
                    <strong>Joins:</strong> INNER JOIN and LEFT JOIN across
                    applications, roles, sources and recruiters.
                  </li>
                  <li>
                    <strong>Reporting:</strong> views for KPI, funnel, source,
                    role, monthly and time-to-hire analysis.
                  </li>
                </ul>

                <DataTable
                  caption="SQL project files"
                  columns={["File", "Coverage", "Download"]}
                  rows={sqlFiles.map(([file, coverage, href]) => [
                    file,
                    coverage,
                    <a
                      key={file}
                      className="doc-link"
                      href={`${base}/sql/${href}`}
                      download
                    >
                      Download
                    </a>,
                  ])}
                />

                <div className="analytics-actions">
                  <a
                    className="download-link download-link--primary"
                    href={`${base}/recruitment-analytics-sql.zip`}
                    download
                  >
                    Download SQL package (ZIP)
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/recruitment_analytics.db`}
                    download
                  >
                    Open the SQLite database
                  </a>
                </div>
              </CaseSection>

              <CaseSection
                id="questions"
                number="05"
                title="Analytical questions and results"
              >
                <p>
                  These are the eight questions from the brief. Each one maps to
                  a query in <code>06_business_analysis.sql</code>. The result
                  column shows the exact output of the synthetic dataset.
                </p>
                <DataTable
                  caption="Business questions and synthetic results"
                  columns={["Business question", "Synthetic result", "Read"]}
                  rows={questions}
                />
                <Callout title="Read the base, not only the rate">
                  <p>
                    Employee Referral has the best hire rate, but only 27
                    applications. Job Board has 67 applications and a 4.5% hire
                    rate. A manager should compare the sample size, the role mix
                    and the cost before changing source spend.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="dashboard" number="06" title="Dashboard preview">
                <p>
                  The prototype uses the same dark navy and electric blue
                  palette as the portfolio. It has seven KPI cards, a
                  recruitment funnel, source performance, hiring by role,
                  candidate status, a monthly trend and average time to hire.
                  The source and role filters recalculate every view.
                </p>

                <div className="analytics-shot">
                  <CaseShot
                    src={`${base}/dashboard-preview.png`}
                    alt="Recruitment analytics dashboard prototype showing KPI cards, recruitment funnel, applications by source, monthly trend and average time to hire."
                    caption="HTML dashboard prototype. The full interactive version is linked below."
                  />
                </div>

                <div className="analytics-actions">
                  <a
                    className="btn btn-primary btn-sm"
                    href={`${base}/recruitment-dashboard.html`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open interactive prototype{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    className="btn btn-secondary btn-sm"
                    href={`${base}/dashboard-preview.png`}
                    download
                  >
                    Download preview
                  </a>
                </div>

                <Callout title="HTML prototype, not the Power BI report">
                  <p>
                    The image above is an HTML prototype built for the website.
                    It is not the Power BI report. The Power BI report is a
                    separate <code>.pbix</code> file built in Power BI Desktop.
                    Its screenshot is shown in the Power BI design section, and
                    the file is linked in Downloads.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="power-bi" number="07" title="Power BI design">
                <p>
                  The Power BI specification uses one fact table
                  (<code>Applications</code>), a calculated <code>DimDate</code>{" "}
                  table and a disconnected <code>Funnel Stage</code> table for
                  the funnel visual. This is enough for a beginner report and
                  keeps the model easy to explain.
                </p>
                <div className="analytics-shot">
                  <CaseShot
                    src={`${base}/power-bi-dashboard.png`}
                    alt="Power BI report with four KPI cards, an applications-by-source bar chart and a monthly application trend line."
                    caption="The .pbix report in Power BI Desktop: four KPI cards, applications by source and applications per month."
                  />
                </div>
                <DataTable
                  caption="Required KPI measures"
                  columns={["KPI", "DAX logic"]}
                  rows={measures.map(([kpi, logic]) => [
                    kpi,
                    <code key={kpi}>{logic}</code>,
                  ])}
                />
                <p>
                  The full measure library adds Screening Pass Rate, Shortlist
                  Rate, Interview Rate, Offer Rate and Applications per Hire.
                  The implementation guide maps each measure to a card or chart
                  and lists the model checks.
                </p>
                <div className="analytics-actions">
                  <a
                    className="download-link download-link--primary"
                    href={`${base}/power-bi-model-and-dax.md`}
                    download
                  >
                    Data model and DAX
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/power-bi-implementation-guide.md`}
                    download
                  >
                    Power BI build guide
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/dax/recruitment_measures.dax`}
                    download
                  >
                    DAX measure file
                  </a>
                </div>
              </CaseSection>

              <CaseSection id="insights" number="08" title="Business insights">
                <Callout tone="warn" title="Findings from synthetic data">
                  <p>
                    These observations are examples of how a manager could read
                    the dashboard. They are not real customer findings and do
                    not claim a business result.
                  </p>
                </Callout>

                <div className="insight-grid">
                  {insights.map((insight) => {
                    const Icon = insight.icon;
                    return (
                      <article key={insight.title} className="insight-card">
                        <Icon aria-hidden="true" />
                        <h3>{insight.title}</h3>
                        <p>{insight.text}</p>
                      </article>
                    );
                  })}
                </div>

                <h3>Possible recommendations</h3>
                <ul className="bullets">
                  <li>
                    Review the agency brief and submission quality. The sample
                    has 18 agency applications and no hires.
                  </li>
                  <li>
                    Protect the referral and company website flows. They have
                    the strongest hire rates in the sample.
                  </li>
                  <li>
                    Audit screening rules for Campus Drive and Recruitment
                    Agency. Both pass fewer than half of their applications.
                  </li>
                  <li>
                    Add shortlist and interview dates. The current data shows
                    the drop but not the cause.
                  </li>
                  <li>
                    Set source targets by quality, not only volume. Use hire
                    rate, time to hire and sample size together.
                  </li>
                </ul>

                <div className="analytics-actions">
                  <a
                    className="download-link download-link--primary"
                    href={`${base}/business-insights-report.md`}
                    download
                  >
                    Read the full insights report
                  </a>
                  <a
                    className="download-link"
                    href={`${base}/README.md`}
                    download
                  >
                    Project README
                  </a>
                </div>
              </CaseSection>

              <CaseSection id="downloads" number="09" title="Downloads">
                <p>
                  Every file below is a real project file. The CSV opens in
                  Excel or Power BI. The SQLite database opens in DB Browser for
                  SQLite. The SQL package includes the schema, seed data,
                  cleaning, queries and views.
                </p>

                <div className="download-grid">
                  <article className="download-card">
                    <span className="download-kicker">Dataset</span>
                    <h3>Synthetic recruitment data</h3>
                    <p>240 applications with 11 fields and a ready SQLite database.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/recruitment-data-synthetic.csv`}
                        download
                      >
                        CSV
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/recruitment_analytics.db`}
                        download
                      >
                        SQLite DB
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">SQL</span>
                    <h3>SQL project package</h3>
                    <p>Schema, seed data, cleaning, basic queries, joins and analysis.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/recruitment-analytics-sql.zip`}
                        download
                      >
                        ZIP package
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/sql/06_business_analysis.sql`}
                        download
                      >
                        Business queries
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">Dashboard</span>
                    <h3>Dashboard prototype</h3>
                    <p>Interactive HTML dashboard with source and role filters.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/recruitment-dashboard.html`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open prototype
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/dashboard-preview.png`}
                        download
                      >
                        PNG preview
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">Power BI</span>
                    <h3>Power BI kit</h3>
                    <p>Model, DAX measures and a beginner implementation guide.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/power-bi-model-and-dax.md`}
                        download
                      >
                        Model + DAX
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/power-bi-implementation-guide.md`}
                        download
                      >
                        Build guide
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/dax/recruitment_measures.dax`}
                        download
                      >
                        .dax
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">Power BI</span>
                    <h3>Recruitment Analytics report</h3>
                    <p>Ready-to-open .pbix file with 4 KPI cards, an applications-by-source bar chart and a date trend line.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/Recruitment-Analytics.pbix`}
                        download
                      >
                        Download .pbix
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/power-bi-dashboard.png`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Screenshot
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">Documentation</span>
                    <h3>Project documentation</h3>
                    <p>Data dictionary, README and the complete documentation pack.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/data-dictionary.md`}
                        download
                      >
                        Data dictionary
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/recruitment-analytics-documentation.zip`}
                        download
                      >
                        ZIP pack
                      </a>
                    </div>
                  </article>

                  <article className="download-card">
                    <span className="download-kicker">Insights</span>
                    <h3>Business insights report</h3>
                    <p>Observations, bottlenecks, source performance and recommendations.</p>
                    <div className="download-actions">
                      <a
                        className="download-link download-link--primary"
                        href={`${base}/business-insights-report.md`}
                        download
                      >
                        Read report
                      </a>
                      <a
                        className="download-link"
                        href={`${base}/README.md`}
                        download
                      >
                        README
                      </a>
                    </div>
                  </article>
                </div>
              </CaseSection>

              <CaseSection id="manual" number="10" title="What is complete and what remains manual">
                <div className="scope-grid">
                  <article className="scope-card">
                    <h3>
                      <Check aria-hidden="true" /> Complete in this project
                    </h3>
                    <ul>
                      {manualComplete.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                  <article className="scope-card">
                    <h3>
                      <AlertTriangle aria-hidden="true" /> Manual work remaining
                    </h3>
                    <ul>
                      {manualRemaining.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                </div>
                <Callout tone="warn" title="No completed Power BI report is claimed">
                  <p>
                    The portfolio shows an HTML prototype. The Power BI model,
                    measures and guide are specifications. A person with Power BI
                    Desktop must build and test the <code>.pbix</code> before
                    this project can call itself a completed Power BI dashboard.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection
                id="demonstrates"
                number="11"
                title="What this demonstrates"
              >
                <ul className="bullets">
                  <li>Data dictionary and relational schema design.</li>
                  <li>SQL cleaning, validation and business analysis.</li>
                  <li>KPI definition and funnel thinking.</li>
                  <li>Dashboard layout, visual choice and filter design.</li>
                  <li>DAX measure planning and Power BI implementation steps.</li>
                  <li>Business insight writing with clear limitations.</li>
                  <li>Honest reporting of what is complete and what is not.</li>
                </ul>
                <CaseDisclaimer>
                  This is a beginner-level portfolio project. It does not claim
                  professional SQL or Power BI experience. The dataset is
                  synthetic, and the dashboard is a prototype. The Power BI
                  report, if built later, must be tested against the documented
                  KPI values before it is presented as complete.
                </CaseDisclaimer>
              </CaseSection>
            </div>

            <CaseToc sections={sections} />
          </div>
        </div>
      </div>

      <CaseFooterNav previous={previous} next={next} />
    </>
  );
}
