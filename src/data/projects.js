/**
 * The three featured projects.
 *
 * Status language is deliberate: AMVett exists and is evolving; the analytics
 * dashboard and the UAT exercise are planned work in progress. Nothing here
 * claims adoption, revenue, customers or completed testing.
 */
export const projects = [
  {
    slug: "amvett",
    number: "01",
    title: "AMVett",
    fullTitle: "AMVett — Recruitment Management & AI-Powered Resume Screening",
    kicker: "Recruitment software · Independent product",
    status: { label: "Built & evolving", tone: "live" },
    summary:
      "An independently developed recruitment software solution designed for recruitment agencies and HR teams — bringing resume intake, AI-assisted screening, candidate management and shortlisting into one customer-controlled system.",
    role: "Independent Product Conceptualisation & Development",
    timeline: "Independent project · ongoing",
    tools: ["Product definition", "Workflow design", "Functional testing"],
    features: [
      "Resume uploading",
      "Resume parsing",
      "AI-assisted resume screening",
      "Candidate shortlisting",
      "Candidate management",
      "Recruiter authentication",
      "Local deployment",
      "Customer-controlled data storage",
      "Licensing system",
    ],
    competencies: [
      "Business problem identification",
      "Requirements analysis",
      "Functional specifications",
      "Workflow design",
      "Product decisions",
      "SDLC understanding",
      "Functional testing",
    ],
    path: "/work/amvett",
    accent: "screening",
  },
  {
    slug: "recruitment-analytics",
    number: "02",
    title: "Recruitment Analytics",
    fullTitle: "Recruitment Analytics Dashboard — SQL & Power BI",
    kicker: "Data analytics · Planned project",
    status: { label: "In progress", tone: "progress" },
    summary:
      "A recruitment analytics project designed to analyse recruitment performance using structured candidate data — from application volume through to the hiring funnel. The dashboard and SQL analysis are being built; no results are published yet.",
    role: "Independent learning project",
    timeline: "In progress · beginner level",
    tools: ["SQL", "Microsoft Power BI", "Microsoft Excel"],
    features: [
      "Application volume analysis",
      "Resume screening conversion",
      "Shortlisting conversion",
      "Interview conversion",
      "Recruitment source analysis",
      "Hiring performance",
      "Recruitment funnel analysis",
    ],
    competencies: [
      "Metric definition",
      "Data modelling",
      "SQL querying",
      "Dashboard design",
      "Funnel analysis",
      "Data storytelling",
    ],
    path: "/work/recruitment-analytics",
    accent: "analytics",
    note: "Beginner in SQL and Power BI. The project is labelled In Progress until the actual dashboard and SQL analysis are complete.",
  },
  {
    slug: "user-acceptance-testing",
    number: "03",
    title: "User Acceptance Testing",
    fullTitle: "AMVett — User Acceptance Testing Case Study",
    kicker: "Quality assurance · Planned project",
    status: { label: "In progress", tone: "progress" },
    summary:
      "A practical UAT exercise designed to validate whether AMVett meets recruiter and administrator business requirements — covering test planning, scenarios, test cases, defect logging and sign-off. Testing has not yet been executed, so no results are published.",
    role: "Independent tester & documenter",
    timeline: "In progress · not yet executed",
    tools: ["UAT test plan", "Test scenarios", "Defect log"],
    features: [
      "UAT Test Plan",
      "Test Scenarios",
      "Test Cases",
      "Expected Results",
      "Actual Results",
      "Defect Log",
      "Test Execution Report",
      "UAT Sign-off",
    ],
    competencies: [
      "Test planning",
      "Scenario design",
      "Acceptance criteria",
      "Defect documentation",
      "Requirements traceability",
      "Stakeholder sign-off",
    ],
    path: "/work/user-acceptance-testing",
    accent: "testing",
    note: "Planned deliverables only. No test execution results or fabricated pass rates appear on this site.",
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);

export const projectNeighbours = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
};
