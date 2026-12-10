import {
  ClipboardCheck,
  FileCheck2,
  Flag,
  ShieldCheck,
} from "lucide-react";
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

const project = getProject("user-acceptance-testing");
const { previous, next } = projectNeighbours("user-acceptance-testing");

const sections = [
  { id: "purpose", label: "Purpose" },
  { id: "scope", label: "Scope" },
  { id: "approach", label: "Approach" },
  { id: "entry-exit", label: "Entry and exit criteria" },
  { id: "scenarios", label: "Planned scenarios" },
  { id: "test-case", label: "Test case format" },
  { id: "defect-log", label: "Defect log" },
  { id: "sign-off", label: "Sign-off plan" },
  { id: "publication", label: "Deliverables" },
];

const scenarios = [
  ["UAT-01", "Resume upload", "Upload supported files against a role and confirm the original is retained.", "High"],
  ["UAT-02", "Resume parsing", "Check that parsed fields match the source resume and can be reviewed.", "High"],
  ["UAT-03", "AI-assisted screening", "Review relevance signals and confirm the recruiter can make an independent decision.", "High"],
  ["UAT-04", "Shortlisting", "Shortlist and un-shortlist a candidate; confirm the status changes and persists.", "High"],
  ["UAT-05", "Candidate records", "View and update a candidate without losing the original file or history.", "Medium"],
  ["UAT-06", "Access control", "Confirm recruiter and administrator boundaries, including signed-out denial.", "High"],
  ["UAT-07", "Local deployment", "Confirm data is stored in the local installation and that backup/restore is possible.", "High"],
  ["UAT-08", "Licensing", "Activate a licence and confirm licensed and unlicensed states are clear.", "Medium"],
];

const deliverables = [
  ["UAT Test Plan", "Scope, approach, environments, roles, schedule and entry/exit criteria", "Planned"],
  ["Test Scenarios", "One end-to-end scenario per business flow, linked to requirements", "Planned"],
  ["Test Cases", "Preconditions, steps, expected results and evidence requirements", "Planned"],
  ["Expected Results", "Derived from acceptance criteria, not from the build", "Planned"],
  ["Actual Results", "Recorded per run, with date, build and evidence", "Planned"],
  ["Defect Log", "Severity, reproduction steps, status and owner", "Planned"],
  ["Test Execution Report", "Coverage, outcomes, open defects and limitations", "Planned"],
  ["UAT Sign-off", "Decision, conditions and approvers", "Planned"],
];

