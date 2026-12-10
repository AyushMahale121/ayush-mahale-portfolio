/**
 * Skills are grouped and labelled honestly.
 *
 * `level` maps to one of: applied | developing | learning | confirm.
 * No percentages, no "expert" claims for work still being learned.
 */
export const skillGroups = [
  {
    id: "business-analysis",
    title: "Business Analysis",
    icon: "compass",
    note: "Applied while defining and building AMVett.",
    items: [
      { name: "Requirements gathering", level: "applied" },
      { name: "Business process analysis", level: "applied" },
      { name: "Functional requirements", level: "applied" },
      { name: "BRD / FRD", level: "developing" },
      { name: "User stories", level: "applied" },
      { name: "Acceptance criteria", level: "applied" },
      { name: "Stakeholder analysis", level: "developing" },
      { name: "SDLC", level: "applied" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: "chart",
    note: "Actively learning, with a planned analytics project.",
    items: [
      { name: "SQL", level: "learning", detail: "Currently learning" },
      { name: "Microsoft Power BI", level: "learning", detail: "Currently learning" },
      { name: "Microsoft Excel", level: "confirm", detail: "Level to be confirmed" },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    icon: "test",
    note: "Grounded in practical work on AMVett.",
    items: [
      { name: "User acceptance testing", level: "learning", detail: "Learning through a practical project" },
      { name: "Functional testing", level: "applied" },
      { name: "Test case documentation", level: "developing" },
      { name: "Defect management", level: "developing" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "tool",
    note: "The working toolkit behind the projects.",
    items: [
      { name: "Draw.io", level: "applied" },
      { name: "GitHub", level: "applied" },
      { name: "Jira", level: "learning", detail: "Learning" },
      { name: "VS Code", level: "applied" },
    ],
  },
];

export const levelLabels = {
  applied: "Applied",
  developing: "Developing",
  learning: "Learning",
  confirm: "To confirm",
};

export const levelLegend = [
  { level: "applied", text: "Exercised hands-on while building the projects above." },
  { level: "developing", text: "Practised, with more depth still to build." },
  { level: "learning", text: "Actively studying — not presented as proficient." },
  { level: "confirm", text: "Not yet assessed honestly; to be confirmed." },
];
