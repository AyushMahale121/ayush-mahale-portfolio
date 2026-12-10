import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, FileText, Loader2, X } from "lucide-react";
import { profile } from "../data/profile";
import { CvContext, useCv } from "../lib/cv-context";

export function CvProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [available, setAvailable] = useState(null);

  const close = useCallback(() => setOpen(false), []);

  // Keep the UI honest about whether the PDF is actually present.
  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        const response = await fetch(profile.cvPath, {
          method: "HEAD",
          cache: "no-store",
        });
        const type = (response.headers.get("content-type") || "").toLowerCase();
        if (active) setAvailable(response.ok && type.includes("pdf"));
      } catch {
        if (active) setAvailable(false);
      }
    };
    check();
    return () => {
      active = false;
    };
  }, []);

  /**
   * Check the live asset before downloading so a missing or misconfigured PDF
   * produces an explanation instead of a dead download.
   */
  const request = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch(profile.cvPath, {
        method: "HEAD",
        cache: "no-store",
      });
      const type = (response.headers.get("content-type") || "").toLowerCase();
      if (response.ok && type.includes("pdf")) {
        const link = document.createElement("a");
        link.href = profile.cvPath;
        link.download = profile.cvFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // No file yet, or offline — fall through to the explanation.
    } finally {
      setBusy(false);
    }
    setOpen(true);
  }, [busy]);

  return (
    <CvContext.Provider value={{ request, busy, available }}>
      {children}
      <CvDialog open={open} onClose={close} />
    </CvContext.Provider>
  );
}

export function CvButton({
  className = "btn btn-secondary",
  label = "Download CV",
}) {
  const { request, busy } = useCv();
  return (
    <button
      type="button"
      className={className}
      onClick={request}
      aria-busy={busy}
      aria-haspopup="dialog"
    >
      {busy ? (
        <Loader2 className="spin" aria-hidden="true" />
      ) : (
        <Download aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}

function CvDialog({ open, onClose }) {
  const titleId = useId();
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 30);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X aria-hidden="true" />
        </button>
        <span className="modal-icon" aria-hidden="true">
          <FileText />
        </span>
        <p className="modal-eyebrow">CV · unavailable</p>
        <h2 id={titleId}>The CV could not be loaded.</h2>
        <p className="modal-text">
          The PDF could not be loaded from this build. The project case studies
          are the most detailed record of the work available today, and the
          contact section has verified ways to get in touch directly.
        </p>
        <div className="modal-actions">
          <Link to="/work/amvett" className="btn btn-primary" onClick={onClose}>
            Read the AMVett case study
          </Link>
          <Link to="/#contact" className="btn btn-secondary" onClick={onClose}>
            Contact section
          </Link>
        </div>
      </div>
    </div>
  );
}
