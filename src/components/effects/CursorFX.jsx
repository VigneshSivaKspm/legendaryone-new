import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "../../utils/motion";

const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, summary';

/**
 * Desktop-only cursor effects: a soft spotlight and a trailing ring that
 * grows over clickable things, plus an expanding ripple on every click.
 * The native cursor is left alone. Built with plain DOM nodes so it never
 * triggers React renders.
 */
const CursorFX = () => {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;

    const ring = document.createElement("div");
    ring.className = "lo-cursor-ring";
    [ring].forEach((n) => {
      n.setAttribute("aria-hidden", "true");
      document.body.appendChild(n);
    });

    let tx = -200;
    let ty = -200;
    let rx = tx;
    let ry = ty;
    let raf = 0;
    let shown = false;

    const tick = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      // sleep once the ring has caught up with the cursor
      raf =
        Math.abs(tx - rx) > 0.3 || Math.abs(ty - ry) > 0.3
          ? requestAnimationFrame(tick)
          : 0;
    };

    const show = (v) => {
      if (shown === v) return;
      shown = v;
      ring.classList.toggle("is-on", v);
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
      show(true);
      const hot = e.target instanceof Element && e.target.closest(INTERACTIVE);
      ring.classList.toggle("is-hot", !!hot);
    };
    const onLeave = () => show(false);
    const onDown = (e) => {
      ring.classList.add("is-down");
      const r = document.createElement("div");
      r.className = "lo-click-ripple";
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      r.addEventListener("animationend", () => r.remove());
      document.body.appendChild(r);
    };
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      ring.remove();
      document.querySelectorAll(".lo-click-ripple").forEach((n) => n.remove());
    };
  }, []);

  return null;
};

export default CursorFX;
