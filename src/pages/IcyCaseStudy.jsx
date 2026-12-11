import {
  Bot,
  Brain,
  Cpu,
  FileCode2,
  GitBranch,
  Shield,
  Terminal,
} from "lucide-react";
import {
  Callout,
  CaseDisclaimer,
  CaseFooterNav,
  FlowCompare,
  CaseHero,
  CaseSection,
  CaseShot,
  CaseToc,
  DataTable,
  Gherkin,
} from "../components/CaseStudy";
import { getProject, projectNeighbours } from "../data/projects";
import { usePageMeta } from "../lib/seo";

const project = getProject("icy");
const { previous, next } = projectNeighbours("icy");

const sections = [
  { id: "overview", label: "Project overview" },
  { id: "problem", label: "Problem statement" },
  { id: "users", label: "Target users" },
  { id: "objectives", label: "Project objectives" },
  { id: "role", label: "My role" },
  { id: "functional-requirements", label: "Functional requirements" },
  { id: "architecture", label: "System architecture" },
  { id: "providers", label: "AI model and providers" },
  { id: "workflow", label: "User workflow" },
  { id: "decisions", label: "Technical decisions" },
  { id: "challenges", label: "Challenges and solutions" },
  { id: "lessons", label: "Key learnings" },
  { id: "acceptance-criteria", label: "Acceptance criteria" },
  { id: "demonstrates", label: "What this demonstrates" },
];

const functionalRequirements = [
  ["FR-01", "Open a local project folder and scan its structure", "Must"],
  ["FR-02", "Send a task to a local or cloud AI model", "Must"],
  ["FR-03", "Generate a plan before making changes", "Must"],
  ["FR-04", "Execute file read, write, rename and delete actions", "Must"],
  ["FR-05", "Run project commands such as builds and tests", "Must"],
  ["FR-06", "Require approval for changes in safe mode", "Must"],
  ["FR-07", "Apply changes without approval in auto mode", "Should"],
  ["FR-08", "Keep a project memory and audit log", "Should"],
  ["FR-09", "Show model, provider and hardware status", "Should"],
  ["FR-10", "Create a snapshot before a self-upgrade", "Could"],
];

const acceptance = [
  {
    title: "Local model run",
    steps: [
      { keyword: "Given", text: "Ollama is running with qwen2.5-coder:3b" },
      { keyword: "When", text: "the user submits a coding task in build mode" },
      { keyword: "Then", text: "ICY streams a response and can read or edit project files" },
      { keyword: "And", text: "changes are applied only after approval in safe mode" },
    ],
  },
  {
    title: "Cloud route run",
    steps: [
      { keyword: "Given", text: "an OmniRoute URL and API key are configured" },
      { keyword: "When", text: "the provider is switched to Auto" },
      { keyword: "Then", text: "requests use the configured route and model" },
      { keyword: "And", text: "the resolved upstream model is shown in the status bar" },
    ],
  },
];

const modules = [
  {
    icon: Bot,
    title: "Agent loop",
    text: "Turns a task into structured actions such as file reads, writes and commands.",
  },
  {
    icon: FileCode2,
    title: "Filesystem tools",
    text: "Read, search, write, rename and delete files inside the project root.",
  },
  {
    icon: Terminal,
    title: "Command runner",
    text: "Runs project commands with timeouts and returns output to the agent.",
  },
  {
    icon: Brain,
    title: "Context engine",
    text: "Builds project context from files and recent changes for model prompts.",
  },
  {
    icon: Shield,
    title: "Approval gate",
    text: "Safe mode asks before changes; auto mode applies them directly.",
  },
  {
    icon: GitBranch,
    title: "Memory and audit",
    text: "Stores decisions and summaries and logs actions in .icy/audit.jsonl.",
  },
];

