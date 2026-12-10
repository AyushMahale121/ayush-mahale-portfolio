import {
  BadgeCheck,
  Crosshair,
  FileCheck2,
  Workflow,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/profile";

const principles = [
  {
    icon: Crosshair,
    title: "Problem before solution",
    text: "Understand who is affected and what is actually going wrong before proposing a feature.",
  },
  {
    icon: FileCheck2,
    title: "Requirements as evidence",
    text: "Write requirements that can be traced to a workflow, a decision and a test.",
  },
  {
    icon: Workflow,
    title: "Workflows over screens",
    text: "Map the process first; interfaces should follow the work, not invent it.",
  },
  {
    icon: BadgeCheck,
    title: "Validate before declaring done",
    text: "Functional checks and user acceptance are part of the deliverable, not an afterthought.",
  },
];

const profileRows = [
  { label: "Focus", value: "Business analysis & product" },
  { label: "Building", value: "AMVett" },
  { label: "Learning", value: "SQL · Power BI · Jira" },
  { label: "Based in", value: profile.location },
  { label: "Targeting", value: profile.target },
  { label: "Status", value: "Open to opportunities" },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="I start with the problem, not the software."
            description="An aspiring Business Analyst with a builder's perspective — and a deliberate line between what I have done and what I am still learning."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy" delay={80}>
            <p className="about-lead">{profile.intro}</p>
            <p>
              Building AMVett independently has been the practical part of that
              interest. I identified a recruitment workflow worth improving,
              defined what the product needed to do, shaped the flows, made
              product decisions and tested what was built. That process — not a
              certificate — is where my understanding of requirements, the
              software development lifecycle and product trade-offs comes from.
            </p>
            <p>
              I am deliberately not presenting employment experience I do not
              have. What I offer is a structured way of working, evidence of
              independent delivery, and a clear plan for growing inside a
              professional business analysis team.
            </p>
            <p>
              Right now I am strengthening SQL, Power BI and business
              intelligence, and documenting that learning as it happens. The
              analytics and UAT projects are labelled <em>In Progress</em>{" "}
              because they are — results will be published when they exist, not
              before.
            </p>
          </Reveal>

          <Reveal as="dl" className="profile-card" delay={140}>
            {profileRows.map((row) => (
              <div key={row.label} className="profile-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="principles">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <Reveal
                as="article"
                key={principle.title}
                className="principle"
                delay={index * 60}
              >
                <Icon aria-hidden="true" />
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
