import { Link } from "react-router-dom";
import { ArrowUpRight, Download, FileText, Info } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";
import {
  businessAnalysisDocuments,
  plannedDocuments,
  technicalDocuments,
} from "../data/documents";

function statusTone(status) {
  if (status === "completed") return "live";
  if (status === "draft") return "progress";
  return "planned";
}

export default function Documentation() {
  return (
    <section className="section" id="documents">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Documentation library"
            title="Business analysis, built from the product."
            description="Six AMVett documents cover the requirements, stakeholder, process and UAT layers of the delivery lifecycle. Each is based on the implemented product, and each limitation is stated in the document."
          />
        </Reveal>

        <Reveal className="doc-library-bar" delay={60}>
          <div className="doc-library-meta">
            <span className="doc-library-label">AMVett / Business analysis</span>
            <span className="doc-library-count">6 documents · PDF + Markdown</span>
          </div>
          <Link to="/work/amvett" className="text-link">
            Read the AMVett case study <ArrowUpRight aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="doc-grid">
          {businessAnalysisDocuments.map((document, index) => (
            <Reveal
              as="article"
              key={document.id}
              className="doc-card"
              delay={index * 45}
            >
              <div className="doc-card-top">
                <span className="doc-card-order">{document.order}</span>
                <StatusBadge
                  tone={statusTone(document.status)}
                  label={document.statusLabel}
                  dot={false}
                />
              </div>

              <div className="doc-card-heading">
                <FileText aria-hidden="true" />
                <h3>{document.title}</h3>
              </div>

              <p className="doc-card-desc">{document.description}</p>

              <div className="doc-card-tags" aria-label="Document details">
                <span>{document.category}</span>
                <span>{document.format}</span>
                <span>{document.pages} pages</span>
              </div>

              <div className="doc-card-actions">
                <a
                  className="doc-download"
                  href={document.pdf}
                  download
                  aria-label={`Download ${document.title} as PDF`}
                >
                  Download PDF <Download aria-hidden="true" />
                </a>
                <a
                  className="doc-source"
                  href={document.md}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${document.title} as Markdown`}
                >
                  Markdown <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="docs-subhead" delay={80}>
          <div className="doc-library-meta">
            <span className="doc-library-label">Technical and product library</span>
            <span className="doc-library-count">
              {technicalDocuments.length} published documents
            </span>
          </div>
        </Reveal>

        <div className="docs-list docs-list--compact">
          {technicalDocuments.map((document, index) => (
            <Reveal
              as="article"
              key={document.id}
              className="doc-row"
              delay={index * 30}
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
                <StatusBadge tone="live" label="Published" dot={false} />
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

        {plannedDocuments.length > 0 && (
          <>
            <Reveal className="docs-subhead docs-subhead--planned" delay={80}>
              <div className="doc-library-meta">
                <span className="doc-library-label">Planned</span>
                <span className="doc-library-count">
                  {plannedDocuments.length} documents not yet published
                </span>
              </div>
            </Reveal>

            <div className="docs-list docs-list--compact">
              {plannedDocuments.map((document, index) => (
                <Reveal
                  as="article"
                  key={document.id}
                  className="doc-row doc-row--planned"
                  delay={index * 30}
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
                    <StatusBadge tone="planned" label="Planned" dot={false} />
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal className="docs-note" delay={100}>
          <Info aria-hidden="true" />
          <p>
            <strong>
              Six AMVett business-analysis documents are published as PDF and
              editable Markdown.
            </strong>{" "}
            The UAT document is a template: no test has been executed, so every
            actual-result field is blank. The stakeholder analysis and process
            analysis are drafts because no interviews or client observation were
            possible. Seven technical documents remain available below.{" "}
            <Link to="/work/amvett" className="text-link">
              Read the AMVett case study <ArrowUpRight aria-hidden="true" />
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
