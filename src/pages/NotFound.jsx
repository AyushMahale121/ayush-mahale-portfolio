import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { usePageMeta } from "../lib/seo";

export default function NotFound() {
  usePageMeta({
    title: "Page not found — Ayush Mahale",
    description:
      "This page is not part of the Ayush Mahale portfolio. Return home or explore the project case studies.",
  });

  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="eyebrow">
          <span className="eyebrow-index">404</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span>Not found</span>
        </p>
        <h1>This page isn&apos;t part of the portfolio.</h1>
        <p className="not-found-lede">
          The link may be out of date, or the page may not exist yet. The work
          itself is all still here.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft aria-hidden="true" /> Back to home
          </Link>
          <Link to="/#work" className="btn btn-secondary">
            View the work
          </Link>
        </div>

        <div className="not-found-links">
          <p>Or jump to a case study</p>
          <ul>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to={project.path}>
                  {project.title} <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
