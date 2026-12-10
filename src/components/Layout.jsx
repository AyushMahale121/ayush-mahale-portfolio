import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function ScrollManager({ mainRef }) {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        target.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      });
      return () => cancelAnimationFrame(frame);
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
    return undefined;
  }, [location.pathname, location.hash, mainRef]);

  return null;
}

export default function Layout() {
  const mainRef = useRef(null);

  return (
    <>
      <div className="site-bg" aria-hidden="true">
        <div className="site-bg-grid" />
        <div className="site-bg-glow site-bg-glow--a" />
        <div className="site-bg-glow site-bg-glow--b" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />
      <ScrollManager mainRef={mainRef} />

      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
