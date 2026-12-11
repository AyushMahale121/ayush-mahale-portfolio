/**
 * The two featured projects.
 */
export const projects = [
  {
    slug: "amvett",
    number: "01",
    title: "AMVett",
    badge: "FLAGSHIP PROJECT",
    fullTitle: "AMVett - Recruitment Management & AI-Powered Resume Screening",
    kicker: "Recruitment software - Independent product",
    status: { label: "Built & evolving", tone: "live" },
    summary:
      "An independently developed recruitment platform for agencies and HR teams. It brings resume intake, parsing, AI-assisted screening, candidate management, shortlisting and recruiter access control into one customer-controlled system.",
    role: "Independent Product Conceptualisation & Development",
    timeline: "Independent project - ongoing",
    tools: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Node.js"],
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
    image: "/projects/amvett/dashboard.webp",
    imageAlt: "AMVett dashboard showing active jobs, candidate counts and pipeline stages.",
  },
  {
    slug: "icy",
    number: "02",
    title: "ICY",
    badge: "AI PRODUCT DEVELOPMENT",
    fullTitle: "ICY - Local AI Engineering Assistant",
    kicker: "Desktop AI agent - Product development",
    status: { label: "Built & evolving", tone: "live" },
    summary:
      "A desktop AI engineering assistant that runs a local Ollama model and can optionally route to an OmniRoute cloud gateway. It scans a project, plans or executes coding tasks, and applies approved file changes.",
    role: "Product concept, requirements and implementation",
    timeline: "Independent project - ongoing",
    tools: ["Electron", "Next.js", "React", "TypeScript", "Ollama", "Qwen2.5-Coder", "OmniRoute"],
    features: [
      "Local AI chat and coding assistance",
      "Project scanning and file context",
      "Plan and build task modes",
      "File read, write and rename actions",
      "Command execution with approval",
      "Provider switching between local and cloud routes",
      "Project memory and audit log",
      "Safe and auto execution modes",
    ],
    competencies: [
      "Requirements thinking",
      "System analysis",
      "Workflow design",
      "AI product understanding",
      "Technical problem-solving",
      "Product development decisions",
    ],
    path: "/work/icy",
    accent: "ai",
    image: "/projects/icy/main.webp",
    imageAlt: "ICY desktop interface with project sidebar, task workspace and model status.",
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
