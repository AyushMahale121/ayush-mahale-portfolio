/**
 * Documentation library.
 *
 * The business-analysis documents are real files under
 * public/documents/amvett. Technical documents remain under public/docs.
 * Planned entries do not link to a file.
 */

export const businessAnalysisDocuments = [
  {
    id: "AMV-BRD",
    order: "01",
    project: "AMVett",
    title: "Business Requirements Document",
    description:
      "Problem context, objectives, scope, stakeholders, business requirements, assumptions, constraints, risks and success criteria.",
    category: "Requirements",
    status: "completed",
    statusLabel: "Completed documentation",
    format: "PDF + MD",
    pdf: "/documents/amvett/01-AMVett-BRD.pdf",
    md: "/documents/amvett/01-AMVett-BRD.md",
    pages: 21,
  },
  {
    id: "AMV-FRD",
    order: "02",
    project: "AMVett",
    title: "Functional Requirements Document",
    description:
      "System overview, functional and non-functional requirements, user roles, workflows, inputs, outputs, error handling and business rules.",
    category: "Requirements",
    status: "completed",
    statusLabel: "Completed documentation",
    format: "PDF + MD",
    pdf: "/documents/amvett/02-AMVett-FRD.pdf",
    md: "/documents/amvett/02-AMVett-FRD.md",
    pages: 25,
  },
  {
    id: "AMV-STA",
    order: "03",
    project: "AMVett",
    title: "Stakeholder Analysis",
    description:
      "Stakeholder identification, interests, responsibilities, influence, communication approach and a power-interest matrix.",
    category: "Analysis",
    status: "draft",
    statusLabel: "Draft",
    format: "PDF + MD",
    pdf: "/documents/amvett/03-AMVett-Stakeholder-Analysis.pdf",
    md: "/documents/amvett/03-AMVett-Stakeholder-Analysis.md",
    pages: 14,
  },
  {
    id: "AMV-US",
    order: "04",
    project: "AMVett",
    title: "User Stories and Acceptance Criteria",
    description:
      "Role-based stories for authentication, upload, extraction, candidate management, AI-assisted screening and shortlisting, with Given/When/Then criteria.",
    category: "Requirements",
    status: "completed",
    statusLabel: "Completed documentation",
    format: "PDF + MD",
    pdf: "/documents/amvett/04-AMVett-User-Stories-Acceptance-Criteria.pdf",
    md: "/documents/amvett/04-AMVett-User-Stories-Acceptance-Criteria.md",
    pages: 23,
  },
  {
    id: "AMV-PA",
    order: "05",
    project: "AMVett",
    title: "AS-IS and TO-BE Process Analysis",
    description:
      "Conceptual manual workflow compared with the implemented AMVett workflow, with process diagrams, handoffs, controls and exception paths.",
    category: "Analysis",
    status: "draft",
    statusLabel: "Draft",
    format: "PDF + MD + SVG",
    pdf: "/documents/amvett/05-AMVett-As-Is-To-Be-Process-Analysis.pdf",
    md: "/documents/amvett/05-AMVett-As-Is-To-Be-Process-Analysis.md",
    pages: 15,
  },
  {
    id: "AMV-UAT",
    order: "06",
    project: "AMVett",
    title: "UAT Test Plan and Test Cases",
    description:
      "UAT objectives, scope, entry and exit criteria, 30 test cases, defect log and sign-off templates. No test is marked as passed.",
    category: "Testing",
    status: "template",
    statusLabel: "Template",
    format: "PDF + MD",
    pdf: "/documents/amvett/06-AMVett-UAT-Test-Plan-and-Test-Cases.pdf",
    md: "/documents/amvett/06-AMVett-UAT-Test-Plan-and-Test-Cases.md",
    pages: 20,
  },
];

export const technicalDocuments = [
  {
    id: "AMV-OVERVIEW",
    project: "AMVett",
    title: "AMVett Product Overview",
    description:
      "Overview presentation covering the recruitment product, workflows and local deployment model.",
    format: "PPTX",
    status: "published",
    category: "Product",
    href: "/docs/amvett-overview.pptx",
  },
  {
    id: "AMV-LOCAL",
    project: "AMVett",
    title: "Local Edition Guide",
    description:
      "Installation, local operation, backup, restore and deployment notes for the local edition.",
    format: "MD",
    status: "published",
    category: "Technical",
    href: "/docs/amvett-local-edition.md",
  },
  {
    id: "AMV-LICENCE",
    project: "AMVett",
    title: "Licensing Documentation",
    description:
      "Offline licensing, activation, validation and customer-controlled licence handling.",
    format: "MD",
    status: "published",
    category: "Technical",
    href: "/docs/amvett-licensing.md",
  },
  {
    id: "AMV-INSTALL",
    project: "AMVett",
    title: "Installer Guide",
    description:
      "Packaging and installation steps for the AMVett desktop application.",
    format: "MD",
    status: "published",
    category: "Technical",
    href: "/docs/amvett-installer.md",
  },
  {
    id: "AMV-INSTALL-REPORT",
    project: "AMVett",
    title: "Installer Test Report",
    description: "Recorded installer and packaging verification results.",
    format: "MD",
    status: "published",
    category: "Testing",
    href: "/docs/amvett-installer-report.md",
  },
  {
    id: "AMV-ROADMAP",
    project: "AMVett",
    title: "Local Edition Roadmap",
    description: "Planned local-edition improvements and follow-up work.",
    format: "MD",
    status: "published",
    category: "Product",
    href: "/docs/amvett-local-roadmap.md",
  },
  {
    id: "AMV-SETUP",
    project: "AMVett",
    title: "Production Setup Notes",
    description: "Production setup and release notes for the AMVett application.",
    format: "MD",
    status: "published",
    category: "Technical",
    href: "/docs/amvett-production-setup.md",
  },
];

export const plannedDocuments = [
  {
    id: "ICY-PRD",
    project: "ICY",
    title: "Product Requirements",
    description: "Problem, objectives, users and functional requirements for ICY.",
    format: "PDF / MD",
    status: "planned",
    category: "Requirements",
  },
  {
    id: "ICY-ARCH",
    project: "ICY",
    title: "System Architecture",
    description: "Desktop, web and provider architecture for ICY.",
    format: "PDF / SVG",
    status: "planned",
    category: "Architecture",
  },
  {
    id: "ICY-FUNC",
    project: "ICY",
    title: "Functional Documentation",
    description:
      "Agent actions, filesystem tools, command execution and memory.",
    format: "PDF / MD",
    status: "planned",
    category: "Requirements",
  },
  {
    id: "ICY-WORKFLOW",
    project: "ICY",
    title: "Workflow Documentation",
    description:
      "Plan and build workflows, approval boundaries and review steps.",
    format: "PDF / SVG",
    status: "planned",
    category: "Analysis",
  },
];

/** Kept for any future consumer that wants one flat list. */
export const documents = [
  ...businessAnalysisDocuments,
  ...technicalDocuments,
  ...plannedDocuments,
];
