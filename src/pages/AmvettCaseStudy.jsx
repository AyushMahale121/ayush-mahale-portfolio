import {
  Briefcase,
  FileText,
  ListChecks,
  Lock,
  Monitor,
  ScanSearch,
  Search,
  UserCheck,
  Users,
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
  FlowCompare,
  Gherkin,
} from "../components/CaseStudy";
import { getProject, projectNeighbours } from "../data/projects";
import { usePageMeta } from "../lib/seo";

const project = getProject("amvett");
const { previous, next } = projectNeighbours("amvett");

const sections = [
  { id: "business-problem", label: "Business problem" },
  { id: "objectives", label: "Project objectives" },
  { id: "users", label: "Target users" },
  { id: "stakeholders", label: "Stakeholder analysis" },
  { id: "functional-requirements", label: "Functional requirements" },
  { id: "non-functional-requirements", label: "Non-functional requirements" },
  { id: "workflows", label: "As-Is and To-Be workflows" },
  { id: "user-stories", label: "User stories" },
  { id: "acceptance-criteria", label: "Acceptance criteria" },
  { id: "solution", label: "Solution overview" },
  { id: "screens", label: "Product screens" },
  { id: "testing", label: "Testing approach" },
  { id: "lessons", label: "Lessons learned" },
  { id: "demonstrates", label: "What this demonstrates" },
];

const functionalRequirements = [
  ["FR-01", "Upload resumes against a specific role, retaining the original file", "Must"],
  ["FR-02", "Parse resume content into structured candidate details for review", "Must"],
  ["FR-03", "Present AI-assisted relevance signals to support recruiter screening", "Must"],
  ["FR-04", "Create, view and update candidate records across roles", "Must"],
  ["FR-05", "Shortlist candidates per role and record the decision and status", "Must"],
  ["FR-06", "Authenticate recruiters and administrators with role-based access", "Must"],
  ["FR-07", "Run on customer-controlled hardware in a local deployment", "Must"],
  ["FR-08", "Keep candidate data inside the customer's environment, with export and backup paths", "Must"],
  ["FR-09", "Activate and manage a product licence", "Should"],
  ["FR-10", "Show the pipeline state of candidates for an open role", "Should"],
];

const nonFunctionalRequirements = [
  ["NFR-01", "Local-first operation", "Day-to-day recruitment work does not depend on a vendor cloud service."],
  ["NFR-02", "Data ownership", "The customer controls where candidate data is stored and backed up."],
  ["NFR-03", "Access control", "Candidate data is available only to authenticated, authorised users."],
  ["NFR-04", "Usability", "Core recruiter flows are comprehensible without formal training; validated in UAT."],
  ["NFR-05", "Reliability", "Failures produce clear states and do not silently discard candidate data."],
  ["NFR-06", "Maintainability", "Modules are separated and diagnostic logging exists for support."],
  ["NFR-07", "Performance", "Screens remain interactive on modest office hardware; thresholds set with UAT."],
  ["NFR-08", "Privacy", "Resume data is processed only for recruitment purposes."],
];

const stories = [
  {
    id: "US-01",
    article: "a",
    role: "recruiter",
    want: "upload several resumes against a role in one place",
    so: "candidate records are created without manual filing",
    priority: "Must",
  },
  {
    id: "US-02",
    article: "a",
    role: "recruiter",
    want: "see the details extracted from a resume",
    so: "I can verify what the system understood before relying on it",
    priority: "Must",
  },
  {
    id: "US-03",
    article: "a",
    role: "recruiter",
    want: "see AI-assisted relevance signals on each candidate",
    so: "I can prioritise review without skipping anyone",
    priority: "Must",
  },
  {
    id: "US-04",
    article: "a",
    role: "recruiter",
    want: "shortlist a candidate and update their status",
    so: "the pipeline reflects my decision",
    priority: "Must",
  },
  {
    id: "US-05",
    article: "an",
    role: "administrator",
    want: "control who can access candidate data",
    so: "only authorised staff can view or change it",
    priority: "Must",
  },
  {
    id: "US-06",
    article: "an",
    role: "administrator",
    want: "keep candidate data on our own infrastructure",
    so: "we retain control and can manage our own backups",
    priority: "Must",
  },
];

