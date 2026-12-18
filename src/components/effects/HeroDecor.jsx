import React, { useEffect, useRef, useState } from "react";
import NetworkCanvas from "./NetworkCanvas";
import { prefersReducedMotion } from "../../utils/motion";

// Floating tech "chips" around the hero. k = parallax strength, d = bob delay.
const CHIPS = [
  { t: "React", c: "#22b8e0", x: "4%", y: "16%", k: 1.0, d: 0 },
  { t: "Node.js", c: "#5fa04e", x: "13%", y: "36%", k: 1.6, d: 1.2 },
  { t: "Flutter", c: "#2A7FFF", x: "3%", y: "28%", k: 0.8, d: 2.1 },
  { t: "AWS", c: "#f59e0b", x: "86%", y: "14%", k: 1.4, d: 0.6 },
  { t: "Figma", c: "#a259ff", x: "80%", y: "34%", k: 0.9, d: 1.8 },
  { t: "Next.js", c: "#0F172A", x: "88%", y: "43%", k: 1.7, d: 2.6 },
  { t: "AI / ML", c: "#84cc16", x: "21%", y: "12%", k: 1.2, d: 3.1 },
  { t: "</> Code", c: "#2A7FFF", x: "74%", y: "10%", k: 0.7, d: 3.6 },
];

const TERMINAL_LINES = [
  "$ npx create-legendary-app",
  "✓ Design system ready",
  "✓ API & database connected",
  "✓ Deployed — live in 2 weeks 🚀",
];

// Looping "typing" terminal card.
const TerminalCard = () => {
  const reduce = prefersReducedMotion();
  const [line, setLine] = useState(reduce ? TERMINAL_LINES.length : 0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    let t;
    if (line >= TERMINAL_LINES.length) {
      t = setTimeout(() => {
        setLine(0);
        setChars(0);
      }, 2600);
    } else if (chars < TERMINAL_LINES[line].length) {
      t = setTimeout(() => setChars((c) => c + 1), line === 0 ? 55 : 28);
    } else {
      t = setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, 420);
    }
    return () => clearTimeout(t);
  }, [line, chars, reduce]);

  return (
    <div className="w-[236px] rounded-xl overflow-hidden bg-[#0b1226] border border-white/10 shadow-[0_14px_36px_rgba(15,23,42,0.3)] text-left">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border-b border-white/10">
        <span className="w-2 h-2 rounded-full bg-red-400/90" />
        <span className="w-2 h-2 rounded-full bg-amber-300/90" />
        <span className="w-2 h-2 rounded-full bg-llime" />
        <span className="ml-2 text-[10px] font-mono text-slate-400">
          legendary — zsh
        </span>
      </div>
      <div className="px-3 py-2.5 font-mono text-[10.5px] leading-[1.55] min-h-[104px]">
        {TERMINAL_LINES.map((l, i) => {
          if (i > line) return null;
          const text = i < line ? l : l.slice(0, chars);
          const isCmd = i === 0;
          return (
            <div
              key={i}
              className={isCmd ? "text-cyan-300" : "text-emerald-300/90"}
            >
              {text}
              {i === line && <span className="lo-caret-block">▍</span>}
            </div>
          );
        })}
        {line >= TERMINAL_LINES.length && (
          <div className="text-slate-500">
            <span className="lo-caret-block">▍</span>
          </div>
        )}
      </div>
    </div>
  );
};

// Animated growth chart card.
const GrowthCard = () => (
  <div className="w-[210px] rounded-xl bg-white/95 border border-azure/15 shadow-[0_14px_36px_rgba(42,127,255,0.16)] px-4 py-3 text-left">
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Client growth
      </span>
      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        live
      </span>
    </div>
    <div className="mt-1 text-2xl font-black text-navy tracking-tight">
      +248%
      <span className="ml-1 text-[10px] font-semibold text-slate-400">
        traffic
      </span>
    </div>
    <svg viewBox="0 0 140 44" className="w-full h-11 mt-1 overflow-visible">
      <defs>
        <linearGradient id="loGrowStroke" x1="0" x2="1">
          <stop offset="0%" stopColor="#2A7FFF" />
          <stop offset="100%" stopColor="#84cc16" />
        </linearGradient>
        <linearGradient id="loGrowFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2A7FFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2A7FFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="lo-grow-fill"
        d="M0 40 C18 38 28 31 44 29 S72 19 88 15 S118 8 140 3 L140 44 L0 44 Z"
        fill="url(#loGrowFill)"
      />
      <path
        className="lo-grow-line"
        d="M0 40 C18 38 28 31 44 29 S72 19 88 15 S118 8 140 3"
        fill="none"
        stroke="url(#loGrowStroke)"
        strokeWidth="2.4"
        strokeLinecap="round"
        pathLength="1"
      />
      <circle className="lo-grow-dot" cx="140" cy="3" r="3.2" fill="#84cc16" />
    </svg>
  </div>
);

/**
 * Hero backdrop: interactive network, rotating orbit rings, aurora blobs,
 * parallax-floating tech chips, a typing terminal and a growth chart.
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

      {/* Floating tech chips (xl+ screens only, so they never crowd the text) */}
      {CHIPS.map((c) => (
        <div
          key={c.t}
          className="lo-parallax absolute hidden xl:block"
          style={{ left: c.x, top: `max(${c.y}, 140px)` }}
          data-k={c.k * 22}
        >
          <span
            className="lo-bob inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-azure/15 shadow-[0_6px_18px_rgba(42,127,255,0.12)] text-[12px] font-bold text-navy/75 whitespace-nowrap"
            style={{ animationDelay: `-${c.d}s`, animationDuration: `${6 + c.d}s` }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: c.c, boxShadow: `0 0 8px ${c.c}` }}
            />
            {c.t}
          </span>
        </div>
      ))}

      {/* Feature cards — wide screens only (they're the heaviest pieces and
          would crowd the headline on laptops) */}
      <div
        className="lo-parallax absolute hidden 2xl:block left-[2.5%] bottom-[260px]"
        data-k="14"
      >
        <div className="lo-bob" style={{ animationDuration: "8s" }}>
          <TerminalCard />
        </div>
      </div>
      <div
        className="lo-parallax absolute hidden 2xl:block right-[3%] top-[57%]"
        data-k="-16"
      >
        <div
          className="lo-bob"
          style={{ animationDuration: "9s", animationDelay: "-3s" }}
        >
          <GrowthCard />
        </div>
      </div>
    </div>
  );
};

export default HeroDecor;
