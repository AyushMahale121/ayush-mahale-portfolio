import { Link } from "react-router-dom";
import { ArrowUpRight, Info } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import { documents } from "../data/documents";

export default function Documentation() {
  return (
    <section className="section" id="documents">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Documentation"
            title="The artefact library behind the work."
            description="Business analysis is judged by its artefacts as much as its outcomes. Each document below is published only when it is real — until then it is clearly marked as planned."
          />
        </Reveal>

        <div className="docs-list">
          {documents.map((document, index) => (
            <Reveal
              as="article"
              key={document.id}
              className="doc-row"
              delay={index * 40}
            >
              <span className="doc-id" aria-hidden="true">
                {document.id}
              </span>
              <div className="doc-main">
                <h3 className="doc-title">{document.title}</h3>
                <p className="doc-desc">{document.description}</p>
              </div>
              <div className="doc-meta">
                <span className="doc-format">{document.format}</span>
                <StatusBadge
                  tone={document.status === "published" ? "live" : "planned"}
                  label={document.status === "published" ? "Published" : "Planned"}
                  dot={false}
                />
                {document.href && (
                  <a
                    className="doc-link"
                    href={document.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="docs-note" delay={100}>
          <Info aria-hidden="true" />
          <p>
            <strong>Seven AMVett technical documents are published.</strong>{" "}
            Business-analysis artefacts that are not complete yet stay marked as
            planned, including ICY documentation.{" "}
            <Link to="/work/amvett" className="text-link">
              Read the AMVett case study <ArrowUpRight aria-hidden="true" />
            </Link>
            {" or "}
            <Link to="/work/icy" className="text-link">
              read the ICY case study <ArrowUpRight aria-hidden="true" />
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
