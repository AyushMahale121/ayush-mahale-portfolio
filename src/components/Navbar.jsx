import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "documents", label: "Documents" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 10,
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view on the home page only.
  useEffect(() => {
    if (location.pathname !== "/") return undefined;
    const ids = links.map((link) => link.id);
    const onScroll = () => {
      const position = window.scrollY + 180;
      let current = "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= position) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (id) => {
    if (id === "work") {
      return (
        location.pathname.startsWith("/work") ||
        (location.pathname === "/" && active === "work")
      );
    }
    return location.pathname === "/" && active === id;
  };

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Ayush Mahale — home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            <img
              src="/ayush-mahale.webp"
              alt=""
              width="38"
              height="38"
              decoding="async"
            />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Ayush Mahale</span>
            <span className="brand-role">Business Analyst</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              className={`nav-link ${isActive(link.id) ? "is-active" : ""}`}
              aria-current={isActive(link.id) ? "location" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/#contact" className="btn btn-primary btn-sm nav-cta">
            Let&apos;s talk <ArrowUpRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="container mobile-nav" aria-label="Mobile">
            {links.map((link, index) => (
              <Link
                key={link.id}
                to={`/#${link.id}`}
                className={`mobile-link ${isActive(link.id) ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-link-index" aria-hidden="true">
                  0{index + 1}
                </span>
                {link.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="btn btn-primary mobile-cta"
              onClick={() => setOpen(false)}
            >
              Let&apos;s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
