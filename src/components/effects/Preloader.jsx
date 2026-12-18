import React, { useEffect, useState } from "react";
import { prefersReducedMotion } from "../../utils/motion";

const KEY = "lo_intro_seen";

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * Short branded intro shown once per browser session: logo inside orbiting
 * rings, a loading bar, then the curtain lifts. Skipped for reduced-motion
 * users and on repeat visits in the same session.
 */
const Preloader = () => {
  const [phase, setPhase] = useState(() =>
    prefersReducedMotion() || alreadySeen() ? "gone" : "show",
  );

  // Runs once on mount. (Depending on `phase` here would cancel the removal
  // timer the moment the phase flips to "leave".)
  useEffect(() => {
    if (phase !== "show") return undefined;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    const t1 = setTimeout(() => setPhase("leave"), 1250);
    const t2 = setTimeout(() => setPhase("gone"), 1250 + 750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`lo-preloader ${phase === "leave" ? "is-leaving" : ""}`}
    >
      <div className="lo-pre-grid" />
      <div className="lo-pre-center">
        <div className="lo-pre-logo-wrap">
          <span className="lo-pre-ring lo-pre-ring-a" />
          <span className="lo-pre-ring lo-pre-ring-b" />
          <img
            src="/logo.png"
            alt=""
            className="lo-pre-logo"
            width="72"
            height="72"
          />
        </div>
        <div className="lo-pre-title">
          {"LEGENDARY ONE".split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.15 + i * 0.045}s` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
        <div className="lo-pre-bar">
          <span />
        </div>
        <div className="lo-pre-sub">Initializing digital experience…</div>
      </div>
    </div>
  );
};

export default Preloader;
