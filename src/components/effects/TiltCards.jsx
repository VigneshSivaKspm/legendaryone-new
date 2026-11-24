import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "../../utils/motion";

// Content cards across the site share these utility classes.
const CARD = '[class*="rounded-2xl"][class*="shadow-card"]';
const MAX_TILT = 7; // degrees

/**
 * Site-wide 3D tilt + moving spotlight on content cards, via one delegated
 * listener (no per-card wiring). Skips touch devices, reduced-motion users
 * and very large panels (forms, sections) that shouldn't tilt.
 */
const TiltCards = () => {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;

    let current = null;
    let raf = 0;
    let lastEvent = null;

    const reset = (el) => {
      if (!el) return;
      el.style.transform = "";
      el.style.removeProperty("will-change");
      el.removeAttribute("data-tilting");
    };

    const isTiltable = (el) => {
      const r = el.getBoundingClientRect();
      return r.width <= 520 && r.height <= 620 && r.width > 120;
    };

    const apply = () => {
      raf = 0;
      const e = lastEvent;
      if (!e) return;
      const card =
        e.target instanceof Element ? e.target.closest(CARD) : null;

      if (card !== current) {
        reset(current);
        current = card && isTiltable(card) ? card : null;
        if (current) {
          if (getComputedStyle(current).position === "static") {
            current.style.position = "relative";
          }
          current.style.willChange = "transform";
          current.setAttribute("data-tilting", "");
        }
      }
      if (!current) return;

      const r = current.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * MAX_TILT * 2;
      const ry = (px - 0.5) * MAX_TILT * 2;
      current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      current.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      current.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    };

    const onMove = (e) => {
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      lastEvent = null;
      reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      reset(current);
    };
  }, []);

  return null;
};

export default TiltCards;
