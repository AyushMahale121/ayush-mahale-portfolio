import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, GitCompareArrows } from "lucide-react";
import Reveal from "../components/Reveal";
import { CvButton } from "../components/Cv";
import { profile } from "../data/profile";

const pipeline = [
  {
    number: "01",
    title: "Discover",
    detail: "Frame the business problem and the people it affects.",
    tag: "Problem",
  },
  {
    number: "02",
    title: "Define",
    detail: "Requirements, user stories and acceptance criteria.",
    tag: "BRD",
  },
  {
    number: "03",
    title: "Design",
    detail: "As-Is and To-Be workflows before any screens.",
    tag: "Flows",
  },
  {
    number: "04",
    title: "Validate",
    detail: "Functional testing first, then user acceptance.",
    tag: "UAT",
  },
];

const capabilities = [
  "Requirements analysis",
  "Workflow design",
  "SDLC",
  "Functional testing",
  "Data analytics",
  "Stakeholder thinking",
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal as="p" className="availability">
              <span className="availability-dot" aria-hidden="true" />
              <span>Based in {profile.location}</span>
              <span className="availability-sep" aria-hidden="true" />
              <span>{profile.availability}</span>
            </Reveal>

            <Reveal
              as="h1"
              className="hero-title"
              delay={70}
              aria-label="Ayush Mahale"
            >
              <span>Ayush</span>
              <span className="hero-last">Mahale</span>
            </Reveal>

            <Reveal as="p" className="hero-roles" delay={140}>
              {profile.roles.map((role, index) => (
                <span key={role} className="hero-role">
                  {index > 0 && (
                    <span className="hero-role-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  {role}
                </span>
              ))}
            </Reveal>

            <Reveal as="p" className="hero-tagline" delay={190}>
              “{profile.tagline}”
            </Reveal>

            <Reveal className="hero-actions" delay={240}>
              <Link to="/#work" className="btn btn-primary">
                Explore my work <ArrowUpRight aria-hidden="true" />
              </Link>
              <CvButton />
              <Link to="/#contact" className="btn btn-ghost">
                Contact me <ArrowRight aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal as="dl" className="hero-facts" delay={300}>
              <div>
                <dt>Building</dt>
                <dd>AMVett, independently</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Business analysis & product</dd>
              </div>
              <div>
                <dt>Learning</dt>
                <dd>SQL · Power BI</dd>
              </div>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={160}>
            <div className="hero-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="hero-panel">
              <div className="hero-panel-head">
                <span>Analysis framework</span>
                <span className="hero-panel-status">
                  <i aria-hidden="true" /> Working model
                </span>
              </div>
              <p className="hero-panel-title">
                From business need to working solution.
              </p>

              <div className="hero-signal" aria-hidden="true">
                <span>Pattern, not prediction</span>
                <div className="signal-bars">
                  {[32, 46, 38, 58, 50, 68, 62, 78, 70, 88, 80, 96].map(
                    (height, index) => (
                      <i key={index} style={{ height: `${height}%` }} />
                    ),
                  )}
                </div>
              </div>

              <ol className="pipeline">
                {pipeline.map((step) => (
                  <li key={step.number}>
                    <span className="pipeline-num" aria-hidden="true">
                      {step.number}
                    </span>
                    <span>
                      <span className="pipeline-title">{step.title}</span>
                      <span className="pipeline-detail">{step.detail}</span>
                    </span>
                    <span className="pipeline-tag">{step.tag}</span>
                  </li>
                ))}
              </ol>

              <div className="panel-foot">
                <span className="panel-trace" aria-hidden="true">
                  <i />
                  <span className="panel-wire" />
                  Need
                  <span className="panel-wire" />
                  Requirement
                  <span className="panel-wire" />
                  Evidence
                </span>
                <span>BA / Product</span>
              </div>
            </div>

            <div className="hero-float hero-float--a" aria-hidden="true">
              <GitCompareArrows />
              <span>
                As-Is → To-Be
                <small>Workflow first</small>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal
          className="capability-strip"
          delay={340}
          aria-label="Areas of practice"
        >
          {capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
