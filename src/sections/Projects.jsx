import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Check,
  ClipboardCheck,
  ScanSearch,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { projects } from "../data/projects";

const icons = {
  screening: ScanSearch,
  analytics: ChartNoAxesCombined,
  testing: ClipboardCheck,
};

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Selected work"
            title="Three projects, documented honestly."
            description="One independently built product that is live and evolving, plus two projects deliberately marked in progress. The status label is part of the work — nothing here is presented as finished before it is."
          />
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = icons[project.accent];
            const isWide = project.slug === "amvett";
            return (
              <Reveal
                as="article"
                key={project.slug}
                className={`project-card ${isWide ? "project-card--wide" : ""}`}
                delay={index * 80}
              >
                <div className={isWide ? "project-wide-inner" : "project-body"}>
                  <div className="project-copy">
                    <div className="project-top">
                      <div className="project-top-meta">
                        <span className="project-num">
                          Project {project.number}
                        </span>
                        <StatusBadge
                          tone={project.status.tone}
                          label={project.status.label}
                        />
                      </div>
                      <span className="project-icon" aria-hidden="true">
                        <Icon />
                      </span>
                    </div>

                    <h3>{project.title}</h3>
                    <p className="project-kicker">{project.kicker}</p>
                    <p className="project-desc">{project.summary}</p>

                    <ul className="project-tags" aria-label="Competencies">
                      {project.competencies.slice(0, 4).map((tag) => (
                        <li key={tag} className="tag-chip">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="project-foot">
                      <Link
                        to={project.path}
                        className="project-link"
                        aria-label={`Read the ${project.title} case study`}
                      >
                        Read case study <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {isWide && (
                    <div className="project-modules">
                      <p className="project-modules-label">Inside the product</p>
                      <ul>
                        {project.features.slice(0, 6).map((feature) => (
                          <li key={feature} className="project-module">
                            <Check aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <p className="project-modules-note">
                        Plus licensing, local deployment and customer-controlled
                        data.
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
