import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import { projects } from "../data/projects";

export function CaseHero({ project, summary, meta = [] }) {
  return (
    <header className="case-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#work">Work</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <div className="case-status-row">
          <StatusBadge tone={project.status.tone} label={project.status.label} />
          <span className="case-index">
            Project {project.number} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <h1>{project.heroTitle || project.title}</h1>
        <p className="case-sub">{summary}</p>

        <dl className="case-meta">
          {meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

export function CaseSection({ id, number, title, children }) {
  return (
    <section className="case-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="case-section-head">
        <span className="case-section-num" aria-hidden="true">
          {number}
        </span>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function CaseToc({ sections }) {
  return (
    <aside className="case-toc" aria-label="On this page">
      <p className="case-toc-title">On this page</p>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                event.preventDefault();
                const target = document.getElementById(section.id);
                if (!target) return;
                const reduce = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                target.scrollIntoView({
                  behavior: reduce ? "auto" : "smooth",
                  block: "start",
                });
              }}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function DataTable({ columns, rows, caption }) {
  return (
    <div className="data-table-wrap">
      <table className="data">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Callout({ tone = "info", title, children }) {
  const Icon = tone === "warn" ? AlertTriangle : Info;
  return (
    <div className={`callout callout--${tone}`}>
      <Icon aria-hidden="true" />
      <div>
        {title && <strong>{title}</strong>}
        {children}
      </div>
    </div>
  );
}

export function FlowCompare({ asIs, toBe, asIsNote, toBeNote }) {
  return (
    <div className="flow-compare">
      <div className="flow-card flow-card--asis">
        <h3>
          As-Is <span>today</span>
        </h3>
        <ol className="flow-steps">
          {asIs.map((step) => (
            <li key={step.title} className="flow-step">
              <h4>{step.title}</h4>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        {asIsNote && <p className="flow-note">{asIsNote}</p>}
      </div>

      <div className="flow-card flow-card--tobe">
        <h3>
          To-Be <span>with AMVett</span>
        </h3>
        <ol className="flow-steps">
          {toBe.map((step) => (
            <li key={step.title} className="flow-step">
              <h4>{step.title}</h4>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        {toBeNote && <p className="flow-note">{toBeNote}</p>}
      </div>
    </div>
  );
}

export function Gherkin({ title, steps }) {
  return (
    <div className="gherkin">
      <div className="gherkin-head">
        <span>{title}</span>
        <span>Acceptance criteria</span>
      </div>
      <div className="gherkin-body">
        {steps.map((step, index) => (
          <p key={index}>
            <span className="kw">{step.keyword}</span> {step.text}
          </p>
        ))}
      </div>
    </div>
  );
}

export function CaseShot({ src, alt, caption, frame = true }) {
  return (
    <figure className="case-shot">
      {frame ? (
        <div className="shot-frame">
          <div className="shot-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <img src={src} alt={alt} loading="lazy" />
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" />
      )}
      {caption && <figcaption className="case-shot-caption">{caption}</figcaption>}
    </figure>
  );
}

export function CaseFooterNav({ previous, next }) {
  return (
    <nav className="case-nav" aria-label="Project navigation">
      {previous ? (
        <Link to={previous.path} className="case-nav-link">
          <span>
            <ArrowLeft aria-hidden="true" /> Previous project
          </span>
          <strong>{previous.title}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.path} className="case-nav-link case-nav-link--next">
          <span>
            Next project <ArrowRight aria-hidden="true" />
          </span>
          <strong>{next.title}</strong>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function CaseDisclaimer({ children }) {
  return <p className="case-disclaimer">{children}</p>;
}
