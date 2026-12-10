import { Link } from "react-router-dom";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { profile } from "../data/profile";
import { CvButton } from "./Cv";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const currentYear = new Date().getFullYear();

const exploreLinks = [
  { label: "About", to: "/#about" },
  { label: "Work", to: "/#work" },
  { label: "Skills", to: "/#skills" },
  { label: "Documentation", to: "/#documents" },
  { label: "Contact", to: "/#contact" },
];

export default function Footer() {
  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Ayush Mahale — home">
              <span className="brand-mark" aria-hidden="true">
                <img
                  src="/ayush-mahale.webp"
                  alt=""
                  width="38"
                  height="38"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="brand-copy">
                <span className="brand-name">Ayush Mahale</span>
                <span className="brand-role">Business Analyst</span>
              </span>
            </Link>
            <p className="footer-tagline">
              Bridging business requirements and technology — documented while
              it is being built.
            </p>
            <p className="footer-location">
              Based in {profile.location} · Targeting {profile.target}
            </p>
          </div>

          <div className="footer-col">
            <h2>Explore</h2>
            {exploreLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h2>Case studies</h2>
            <Link to="/work/amvett" className="footer-link">
              AMVett
            </Link>
            <Link to="/work/recruitment-analytics" className="footer-link">
              Recruitment Analytics
            </Link>
            <Link to="/work/user-acceptance-testing" className="footer-link">
              User Acceptance Testing
            </Link>
          </div>

          <div className="footer-col">
            <h2>Connect</h2>
            {profile.contact.email ? (
              <a
                href={`mailto:${profile.contact.email}`}
                className="footer-link footer-icon-link"
              >
                <Mail aria-hidden="true" /> Email
              </a>
            ) : (
              <span className="footer-pending">
                <Mail aria-hidden="true" /> Email — being finalised
              </span>
            )}
            {profile.contact.phone ? (
              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                className="footer-link footer-icon-link"
              >
                <Phone aria-hidden="true" /> Phone
              </a>
            ) : null}
            {profile.contact.linkedin ? (
              <a
                href={profile.contact.linkedin}
                className="footer-link footer-icon-link"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            ) : (
              <span className="footer-pending">
                <LinkedInIcon /> LinkedIn — being finalised
              </span>
            )}
            {profile.contact.github ? (
              <a
                href={profile.contact.github}
                className="footer-link footer-icon-link"
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon /> GitHub
              </a>
            ) : (
              <span className="footer-pending">
                <GitHubIcon /> GitHub — being finalised
              </span>
            )}
            <CvButton className="footer-cv" label="Download CV" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Ayush Mahale. All rights reserved.</p>
          <p className="footer-note">
            No fabricated metrics. In-progress work is labelled.
          </p>
          <button type="button" className="footer-top" onClick={scrollTop}>
            Back to top <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
