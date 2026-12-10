import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock,
  Download,
  FileText,
  Mail,
  Phone,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { CvButton } from "../components/Cv";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { useCv } from "../lib/cv-context";
import { hasContactDetails, profile } from "../data/profile";

function ContactCard({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="contact-card-icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="contact-card-copy">
        <span className="contact-card-label">{label}</span>
        <span className="contact-card-value">{value}</span>
      </span>
      {href && (
        <ArrowUpRight className="contact-card-arrow" aria-hidden="true" />
      )}
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        className="contact-card contact-card--link"
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return <div className="contact-card is-pending">{content}</div>;
}

export default function Contact() {
  const { request, busy, available } = useCv();

  return (
    <section className="section section--contact" id="contact">
      <div className="container">
        <Reveal className="contact-panel">
          <div className="contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">
                <span className="eyebrow-index">05</span>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>Contact</span>
              </p>
              <h2>Let&apos;s talk about the role, the problem, or the product.</h2>
              <p className="contact-lede">{profile.objective}</p>

              <p className="contact-availability">
                <span className="availability-dot" aria-hidden="true" />
                {profile.availability}
              </p>

              <div className="contact-actions">
                <CvButton className="btn btn-primary" label="Download CV" />
                <Link to="/work/amvett" className="btn btn-secondary">
                  See the work <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>

              {!hasContactDetails && (
                <p className="contact-pending-note">
                  <Clock aria-hidden="true" />
                  Contact details are being finalised. They will appear here
                  once verified — no placeholder addresses are published.
                </p>
              )}
            </div>

            <div className="contact-cards">
              {profile.contact.email ? (
                <ContactCard
                  icon={Mail}
                  label="Email"
                  value={profile.contact.email}
                  href={`mailto:${profile.contact.email}`}
                />
              ) : (
                <ContactCard
                  icon={Mail}
                  label="Email"
                  value="Being finalised"
                />
              )}

              {profile.contact.phone ? (
                <ContactCard
                  icon={Phone}
                  label="Phone"
                  value={profile.contact.phone}
                  href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                />
              ) : null}

              {profile.contact.linkedin ? (
                <ContactCard
                  icon={LinkedInIcon}
                  label="LinkedIn"
                  value="View profile"
                  href={profile.contact.linkedin}
                />
              ) : (
                <ContactCard
                  icon={LinkedInIcon}
                  label="LinkedIn"
                  value="Being finalised"
                />
              )}

              {profile.contact.github ? (
                <ContactCard
                  icon={GitHubIcon}
                  label="GitHub"
                  value="View profile"
                  href={profile.contact.github}
                />
              ) : (
                <ContactCard
                  icon={GitHubIcon}
                  label="GitHub"
                  value="Being finalised"
                />
              )}

              <button
                type="button"
                className="contact-card contact-card--button"
                onClick={request}
                aria-busy={busy}
                aria-haspopup="dialog"
                aria-label={
                  available ? "Download CV (PDF)" : "CV — being finalised"
                }
              >
                <span className="contact-card-icon" aria-hidden="true">
                  <FileText />
                </span>
                <span className="contact-card-copy">
                  <span className="contact-card-label">CV</span>
                  <span className="contact-card-value">
                    {available ? "Download PDF" : "Being finalised"}
                  </span>
                </span>
                <Download className="contact-card-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
