import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  ScanSearch,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { projects } from "../data/projects";

const icons = {
  screening: ScanSearch,
  ai: Bot,
  analytics: BarChart3,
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
            description="Two independently built software products and one analytics project. AMVett is the flagship case study; ICY shows AI product development; Recruitment Analytics shows SQL, dashboard design and business insight writing. Each card links to a detailed project page."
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
                {isWide ? (
                  <div className="project-wide-inner">
                    <div className="project-copy">
                      <div className="project-top">
                        <div className="project-top-meta">
                          <span className="project-num">
                            Project {project.number}
                          </span>
                          <span className="project-badge">{project.badge}</span>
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

                      <ul className="project-tools" aria-label="Tools and technologies">
                        {project.tools.map((tool) => (
                          <li key={tool} className="project-tool">
                            {tool}
                          </li>
                        ))}
                      </ul>

                      <div className="project-foot">
                        <Link
                          to={project.path}
                          className="project-link"
                          aria-label={`Read the ${project.title} case study`}
                        >
                          View case study <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="project-side">
                      <img
                        className="project-shot"
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                      />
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
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="project-body">
                    <img
                      className="project-shot project-shot--card"
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                    <div className="project-copy">
                      <div className="project-top">
                        <div className="project-top-meta">
                          <span className="project-num">
                            Project {project.number}
                          </span>
                          <span className="project-badge">{project.badge}</span>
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

                      <ul className="project-tags" aria-label="Business Analyst skills demonstrated">
                        {project.competencies.slice(0, 4).map((tag) => (
                          <li key={tag} className="tag-chip">
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <ul className="project-tools" aria-label="Tools and technologies">
                        {project.tools.map((tool) => (
                          <li key={tool} className="project-tool">
                            {tool}
                          </li>
                        ))}
                      </ul>

                      <div className="project-foot">
                        <Link
                          to={project.path}
                          className="project-link"
                          aria-label={`Read the ${project.title} case study`}
                        >
                          View case study <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