export default function UatCaseStudy() {
  usePageMeta({
    title: "UAT case study — AMVett (in progress)",
    description:
      "A planned User Acceptance Testing exercise for AMVett by Ayush Mahale: purpose, scope, scenarios, test case format, defect log and sign-off plan. No tests have been executed and no results are published.",
  });

  return (
    <>
      <CaseHero
        project={project}
        summary="A practical UAT exercise designed to validate whether AMVett meets recruiter and administrator business requirements. The plan and documentation structure are ready; testing has not been executed, so no results or sign-off are published."
        meta={[
          { label: "Role", value: "Independent tester & documenter" },
          { label: "Status", value: "In progress — not executed" },
          { label: "Scope", value: "AMVett recruiter & administrator flows" },
          { label: "Tools", value: "Test plan · scenarios · defect log" },
        ]}
      />

      <div className="case-body">
        <div className="container">
          <div className="case-layout">
            <div className="case-content">
              <Callout tone="warn" title="No tests have been executed yet">
                <p>
                  Everything below is the planned approach and documentation
                  structure. No pass rate, defect count or sign-off is published,
                  and the test case shown is a template rather than a result.
                </p>
              </Callout>

              <CaseSection id="purpose" number="01" title="Purpose">
                <p>
                  User acceptance testing asks a different question from
                  functional testing. Functional testing checks whether the
                  build works; UAT checks whether it is fit for the business
                  work a recruiter or administrator actually does.
                </p>
                <p>
                  The purpose of this exercise is to validate AMVett against the
                  requirements in its case study, trace each scenario back to a
                  requirement, and produce an evidence-based recommendation —
                  fit, fit with conditions, or not fit — that a product owner can
                  sign.
                </p>
                <p>
                  It also serves a personal objective: to practise structured
                  test planning, scenario design, defect documentation and
                  sign-off rather than treating testing as an afterthought.
                </p>
              </CaseSection>

              <CaseSection id="scope" number="02" title="Scope">
                <p>
                  Scope is deliberately limited to the flows that decide whether
                  the product is usable in a real recruitment team. Technical
                  performance and security testing are separate disciplines and
                  are not claimed here.
                </p>
                <div className="scope-grid">
                  <article className="scope-card">
                    <h3>
                      <ClipboardCheck aria-hidden="true" /> In scope
                    </h3>
                    <ul>
                      <li>Resume upload and parsing review</li>
                      <li>AI-assisted screening as decision support</li>
                      <li>Shortlisting and candidate status changes</li>
                      <li>Candidate records and original-file retention</li>
                      <li>Recruiter and administrator access boundaries</li>
                      <li>Local deployment and data location</li>
                      <li>Licence activation states</li>
                    </ul>
                  </article>
                  <article className="scope-card">
                    <h3>
                      <ShieldCheck aria-hidden="true" /> Out of scope
                    </h3>
                    <ul>
                      <li>Load, stress and endurance testing</li>
                      <li>Security penetration testing</li>
                      <li>AI model accuracy benchmarking</li>
                      <li>Automated regression coverage</li>
                      <li>Multi-tenant or hosted deployment models</li>
                      <li>Operating-system certification beyond the supported build</li>
                    </ul>
                  </article>
                </div>
                <p className="case-note">
                  Out-of-scope does not mean unimportant. It means these areas
                  need separate expertise and evidence, and will not be implied
                  by this exercise.
                </p>
              </CaseSection>

              <CaseSection id="approach" number="03" title="Approach">
                <p>
                  The exercise follows five stages, from baseline requirements
                  to a signed decision. No stage has been executed yet; the
                  sequence is documented so the evidence has a clear trail.
                </p>
                <div className="roadmap">
                  <div className="roadmap-item">
                    <span className="roadmap-phase">Step 01</span>
                    <div>
                      <h3>Baseline the requirements</h3>
                      <p>Freeze the requirements and acceptance criteria under test; record the build version.</p>
                    </div>
                    <StatusBadge tone="planned" label="Planned" />
                  </div>
                  <div className="roadmap-item">
                    <span className="roadmap-phase">Step 02</span>
                    <div>
                      <h3>Design scenarios and cases</h3>
                      <p>One scenario per business flow; each case links to a requirement and an expected result.</p>
                    </div>
                    <StatusBadge tone="planned" label="Planned" />
                  </div>
                  <div className="roadmap-item">
                    <span className="roadmap-phase">Step 03</span>
                    <div>
                      <h3>Prepare the environment</h3>
                      <p>Clean local install, seeded test resumes, recruiter and administrator accounts, reset between runs.</p>
                    </div>
                    <StatusBadge tone="planned" label="Planned" />
                  </div>
                  <div className="roadmap-item">
                    <span className="roadmap-phase">Step 04</span>
                    <div>
                      <h3>Execute and record</h3>
                      <p>Expected versus actual, evidence captured, defects logged with reproduction steps.</p>
                    </div>
                    <StatusBadge tone="planned" label="Planned" />
                  </div>
                  <div className="roadmap-item">
                    <span className="roadmap-phase">Step 05</span>
                    <div>
                      <h3>Triage and decide</h3>
                      <p>Review open defects, agree acceptable conditions and record the recommendation.</p>
                    </div>
                    <StatusBadge tone="planned" label="Planned" />
                  </div>
                </div>
              </CaseSection>

              <CaseSection
                id="entry-exit"
                number="04"
                title="Entry and exit criteria"
              >
                <p>
                  Entry criteria protect the test window from starting before
                  the product and test data are ready. Exit criteria prevent a
                  sign-off from being given on the strength of a partial run.
                </p>
                <div className="scope-grid">
                  <article className="scope-card">
                    <h3>
                      <FileCheck2 aria-hidden="true" /> Entry criteria
                    </h3>
                    <ul>
                      <li>Build deployed on the agreed test hardware</li>
                      <li>Requirements and acceptance criteria baselined</li>
                      <li>Test resumes and role scenarios prepared</li>
                      <li>Recruiter and administrator accounts available</li>
                      <li>Environment reset and test window agreed</li>
                      <li>Participants briefed on scope and evidence</li>
                    </ul>
                  </article>
                  <article className="scope-card">
                    <h3>
                      <Flag aria-hidden="true" /> Exit criteria
                    </h3>
                    <ul>
                      <li>All high-priority scenarios executed</li>
                      <li>No open critical or high defects, or formal acceptance of the risk</li>
                      <li>Expected and actual results recorded for every executed case</li>
                      <li>Known limitations documented</li>
                      <li>Recommendation recorded by the product owner</li>
                      <li>Sign-off (or refusal) captured with date and build</li>
                    </ul>
                  </article>
                </div>
              </CaseSection>

              <CaseSection
                id="scenarios"
                number="05"
                title="Planned scenarios"
              >
                <p>
                  Each scenario uses a real AMVett feature and a business
                  outcome a recruiter would care about. Priorities indicate what
                  must pass before a pilot could be considered.
                </p>
                <DataTable
                  caption="Planned UAT scenarios"
                  columns={["ID", "Feature", "Scenario", "Priority"]}
                  rows={scenarios.map(([id, feature, scenario, priority]) => [
                    id,
                    <strong key={id}>{feature}</strong>,
                    scenario,
                    <span
                      key={`${id}-priority`}
                      className={`priority priority--${priority === "High" ? "must" : "should"}`}
                    >
                      {priority}
                    </span>,
                  ])}
                />
                <p className="case-note">
                  Scenario descriptions define intent. Detailed steps and
                  expected results live in the test cases and are not claimed as
                  executed.
                </p>
              </CaseSection>

              <CaseSection
                id="test-case"
                number="06"
                title="Test case format"
              >
                <p>
                  Test cases are structured so another tester could reproduce
                  them. The example below shows the template filled with planned
                  content; actual results remain blank until execution.
                </p>
                <DataTable
                  caption="UAT test case template for resume upload"
                  columns={["Field", "Planned content"]}
                  rows={[
                    ["Test case ID", "UAT-01-01"],
                    ["Requirement", "FR-01 — upload resumes against a role"],
                    ["Preconditions", "Recruiter signed in; role exists; supported resume file available"],
                    ["Steps", "1. Open the role. 2. Upload the resume. 3. Open the created candidate record."],
                    ["Expected result", "Candidate record created; original file attached; parse status visible"],
                    ["Actual result", "To be recorded during execution"],
                    ["Status / evidence", "Not run — screenshot and build version to be attached"],
                  ]}
                />
                <Callout tone="warn" title="Template, not a result">
                  <p>
                    The expected result is derived from the requirement. The
                    actual result stays empty until a real run, which is why no
                    test status is shown as passed.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="defect-log" number="07" title="Defect log">
                <p>
                  Defects will be logged with enough detail to reproduce them
                  without the tester. Severity reflects business impact, not
                  technical effort.
                </p>
                <DataTable
                  caption="Planned defect log fields"
                  columns={["Field", "Purpose"]}
                  rows={[
                    ["Defect ID", "Stable reference for the execution report"],
                    ["Title", "One-line statement of what went wrong"],
                    ["Linked test case", "Traceability back to the requirement"],
                    ["Severity", "Critical, high, medium or low"],
                    ["Steps to reproduce", "Exact sequence, including data and role"],
                    ["Expected vs actual", "What should have happened and what did"],
                    ["Evidence", "Screenshot, log excerpt or recording reference"],
                    ["Status and owner", "Open, in progress, fixed, retest, closed"],
                  ]}
                />
                <DataTable
                  caption="Defect severity definitions"
                  columns={["Severity", "Definition"]}
                  rows={[
                    ["Critical", "Blocks a core recruitment flow; no workaround; data at risk"],
                    ["High", "Major requirement unmet; workaround is costly or unreliable"],
                    ["Medium", "Requirement partly met; reasonable workaround exists"],
                    ["Low", "Cosmetic or minor usability issue with no material business impact"],
                  ]}
                />
                <p className="case-note">
                  No defects are logged yet. The page will never show invented
                  defect counts or resolutions.
                </p>
              </CaseSection>

              <CaseSection id="sign-off" number="08" title="Sign-off plan">
                <p>
                  Sign-off is a decision, not a formality. The execution report
                  will state what was tested, what passed, what remains open and
                  what risk the business is accepting.
                </p>
                <ul className="bullets">
                  <li>
                    <strong>Summary</strong> — build, environment, dates,
                    scenarios planned versus executed.
                  </li>
                  <li>
                    <strong>Open defects</strong> — severity, affected flows and
                    workarounds.
                  </li>
                  <li>
                    <strong>Recommendation</strong> — fit, fit with conditions,
                    or not fit.
                  </li>
                  <li>
                    <strong>Approval</strong> — product owner sign-off; in a
                    client context, the named business approver as well.
                  </li>
                </ul>
                <Callout tone="warn" title="No sign-off exists yet">
                  <p>
                    There is no execution and therefore no decision. This page
                    will be updated only when the testing has actually happened.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection
                id="publication"
                number="09"
                title="Deliverables"
              >
                <p>
                  The exercise is planned to produce eight artefacts. All are
                  currently placeholders; none are downloadable from this site
                  yet.
                </p>
                <DataTable
                  caption="Planned UAT deliverables"
                  columns={["Deliverable", "Contents", "Status"]}
                  rows={deliverables.map(([name, contents, status]) => [
                    <strong key={name}>{name}</strong>,
                    contents,
                    <StatusBadge key={`${name}-status`} tone="planned" label={status} dot={false} />,
                  ])}
                />
                <p className="case-note">
                  The AMVett case study describes the features these tests will
                  exercise.
                </p>
                <Callout title="Why publish a plan before results?">
                  <p>
                    Test planning is a business analysis skill in its own right.
                    Publishing the approach now shows how the work will be
                    judged; publishing invented results would show the opposite.
                  </p>
                </Callout>
              </CaseSection>

              <CaseFooterNav previous={previous} next={next} />

              <CaseDisclaimer>
                This UAT exercise is planned and has not been executed. No test
                results, pass rates, defect counts or sign-off are claimed.
                Deliverables will be published only when they exist.
              </CaseDisclaimer>
            </div>

            <CaseToc sections={sections} />
          </div>
        </div>
      </div>
    </>
  );
}
