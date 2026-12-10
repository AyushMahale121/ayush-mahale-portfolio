/**
 * Documentation library.
 *
 * Every entry is a placeholder until the real artefact exists. Cards are not
 * links, so no visitor ever hits a dead download. When a document is ready,
 * add `href` and flip `status` to "published".
 */
export const documents = [
  {
    id: "BRD",
    title: "Business Requirements Document",
    description: "Problem context, objectives, scope and business requirements for AMVett.",
    format: "PDF / DOCX",
    status: "planned",
    category: "Requirements",
  },
  {
    id: "FRD",
    title: "Functional Requirements Document",
    description: "Functional and non-functional requirements with priorities and acceptance criteria.",
    format: "PDF / DOCX",
    status: "planned",
    category: "Requirements",
  },
  {
    id: "STK",
    title: "Stakeholder Analysis",
    description: "Stakeholders, interests, influence and engagement approach.",
    format: "PDF / XLSX",
    status: "planned",
    category: "Analysis",
  },
  {
    id: "PFD",
    title: "Process Flow Diagrams",
    description: "As-Is and To-Be recruitment workflows, drawn in Draw.io.",
    format: "PDF / SVG",
    status: "planned",
    category: "Analysis",
  },
  {
    id: "US",
    title: "User Stories",
    description: "Role-based stories with priorities and links to acceptance criteria.",
    format: "PDF / XLSX",
    status: "planned",
    category: "Requirements",
  },
  {
    id: "SQL",
    title: "SQL Analysis",
    description: "Queries and documented findings from the recruitment analytics dataset.",
    format: "SQL / PDF",
    status: "planned",
    category: "Analytics",
  },
  {
    id: "PBI",
    title: "Power BI Dashboard",
    description: "Interactive recruitment funnel and source-performance dashboard.",
    format: "PBIX / PDF",
    status: "planned",
    category: "Analytics",
  },
  {
    id: "UAT",
    title: "UAT Test Documentation",
    description: "Test plan, scenarios, cases, defect log, execution report and sign-off.",
    format: "PDF / XLSX",
    status: "planned",
    category: "Testing",
  },
];
