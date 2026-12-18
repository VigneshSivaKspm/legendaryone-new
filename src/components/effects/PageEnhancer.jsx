import React, { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import NetworkCanvas from "./NetworkCanvas";
import { prefersReducedMotion } from "../../utils/motion";

const radial = (rgb, a) =>
  `radial-gradient(closest-side, rgba(${rgb},${a}), rgba(${rgb},0) 100%)`;

// Animated tech backdrop for the top section of every inner page.
const PageDecor = () => (
  <>
    <div
      className="lo-blob absolute -top-40 -right-32 w-[620px] h-[620px] rounded-full"
      style={{ background: radial("42,127,255", 0.15) }}
    />
    <div
      className="lo-blob absolute -bottom-48 -left-32 w-[580px] h-[580px] rounded-full"
      style={{ background: radial("132,204,22", 0.17), animationDelay: "-6s" }}
    />
    <div className="absolute right-[10%] top-[36%]">
      <div className="lo-ring lo-ring-a" style={{ "--s": "min(560px, 110vw)" }}>
        <span className="lo-ring-dot bg-azure shadow-[0_0_14px_3px_rgba(42,127,255,0.55)]" />
      </div>
    </div>
    <NetworkCanvas
      theme="light"
      density={17000}
      maxNodes={26}
      fps={24}
      linkAlpha={0.22}
    />
  </>
);

let aosReady = false;
const ensureAos = () => {
  if (aosReady) return;
  aosReady = true;
  AOS.init({
    duration: 700,
    once: true,
    offset: 60,
    easing: "ease-out-cubic",
    disable: () => prefersReducedMotion(),
  });
};

// Give every page the same scroll-reveal treatment, even pages whose markup
// has no data-aos attributes (service pages, privacy policy, ...).
const autoReveal = (root) => {
  const inScope = (el) =>
    !el.closest("[data-aos], header, footer, .lo-page-decor");

  root.querySelectorAll("section h1, section h2").forEach((el) => {
    if (inScope(el)) el.setAttribute("data-aos", "fade-up");
  });

  root
    .querySelectorAll(
      'section [class*="rounded-2xl"][class*="shadow-card"], section [class*="rounded-3xl"]',
    )
    .forEach((el) => {
      if (!inScope(el)) return;
      const siblings = el.parentElement
        ? [...el.parentElement.children].filter((c) => c.tagName === el.tagName)
        : [];
      const i = Math.max(0, siblings.indexOf(el));
      el.setAttribute("data-aos", "fade-up");
      el.setAttribute("data-aos-delay", String(Math.min(i, 5) * 70));
    });

  // Flowing gradient on page-title accents (same effect as the home hero)
  root
    .querySelectorAll("section h1 .bg-clip-text")
    .forEach((el) => el.classList.add("lo-gradflow"));
};

/**
 * One place that brings the site's motion to every route:
 *  - animated network/aurora/orbit backdrop in each inner page's first section
 *  - automatic scroll-reveal for headings, cards and panels
 *  - animated gradient on page-title accents
 * The home page ships its own hero, so only reveal/gradient apply there.
 */
const PageEnhancer = () => {
  const { pathname } = useLocation();
  const [host, setHost] = useState(null);

  useLayoutEffect(() => {
    const root = document.getElementById("root");
    if (!root) return undefined;
    setHost(null);
    let created = null;

    if (pathname !== "/") {
      const first = [...root.querySelectorAll("section")].find(
        (s) => !s.closest("header, footer"),
      );
      if (first) {
        if (getComputedStyle(first).position === "static") {
          first.style.position = "relative";
        }
        first.style.isolation = "isolate";
        created = document.createElement("div");
        created.className = "lo-page-decor";
        created.setAttribute("aria-hidden", "true");
        first.insertBefore(created, first.firstChild);
        setHost(created);
      }
    }

    ensureAos();
    autoReveal(root);
    AOS.refreshHard();

    return () => {
      created?.remove();
    };
  }, [pathname]);

  return host ? createPortal(<PageDecor />, host) : null;
};

export default PageEnhancer;