const modules = [
  {
    icon: FileText,
    title: "Resume intake",
    text: "Uploads grouped by role, with the original file retained alongside the record.",
  },
  {
    icon: Search,
    title: "Parsing",
    text: "Extracts structured candidate details for the recruiter to verify.",
  },
  {
    icon: ScanSearch,
    title: "AI-assisted screening",
    text: "Surfaces relevance signals to prioritise review; the recruiter decides.",
  },
  {
    icon: ListChecks,
    title: "Candidate pipeline",
    text: "Shortlists and status per role, with the decision attached to the candidate.",
  },
  {
    icon: Lock,
    title: "Access control",
    text: "Authenticated recruiter and administrator access to candidate data.",
  },
  {
    icon: Monitor,
    title: "Local deployment & licensing",
    text: "Installed on customer hardware with licence activation and support diagnostics.",
  },
];

export default function AmvettCaseStudy() {
  usePageMeta({
    title: "AMVett case study — Recruitment Management & Resume Screening",
    description:
      "A business analysis case study of AMVett: problem framing, objectives, stakeholders, functional and non-functional requirements, As-Is and To-Be workflows, user stories, acceptance criteria, solution design and testing approach.",
  });

  return (
    <>
      <CaseHero
        project={project}
        summary="Recruitment management and AI-powered resume screening software, designed for recruitment agencies and HR teams — bringing resume intake, screening, candidate management and shortlisting into one customer-controlled system. Independently conceptualised and developed."
        meta={[
          {
            label: "Role",
            value: "Independent product conceptualisation & development",
          },
          { label: "Context", value: "Independent product project" },
          {
            label: "Core tools",
            value: "Product definition · workflow design · functional testing",
          },
          { label: "Product stage", value: "Built, in active evolution" },
        ]}
      />

      <div className="case-body">
        <div className="container">
          <div className="case-layout">
            <div className="case-content">
              <CaseSection
                id="business-problem"
                number="01"
                title="Business problem"
              >
                <p>
                  Recruitment agencies and in-house HR teams work with a high
                  volume of candidate documents. Resumes arrive as email
                  attachments, downloads and forwarded files, and the first pass
                  — reading enough of each one to decide whether it deserves
                  attention — is manual, repetitive work.
                </p>
                <p>
                  The harder problem is not reading speed. It is that the
                  decision trail is fragmented: which role a candidate was
                  considered for, why they were shortlisted and what happened
                  next often live in inboxes and personal folders. Handovers and
                  reporting then depend on reconstructing that history.
                </p>
                <p>
                  Smaller agencies also care about where candidate data sits.
                  Sending every resume to a third-party service, or depending on
                  an internet connection for day-to-day work, is not always an
                  acceptable trade-off.
                </p>
                <Callout title="Problem statement">
                  Recruitment teams need a single, locally controlled place to
                  receive, screen, shortlist and track candidates — without
                  losing the recruiter&apos;s judgement in the process.
                </Callout>
                <p className="case-note">
                  No customer research, usage statistics or business outcomes
                  are claimed here. This problem statement is the design
                  rationale for an independent product.
                </p>
              </CaseSection>

              <CaseSection
                id="objectives"
                number="02"
                title="Project objectives"
              >
                <ul className="bullets">
                  <li>
                    Bring resume intake and candidate records into one
                    role-oriented workflow.
                  </li>
                  <li>
                    Reduce repetitive first-pass reading by parsing resumes and
                    presenting AI-assisted relevance signals.
                  </li>
                  <li>
                    Keep the recruiter in control: screening supports
                    shortlisting, it does not silently reject people.
                  </li>
                  <li>
                    Make pipeline status and candidate decisions visible for
                    each open role.
                  </li>
                  <li>
                    Keep candidate data on the customer&apos;s own
                    infrastructure, with a clear path to backup and export.
                  </li>
                  <li>
                    Package and license the product so a team can install and
                    operate it locally.
                  </li>
                </ul>
                <Callout tone="warn" title="Targets stay qualitative">
                  <p>
                    These objectives deliberately contain no percentage targets,
                    adoption claims or revenue goals. Those numbers would need
                    real customer baselines, which this independent project does
                    not have.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="users" number="03" title="Target users">
                <p>
                  Three groups interact with the product. Candidates are
                  represented as data subjects rather than system users, so
                  their data handling is treated as a product requirement.
                </p>
                <div className="persona-grid">
                  <article className="persona">
                    <Users aria-hidden="true" />
                    <h3>Recruiter</h3>
                    <p className="persona-tag">Primary user</p>
                    <p>
                      Screens incoming resumes, shortlists candidates and tracks
                      progress for open roles. Works in the product daily.
                    </p>
                  </article>
                  <article className="persona">
                    <Briefcase aria-hidden="true" />
                    <h3>Agency administrator</h3>
                    <p className="persona-tag">Buyer & administrator</p>
                    <p>
                      Owns the installation, user access and candidate data.
                      Needs local control, licence management and a clear record
                      of who can see what.
                    </p>
                  </article>
                  <article className="persona">
                    <UserCheck aria-hidden="true" />
                    <h3>Hiring stakeholder</h3>
                    <p className="persona-tag">Secondary user</p>
                    <p>
                      Reviews shortlisted candidates for a role. Needs a concise
                      view without operating the system or handling raw files.
                    </p>
                  </article>
                </div>
              </CaseSection>

              <CaseSection
                id="stakeholders"
                number="04"
                title="Stakeholder analysis"
              >
                <p>
                  Influence and interest determine how each group is engaged.
                  The analysis below shaped which decisions needed explicit
                  requirements and which needed simpler communication.
                </p>
                <DataTable
                  caption="Stakeholders, interests, influence and engagement approach"
                  columns={["Stakeholder", "Interest", "Influence", "Engagement approach"]}
                  rows={[
                    [
                      "Recruiter",
                      "High — daily workload and screening quality",
                      "High — decides whether the product fits the work",
                      "Co-design the shortlisting flow; primary participant in UAT",
                    ],
                    [
                      "Agency administrator",
                      "High — data control, access and licensing",
                      "High — approves adoption and installation",
                      "Keep deployment and permission boundaries explicit; provide diagnostics",
                    ],
                    [
                      "Hiring stakeholder",
                      "Medium — needs reliable shortlists, not raw screening",
                      "Medium — can reject candidates or the process",
                      "Simple shortlist view; no exposure to resume files or admin functions",
                    ],
                    [
                      "Candidate",
                      "High — personal data and fair consideration",
                      "Low — does not operate the system",
                      "Limit data use to recruitment, keep it local, avoid automated rejection",
                    ],
                    [
                      "Implementation / support",
                      "Medium — installs, updates and troubleshoots",
                      "Low — but determines recoverability",
                      "Installation record, logs and a support bundle rather than guesswork",
                    ],
                  ]}
                />
              </CaseSection>

              <CaseSection
                id="functional-requirements"
                number="05"
                title="Functional requirements"
              >
                <p>
                  Ten product-level requirements describe what the system must
                  let a recruiter or administrator do. They are reconstructed
                  for this case study from the working product, not copied from
                  an internal specification.
                </p>
                <DataTable
                  caption="Functional requirements and priorities"
                  columns={["ID", "Requirement", "Priority"]}
                  rows={functionalRequirements.map(([id, requirement, priority]) => [
                    id,
                    requirement,
                    <span
                      key={id}
                      className={`priority priority--${priority.toLowerCase()}`}
                    >
                      {priority}
                    </span>,
                  ])}
                />
                <p className="case-note">
                  Must-have requirements define the minimum useful product.
                  Should-have requirements improve the operating model but do not
                  block a pilot.
                </p>
              </CaseSection>

              <CaseSection
                id="non-functional-requirements"
                number="06"
                title="Non-functional requirements"
              >
                <p>
                  Non-functional requirements carry much of the product&apos;s
                  value: local deployment and data ownership are not
                  implementation details, they are reasons a team would choose
                  AMVett.
                </p>
                <DataTable
                  caption="Non-functional requirements and rationale"
                  columns={["ID", "Quality attribute", "Requirement"]}
                  rows={nonFunctionalRequirements.map(([id, attribute, requirement]) => [
                    id,
                    <strong key={id}>{attribute}</strong>,
                    requirement,
                  ])}
                />
                <Callout tone="warn" title="Thresholds are not invented">
                  <p>
                    Performance and usability acceptance thresholds will be set
                    with real users during UAT rather than fabricated for this
                    page. No measured benchmarks are claimed.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection
                id="workflows"
                number="07"
                title="As-Is and To-Be workflows"
              >
                <p>
                  The workflow comparison was the point where the product scope
                  became concrete. Reading resumes was only one step; the
                  handover and the record of the decision were equally
                  important.
                </p>
                <FlowCompare
                  asIsNote="Conceptual As-Is workflow. No client process was observed or measured for this case study."
                  asIs={[
                    {
                      title: "Intake",
                      detail: "Resumes arrive through email, messaging and downloads in mixed formats.",
                    },
                    {
                      title: "Folders, not records",
                      detail: "Files sit in inboxes and personal folders without a stable candidate view.",
                    },
                    {
                      title: "Manual first pass",
                      detail: "A recruiter reads each resume to judge relevance before deciding anything.",
                    },
                    {
                      title: "Shortlist in email or spreadsheets",
                      detail: "Decisions and reasons are recorded outside the files they refer to.",
                    },
                    {
                      title: "Manual reporting",
                      detail: "Pipeline status and handovers are reconstructed from scattered sources.",
                    },
                  ]}
                  toBeNote="Target workflow for the product. This describes intended use, not a claim that every customer follows it today."
                  toBe={[
                    {
                      title: "Intake",
                      detail: "Resumes are uploaded against a role and kept with the candidate record.",
                    },
                    {
                      title: "Parse",
                      detail: "Structured candidate details are extracted for the recruiter to verify.",
                    },
                    {
                      title: "Screen",
                      detail: "AI-assisted signals help prioritise review; the recruiter makes the call.",
                    },
                    {
                      title: "Shortlist",
                      detail: "The decision and status are recorded on the candidate, not in a separate thread.",
                    },
                    {
                      title: "Track",
                      detail: "Pipeline state per role is visible to authorised users.",
                    },
                    {
                      title: "Own",
                      detail: "Candidate data remains on the customer's own infrastructure with backup and export.",
                    },
                  ]}
                />
              </CaseSection>

              <CaseSection id="user-stories" number="08" title="User stories">
                <p>
                  Stories are written from the perspective of the person doing
                  the work, and each one names what the system enables rather
                  than which screen to build.
                </p>
                <div className="story-grid">
                  {stories.map((story) => (
                    <article key={story.id} className="story">
                      <div className="story-top">
                        <span className="story-id">{story.id}</span>
                        <span
                          className={`priority priority--${story.priority.toLowerCase()}`}
                        >
                          {story.priority}
                        </span>
                      </div>
                      <p>
                        <span className="story-role">
                          As {story.article} {story.role},
                        </span>{" "}
                        I want to {story.want}, so that {story.so}.
                      </p>
                    </article>
                  ))}
                </div>
              </CaseSection>

              <CaseSection
                id="acceptance-criteria"
                number="09"
                title="Acceptance criteria"
              >
                <p>
                  Criteria are written as testable conditions. They cover the
                  main path, the decision the recruiter owns, and the access
                  boundary — the three places where a working demo can still be
                  wrong.
                </p>

                <Gherkin
                  title="FR-01 · Resume upload"
                  steps={[
                    { keyword: "Given", text: "a recruiter is signed in and a role exists" },
                    { keyword: "And", text: "the resume file is in a supported format" },
                    { keyword: "When", text: "the recruiter uploads it against the role" },
                    { keyword: "Then", text: "a candidate record is created with the original file attached" },
                    { keyword: "And", text: "the parse status is visible on that record" },
                  ]}
                />

                <Gherkin
                  title="FR-05 · Shortlisting decision"
                  steps={[
                    { keyword: "Given", text: "a candidate has been screened for a role" },
                    { keyword: "When", text: "the recruiter marks the candidate as shortlisted" },
                    { keyword: "Then", text: "the candidate's status is recorded as Shortlisted" },
                    { keyword: "And", text: "the decision is visible to authorised users for that role" },
                    { keyword: "And", text: "no other candidate's status is changed" },
                  ]}
                />

                <Gherkin
                  title="FR-06 · Access boundary"
                  steps={[
                    { keyword: "Given", text: "a visitor is not authenticated" },
                    { keyword: "When", text: "they request a candidate record or resume file" },
                    { keyword: "Then", text: "access is denied" },
                    { keyword: "And", text: "no candidate personal data is returned" },
                  ]}
                />
              </CaseSection>

              <CaseSection id="solution" number="10" title="Solution overview">
                <p>
                  AMVett is a locally deployed recruitment workspace. Resumes,
                  candidate records, screening signals and shortlist decisions
                  live together, and the customer operates the installation
                  rather than handing data to a vendor cloud.
                </p>
                <div className="module-grid">
                  {modules.map((module) => {
                    const Icon = module.icon;
                    return (
                      <article key={module.title} className="module">
                        <Icon aria-hidden="true" />
                        <h3>{module.title}</h3>
                        <p>{module.text}</p>
                      </article>
                    );
                  })}
                </div>
                <Callout title="The role of AI in the product">
                  <p>
                    Screening is positioned as decision support. The intended
                    flow is that a recruiter reviews relevance signals and makes
                    the shortlisting decision; the product is not designed to
                    auto-reject candidates. Accuracy benchmarks are not
                    published because they have not been formally measured.
                  </p>
                </Callout>
                <p>
                  Data ownership runs through the solution rather than sitting
                  in a privacy note: candidate data stays in the customer&apos;s
                  environment, can be backed up and exported, and remains
                  subject to the customer&apos;s access rules.
                </p>
              </CaseSection>

              <CaseSection id="screens" number="11" title="Product screens">
                <p>
                  Screens from the running AMVett application. They show the
                  dashboard, job list, job detail, candidate record and system
                  settings. Captions describe what each screen demonstrates.
                </p>
                <CaseShot
                  src="/projects/amvett/dashboard.webp"
                  alt="AMVett dashboard with active job, candidate and pipeline counts."
                  caption="Dashboard: active jobs, candidate totals, shortlisted and rejected counts, plus pipeline stage counts."
                />
                <CaseShot
                  src="/projects/amvett/jobs.webp"
                  alt="AMVett jobs list with status, candidate counts and average scores."
                  caption="Jobs: open roles with candidate counts, shortlisted counts and average screening scores."
                />
                <CaseShot
                  src="/projects/amvett/job-detail.webp"
                  alt="AMVett job detail with analysis, required and preferred skills."
                  caption="Job detail: role analysis and required and preferred skills used for screening."
                />
                <CaseShot
                  src="/projects/amvett/candidate-detail.webp"
                  alt="AMVett candidate profile with extracted details and skills."
                  caption="Candidate record: extracted experience, education, skills, companies and projects."
                />
                <CaseShot
                  src="/projects/amvett/settings-system.webp"
                  alt="AMVett system settings with backup and application mode."
                  caption="System settings: local backup, restore and single-PC or office-network mode."
                />
              </CaseSection>

              <CaseSection id="testing" number="12" title="Testing approach">
                <p>
                  Testing was approached from requirements down, so that each
                  check could be traced back to something the product promised
                  to do. The approach is functional and manual on the current
                  build.
                </p>
                <ul className="bullets">
                  <li>
                    <strong>Requirement walkthrough</strong> — each functional
                    requirement mapped to a reachable product path before deeper
                    testing.
                  </li>
                  <li>
                    <strong>Scenario-based functional testing</strong> — happy
                    paths plus unsupported or corrupt files, duplicate
                    candidates, empty parses and permission boundaries.
                  </li>
                  <li>
                    <strong>Data verification</strong> — candidate details and
                    status changes checked against the uploaded source; data
                    location checked against the local-deployment requirement.
                  </li>
                  <li>
                    <strong>Access and licence states</strong> — signed-out
                    requests, role restrictions, licensed and unlicensed
                    behaviour.
                  </li>
                  <li>
                    <strong>User acceptance testing</strong> — planned as a
                    separate exercise with recruiter and administrator
                    workflows (Project 03); not yet executed.
                  </li>
                </ul>

                <DataTable
                  caption="Requirements coverage in the testing approach"
                  columns={["Area", "Requirement", "What is checked"]}
                  rows={[
                    ["Upload", "FR-01", "Supported files, original retained, record created"],
                    ["Parsing", "FR-02 / FR-03", "Extracted fields verifiable; screening signals reviewable"],
                    ["Pipeline", "FR-04 / FR-05 / FR-10", "Candidate state and shortlist decision persist and display"],
                    ["Access", "FR-06 / FR-08", "Signed-out denial, role boundaries, local data location"],
                    ["Deployment", "FR-07 / FR-09", "Local install, licence activation and failure states"],
                  ]}
                />

                <Callout tone="warn" title="What is not claimed">
                  <p>
                    No pass rate, defect count or test evidence is published on
                    this page. Functional testing has been part of the build;
                    the separate UAT exercise has not been executed, so its
                    results do not exist yet.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="lessons" number="13" title="Lessons learned">
                <div className="lesson-list">
                  <article className="lesson">
                    <span className="lesson-num">01</span>
                    <div>
                      <h3>The first specification is a hypothesis</h3>
                      <p>
                        Building the product changed what mattered. The candidate
                        record, the decision trail and the data location turned
                        out to need as much definition as the screening feature
                        itself.
                      </p>
                    </div>
                  </article>
                  <article className="lesson">
                    <span className="lesson-num">02</span>
                    <div>
                      <h3>Workflows expose gaps that screens hide</h3>
                      <p>
                        Mapping As-Is and To-Be made the handover between
                        recruiter and administrator explicit — a step that a
                        feature list would have missed entirely.
                      </p>
                    </div>
                  </article>
                  <article className="lesson">
                    <span className="lesson-num">03</span>
                    <div>
                      <h3>Acceptance criteria protect scope</h3>
                      <p>
                        Writing Given/When/Then forced edge cases into the open:
                        unauthorised access, invalid files and empty parses had
                        to be decided before they were built.
                      </p>
                    </div>
                  </article>
                  <article className="lesson">
                    <span className="lesson-num">04</span>
                    <div>
                      <h3>Data ownership is a product feature</h3>
                      <p>
                        For the target user, local deployment is not a technical
                        footnote. It changes the sales conversation, the support
                        model and the definition of done.
                      </p>
                    </div>
                  </article>
                  <article className="lesson">
                    <span className="lesson-num">05</span>
                    <div>
                      <h3>Testing is where requirements become honest</h3>
                      <p>
                        Edge-case testing exposed ambiguous requirements faster
                        than review did. The next step is structured UAT with
                        real recruiter workflows, not more features.
                      </p>
                    </div>
                  </article>
                </div>
              </CaseSection>

              <CaseSection
                id="demonstrates"
                number="14"
                title="What this case study demonstrates"
              >
                <p>
                  The mapping below connects business analysis competencies to
                  concrete artefacts in this study, rather than listing skills
                  in isolation.
                </p>
                <DataTable
                  caption="Business analysis competencies demonstrated in this case study"
                  columns={["Competency", "Where it appears"]}
                  rows={[
                    ["Business problem identification", "Problem statement and project objectives"],
                    ["Requirements analysis", "Ten functional and eight non-functional requirements"],
                    ["Functional specifications", "Modules, user stories and acceptance criteria"],
                    ["Workflow design", "As-Is and To-Be recruitment flows"],
                    ["Product decisions", "AI as decision support; local-first deployment"],
                    ["SDLC understanding", "Iterative build, functional testing and planned UAT"],
                    ["Functional testing", "Requirement-mapped testing approach and coverage table"],
                  ]}
                />
                <p className="case-note">
                  The full product feature set is described on this page; no
                  customer count, revenue, adoption figure or measured business
                  outcome is claimed anywhere.
                </p>
              </CaseSection>

              <CaseFooterNav previous={previous} next={next} />

              <CaseDisclaimer>
                AMVett is an independently developed product project. This case
                study documents its design rationale, requirements and testing
                approach. It does not claim customer numbers, revenue, adoption,
                AI accuracy benchmarks or measured business outcomes.
              </CaseDisclaimer>
            </div>

            <CaseToc sections={sections} />
          </div>
        </div>
      </div>
    </>
  );
}