export default function IcyCaseStudy() {
  usePageMeta({
    title: "ICY case study - Local AI Engineering Assistant",
    description:
      "A product case study of ICY: problem framing, objectives, functional requirements, architecture, Ollama and OmniRoute providers, workflow, decisions, challenges and learnings.",
  });

  return (
    <>
      <CaseHero
        project={project}
        summary="A desktop AI engineering assistant that runs a local model and can optionally route to a cloud gateway. It scans a project, plans or executes coding tasks, and applies approved file changes."
        meta={[
          { label: "Role", value: "Product concept, requirements and implementation" },
          { label: "Context", value: "Independent product project" },
          {
            label: "Core tools",
            value: "Electron - Next.js - Ollama - Qwen2.5-Coder - OmniRoute",
          },
          { label: "Product stage", value: "Built, in active evolution" },
        ]}
      />

      <div className="case-body">
        <div className="container">
          <div className="case-layout">
            <CaseToc sections={sections} />

            <div className="case-content">
              <CaseSection id="overview" number="01" title="Project overview">
                <p>
                  ICY is a desktop application for local AI-assisted software
                  development. It combines a project workspace, an AI agent loop
                  and provider management in one interface.
                </p>
                <p>
                  The default model is a local Ollama model, qwen2.5-coder:3b.
                  The user can also configure an OmniRoute gateway for cloud
                  routing. This keeps a private local option while allowing a
                  stronger route when it is available.
                </p>
                <Callout title="Design intent">
                  <p>
                    ICY treats the model as a tool that must work inside the
                    project. It reads files, proposes changes and runs commands
                    through explicit actions rather than free-form chat.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="problem" number="02" title="Problem statement">
                <p>
                  AI coding help is often cloud-based and disconnected from the
                  project. Developers must copy code into a browser, judge the
                  answer and apply changes by hand.
                </p>
                <p>
                  ICY addresses that by bringing the model into the project
                  workspace. It can inspect files, plan work, modify code and run
                  commands with the user in control.
                </p>
                <Callout title="Problem statement">
                  <p>
                    Developers need AI assistance that works with their local
                    project, respects approval boundaries and can run without
                    sending code to a cloud service.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection id="users" number="03" title="Target users">
                <div className="persona-grid">
                  <article className="persona">
                    <Bot aria-hidden="true" />
                    <h3>Developer</h3>
                    <p className="persona-tag">Primary user</p>
                    <p>
                      Uses ICY to understand, change and test a codebase with
                      AI assistance.
                    </p>
                  </article>
                  <article className="persona">
                    <Shield aria-hidden="true" />
                    <h3>Privacy-conscious team</h3>
                    <p className="persona-tag">Secondary user</p>
                    <p>
                      Wants AI help while keeping source code on local machines.
                    </p>
                  </article>
                  <article className="persona">
                    <Cpu aria-hidden="true" />
                    <h3>Technical product owner</h3>
                    <p className="persona-tag">Reviewer</p>
                    <p>
                      Reviews plans, changes and audit history before accepting
                      work.
                    </p>
                  </article>
                </div>
              </CaseSection>

              <CaseSection id="objectives" number="04" title="Project objectives">
                <ul className="bullets">
                  <li>Keep AI assistance available on the developer's own machine.</li>
                  <li>Let the model inspect and change real project files.</li>
                  <li>Separate planning from execution.</li>
                  <li>Make every change reviewable before it is applied.</li>
                  <li>Support both local and cloud model routes.</li>
                  <li>Record decisions and actions for later review.</li>
                </ul>
              </CaseSection>

              <CaseSection id="role" number="05" title="My role">
                <p>
                  I defined the product, its requirements and its workflow. I also
                  implemented the application, including the agent loop, provider
                  integration, filesystem tools, command execution and memory.
                </p>
                <p>
                  This project shows requirements thinking, system analysis and
                  technical problem-solving in a product I built and use.
                </p>
              </CaseSection>

              <CaseSection
                id="functional-requirements"
                number="06"
                title="Functional requirements"
              >
                <DataTable
                  caption="Functional requirements and priority"
                  columns={["ID", "Requirement", "Priority"]}
                  rows={functionalRequirements}
                />
              </CaseSection>

              <CaseSection id="architecture" number="07" title="System architecture">
                <p>
                  ICY is an Electron desktop application. The renderer is a
                  Next.js application. API routes handle project scanning, file
                  operations, command execution, provider checks and agent
                  requests.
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
                <Callout title="Local-first boundary">
                  <p>
                    The local route talks to Ollama on the same machine. The
                    cloud route is optional and configured by the user. Source
                    code is not sent anywhere unless the user selects that route.
                  </p>
                </Callout>
              </CaseSection>

              <CaseSection
                id="providers"
                number="08"
                title="AI model and provider integration"
              >
                <p>
                  ICY supports two providers. Local mode uses Ollama and defaults
                  to qwen2.5-coder:3b. Auto mode uses an OmniRoute gateway with an
                  OpenAI-compatible chat completions endpoint.
                </p>
                <DataTable
                  caption="Provider comparison"
                  columns={["Area", "Local", "Auto"]}
                  rows={[
                    ["Engine", "Ollama", "OmniRoute gateway"],
                    ["Default model", "qwen2.5-coder:3b", "auto/coding route"],
                    ["Data location", "Stays on the machine", "Sent to configured gateway"],
                    ["Authentication", "None required", "API key optional or required"],
                    ["Model selection", "Installed Ollama models", "Gateway-advertised models"],
                  ]}
                />
                <p>
                  The provider abstraction keeps model names separate. An Ollama
                  tag is never passed to the gateway, and a gateway route is never
                  passed to Ollama.
                </p>
              </CaseSection>

              <CaseSection id="workflow" number="09" title="User workflow">
                <FlowCompare
                  asIs={[
                    {
                      title: "Copy code to a browser",
                      detail: "The developer pastes code into a separate AI tool.",
                    },
                    {
                      title: "Apply by hand",
                      detail: "The answer is copied back and checked manually.",
                    },
                    {
                      title: "No project context",
                      detail: "The model often lacks the full project structure.",
                    },
                  ]}
                  toBe={[
                    {
                      title: "Open project",
                      detail: "ICY scans the selected project folder.",
                    },
                    {
                      title: "Describe task",
                      detail: "The user types a task in plan or build mode.",
                    },
                    {
                      title: "Plan first",
                      detail: "Plan mode drafts steps without changing files.",
                    },
                    {
                      title: "Execute with approval",
                      detail: "Build mode applies approved file and command actions.",
                    },
                    {
                      title: "Review",
                      detail: "Files, changes, tests and audit history stay visible.",
                    },
                  ]}
                />
                <CaseShot
                  src="/projects/icy/main.webp"
                  alt="ICY desktop interface with project sidebar, task workspace and model status."
                  caption="ICY interface: project sidebar, task workspace with plan and build actions, right-hand project panels and status bar."
                />
              </CaseSection>

              <CaseSection id="decisions" number="10" title="Technical and product decisions">
                <ul className="bullets">
                  <li>Use a local model by default so source code can stay private.</li>
                  <li>Keep a separate cloud route instead of mixing provider concepts.</li>
                  <li>Use structured actions so the agent can work safely.</li>
                  <li>Keep safe mode as the default approval boundary.</li>
                  <li>Store project memory and audit history in the project folder.</li>
                  <li>Use a standalone Next.js server inside Electron for packaging.</li>
                </ul>
              </CaseSection>

              <CaseSection id="challenges" number="11" title="Challenges and solutions">
                <DataTable
                  caption="Challenges and responses"
                  columns={["Challenge", "Response"]}
                  rows={[
                    [
                      "Model availability",
                      "Detect Ollama health and model list before running tasks.",
                    ],
                    [
                      "Provider differences",
                      "Use separate settings and model namespaces for local and cloud routes.",
                    ],
                    [
                      "Unsafe changes",
                      "Require approval in safe mode and keep an audit log.",
                    ],
                    [
                      "Project context",
                      "Scan files and include focused context in model prompts.",
                    ],
                    [
                      "Packaging",
                      "Bundle a standalone Next.js server with Electron.",
                    ],
                  ]}
                />
              </CaseSection>

              <CaseSection 
id="lessons"
                number="12"
                title="Key learnings"
              >
                <ul className="bullets">
                  <li>Requirements must define approval boundaries, not only features.</li>
                  <li>Local-first products need clear health and status feedback.</li>
                  <li>Provider abstraction keeps the UI stable when backends differ.</li>
                  <li>Audit history makes AI-assisted changes easier to review.</li>
                  <li>Small, structured actions are easier to validate than large edits.</li>
                </ul>
              </CaseSection>

              <CaseSection id="acceptance-criteria" number="13" title="Acceptance criteria">
                {acceptance.map((item) => (
                  <Gherkin key={item.title} title={item.title} steps={item.steps} />
                ))}
              </CaseSection>

              <CaseSection
                id="demonstrates"
                number="14"
                title="What this demonstrates"
              >
                <ul className="bullets">
                  <li>Requirements thinking for an AI product.</li>
                  <li>System analysis across desktop, web and model providers.</li>
                  <li>Workflow design for plan and build modes.</li>
                  <li>AI product understanding, including local and cloud routes.</li>
                  <li>Technical problem-solving in packaging and execution.</li>
                  <li>Product development decisions with clear approval boundaries.</li>
                </ul>
                <CaseDisclaimer>
                  ICY is an independent project. No user metrics, revenue or
                  adoption claims are made.
                </CaseDisclaimer>
              </CaseSection>
            </div>
          </div>
        </div>
      </div>

      <CaseFooterNav previous={previous} next={next} />
    </>
  );
}
