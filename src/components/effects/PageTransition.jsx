import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { prefersReducedMotion } from "../../utils/motion";

// Panel colours, left → right (brand gradient: navy → azure → cyan → lime)
const PANELS = [
  "linear-gradient(180deg,#0b1226,#14284f)",
  "linear-gradient(180deg,#14407f,#2a7fff)",
  "linear-gradient(180deg,#2a7fff,#22d3ee)",
  "linear-gradient(180deg,#22d3ee,#84dcc6)",
  "linear-gradient(180deg,#84dcc6,#a5f04c)",
];

const COVER_MS = 480; // time for the panels to fully cover the screen
const REVEAL_MS = 760; // time for the panels to fully leave again

/**
 * Page transition: coloured panels sweep down over the screen, the route
 * changes while the screen is covered, then the panels sweep away to reveal
 * the new page (logo flashes in between).
 *
 *  - Internal link clicks play "cover" first, then navigate.
 *  - Any other route change (back/forward, programmatic) starts already
 *    covered, so the new page never flashes before the reveal.
 *  - Reduced-motion users get instant navigation.
 */
const PageTransition = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal
  const prevPath = useRef(pathname);
  const timers = useRef([]);
  const busy = useRef(false);

  const later = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  };

  // Route changed → (re)start the reveal. Layout effect = before first paint.
  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    if (prefersReducedMotion()) {
      busy.current = false;
      setPhase("idle");
      return;
    }
    setPhase("reveal");
    later(() => {
      setPhase("idle");
      busy.current = false;
    }, REVEAL_MS);
  }, [pathname]);

  // Intercept internal link clicks to play the "cover" half first.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const onClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;

      let url;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return; // same page / in-page anchor: let the browser handle it
      }

      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      setPhase("cover");
      later(() => navigate(url.pathname + url.search + url.hash), COVER_MS);
      // Safety net: never leave the screen covered if navigation is a no-op
      later(() => {
        if (busy.current && prevPath.current === window.location.pathname) {
          setPhase("idle");
          busy.current = false;
        }
      }, COVER_MS + 1500);
    };

    // Capture phase so we run before React Router's own <Link> handler.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  if (phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className={`lo-pt ${phase === "cover" ? "is-cover" : "is-reveal"}`}
    >
      {PANELS.map((bg, i) => (
        <span
          key={i}
          className="lo-pt-col"
          style={{ background: bg, "--i": i }}
        />
      ))}
      <div className="lo-pt-center">
        <div className="lo-pt-logo">
          <span className="lo-pt-spin" />
          <img src="/logo.png" alt="" width="56" height="56" />
        </div>
      </div>
    </div>
  );
};

export default PageTransition;
