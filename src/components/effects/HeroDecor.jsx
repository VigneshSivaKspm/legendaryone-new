import React, { useEffect, useRef } from "react";
import NetworkCanvas from "./NetworkCanvas";
import { prefersReducedMotion } from "../../utils/motion";

/**
 * Hero backdrop: interactive network, rotating orbit rings and aurora blobs.
 * Everything is decorative and pointer-events:none.
 */
const HeroDecor = () => {
  const rootRef = useRef(null);

  // Mouse parallax. Each element with data-k is moved directly with a
  // transform (smoothed in one rAF loop that sleeps when everything has
  // settled). No CSS variables and no layout reads, so a mouse move never
  // causes a style recalculation of the whole hero subtree.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    const items = [...root.querySelectorAll("[data-k]")].map((el) => ({
      el,
      k: parseFloat(el.dataset.k) || 0,
      x: 0,
      y: 0,
    }));
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let visible = true;

    const loop = () => {
      let moving = false;
      for (const it of items) {
        const gx = tx * it.k;
        const gy = ty * it.k;
        it.x += (gx - it.x) * 0.08;
        it.y += (gy - it.y) * 0.08;
        if (Math.abs(gx - it.x) > 0.05 || Math.abs(gy - it.y) > 0.05) {
          moving = true;
        }
        it.el.style.transform = `translate3d(${it.x.toFixed(2)}px, ${it.y.toFixed(2)}px, 0)`;
      }
      raf = moving ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      if (!visible) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    let io;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(root);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Aurora blobs. Plain radial gradients (no CSS blur filter, which is
          very expensive to animate) */}
      <div
        className="lo-parallax absolute -top-40 left-[2%]"
        data-k="26"
      >
        <div
          className="lo-blob w-[640px] h-[640px] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(42,127,255,0.17), rgba(42,127,255,0) 100%)",
          }}
        />
      </div>
      <div
        className="lo-parallax absolute -bottom-48 right-[0%]"
        data-k="-34"
      >
        <div
          className="lo-blob w-[680px] h-[680px] rounded-full"
          style={{
            animationDelay: "-5s",
            background:
              "radial-gradient(closest-side, rgba(132,204,22,0.20), rgba(132,204,22,0) 100%)",
          }}
        />
      </div>
      <div
        className="lo-parallax absolute top-[30%] left-[30%]"
        data-k="18"
      >
        <div
          className="lo-blob w-[480px] h-[480px] rounded-full"
          style={{
            animationDelay: "-9s",
            background:
              "radial-gradient(closest-side, rgba(85,226,255,0.15), rgba(85,226,255,0) 100%)",
          }}
        />
      </div>

      {/* Interactive network (it fades itself out behind the headline) */}
      <NetworkCanvas
        theme="light"
        density={14000}
        maxNodes={44}
        fps={30}
        centerFade
      />

      {/* Orbit rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="lo-ring lo-ring-a">
          <span className="lo-ring-dot bg-azure shadow-[0_0_14px_3px_rgba(42,127,255,0.55)]" />
        </div>
        <div className="lo-ring lo-ring-b">
          <span className="lo-ring-dot bg-llime shadow-[0_0_14px_3px_rgba(132,204,22,0.55)]" />
        </div>
      </div>
    </div>
  );
};

export default HeroDecor;
