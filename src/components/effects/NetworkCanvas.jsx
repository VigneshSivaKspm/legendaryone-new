import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/motion";

const THEMES = {
  light: {
    nodes: ["#2A7FFF", "#84cc16"],
    halo: ["rgba(42,127,255,0.14)", "rgba(132,204,22,0.16)"],
    link: "42,127,255",
    mouseLink: "132,204,22",
    pulseHalo: "rgba(42,127,255,0.18)",
    pulseCore: "rgba(42,127,255,0.95)",
    glow: "rgba(42,127,255,0.10)",
  },
  dark: {
    nodes: ["#93c5fd", "#bef264"],
    halo: ["rgba(96,165,250,0.18)", "rgba(163,230,53,0.18)"],
    link: "96,165,250",
    mouseLink: "163,230,53",
    pulseHalo: "rgba(34,211,238,0.22)",
    pulseCore: "rgba(165,243,252,0.95)",
    glow: "rgba(42,127,255,0.22)",
  },
};

const BUCKETS = 4; // links are drawn in a few alpha groups = few stroke() calls

/**
 * Interactive neural-network backdrop (performance-tuned).
 * - frame-rate capped (default 30fps) with time-based motion, so it looks the
 *   same but costs half the CPU/GPU of a 60fps loop
 * - low-DPR backing store, batched draw calls (one path per colour/alpha)
 * - no pointer-event layout reads: the cursor position is only read inside the
 *   draw loop, and only while the cursor is over the page
 * - sleeps when off-screen or when the tab is hidden
 */
const NetworkCanvas = ({
  theme = "light",
  density = 12000, // px² of area per node (higher = fewer nodes)
  maxNodes = 50,
  linkDist = 125,
  linkAlpha = 0.28,
  fps = 30,
  maxDpr = 1,
  centerFade = false, // fade nodes/links out behind centred content
  className = "",
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !host || !ctx) return undefined;

    const T = THEMES[theme] || THEMES.light;
    const reduce = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const interval = 1000 / fps;
    const MOUSE_R = 150;
    const LINK2 = linkDist * linkDist;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let spawnTimer = 0;
    let visible = true;
    let particles = [];
    let pulses = [];
    let pointer = null; // { x, y } in client coordinates
    const buckets = Array.from({ length: BUCKETS }, () => []);

    // 0..1 visibility factor for content-centred fade
    const fadeAt = (x, y) => {
      if (!centerFade) return 1;
      const nx = (x - w / 2) / (w * 0.46);
      const ny = (y - h / 2) / (h * 0.44);
      const d = Math.sqrt(nx * nx + ny * ny);
      return Math.max(0.06, Math.min(1, (d - 0.3) / 0.7));
    };

    const seed = () => {
      const n = Math.round(Math.min(maxNodes, Math.max(14, (w * h) / density)));
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.2 + Math.random() * 1.6,
        alt: Math.random() < 0.22,
      }));
      pulses = [];
    };

    const draw = (move, dt) => {
      const k = Math.min(3, dt / 16.67); // motion scale so speed is fps-independent
      ctx.clearRect(0, 0, w, h);

      // Cursor in canvas coordinates (one layout read per drawn frame, and
      // only while the cursor is over the page)
      let mx = -9999;
      let my = -9999;
      if (pointer) {
        const r = canvas.getBoundingClientRect();
        if (r.width && r.height) {
          const x = (pointer.x - r.left) * (w / r.width);
          const y = (pointer.y - r.top) * (h / r.height);
          if (x >= 0 && x <= w && y >= 0 && y <= h) {
            mx = x;
            my = y;
          }
        }
      }

      if (mx > -999) {
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 130);
        g.addColorStop(0, T.glow);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mx - 130, my - 130, 260, 260);
      }

      if (move) {
        for (const p of particles) {
          p.x += p.vx * k;
          p.y += p.vy * k;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          p.x = Math.max(0, Math.min(w, p.x));
          p.y = Math.max(0, Math.min(h, p.y));
          const dx = p.x - mx;
          const dy = p.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_R * MOUSE_R && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = (1 - d / MOUSE_R) * 1.1 * k;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
      }

      // Links → alpha buckets (4 stroke() calls instead of one per link)
      for (const b of buckets) b.length = 0;
      const mouseLinks = [];
      const n = particles.length;
      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            const strength = 1 - Math.sqrt(d2) / linkDist; // 0..1
            const f = centerFade ? fadeAt((a.x + b.x) / 2, (a.y + b.y) / 2) : 1;
            const bi = Math.min(BUCKETS - 1, Math.floor(strength * f * BUCKETS));
            buckets[bi].push(a.x, a.y, b.x, b.y);
          }
        }
        if (mx > -999) {
          const ddx = a.x - mx;
          const ddy = a.y - my;
          const md = Math.sqrt(ddx * ddx + ddy * ddy);
          if (md < MOUSE_R) mouseLinks.push(a.x, a.y, 1 - md / MOUSE_R);
        }
      }
      ctx.lineWidth = 0.9;
      for (let bi = 0; bi < BUCKETS; bi++) {
        const seg = buckets[bi];
        if (!seg.length) continue;
        ctx.strokeStyle = `rgba(${T.link},${((bi + 0.5) / BUCKETS) * linkAlpha * 1.6})`;
        ctx.beginPath();
        for (let s = 0; s < seg.length; s += 4) {
          ctx.moveTo(seg[s], seg[s + 1]);
          ctx.lineTo(seg[s + 2], seg[s + 3]);
        }
        ctx.stroke();
      }
      for (let s = 0; s < mouseLinks.length; s += 3) {
        ctx.strokeStyle = `rgba(${T.mouseLink},${mouseLinks[s + 2] * 0.7})`;
        ctx.beginPath();
        ctx.moveTo(mouseLinks[s], mouseLinks[s + 1]);
        ctx.lineTo(mx, my);
        ctx.stroke();
      }

      // Data pulses
      if (move) {
        spawnTimer += dt;
        if (spawnTimer > 420 && pulses.length < 5 && n > 1) {
          spawnTimer = 0;
          for (let t = 0; t < 14; t++) {
            const a = (Math.random() * n) | 0;
            const b = (Math.random() * n) | 0;
            if (a === b) continue;
            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;
            if (dx * dx + dy * dy < LINK2) {
              pulses.push({ a, b, t: 0 });
              break;
            }
          }
        }
        pulses = pulses.filter((pl) => (pl.t += 0.022 * k) < 1);
      }
      for (const pl of pulses) {
        const pa = particles[pl.a];
        const pb = particles[pl.b];
        if (!pa || !pb) continue;
        const x = pa.x + (pb.x - pa.x) * pl.t;
        const y = pa.y + (pb.y - pa.y) * pl.t;
        if (fadeAt(x, y) < 0.3) continue;
        ctx.fillStyle = T.pulseHalo;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = T.pulseCore;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes: one batched path per (halo/core) x colour = 4 fills
      for (let c = 0; c < 2; c++) {
        const alt = c === 1;
        ctx.fillStyle = T.halo[c];
        ctx.beginPath();
        for (const p of particles) {
          if (p.alt !== alt || fadeAt(p.x, p.y) < 0.3) continue;
          const r = p.r * 3.2;
          ctx.moveTo(p.x + r, p.y);
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.fillStyle = T.nodes[c];
        ctx.beginPath();
        for (const p of particles) {
          if (p.alt !== alt || fadeAt(p.x, p.y) < 0.3) continue;
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const resize = () => {
      const nw = host.clientWidth;
      const nh = host.clientHeight;
      if (!nw || !nh) return;
      if (nw === w && nh === h) return; // unchanged → keep the current nodes
      w = nw;
      h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(false, interval);
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = now - last;
      if (dt < interval - 2) return; // frame-rate cap
      last = now;
      draw(true, Math.min(dt, 100));
    };
    const start = () => {
      if (!raf && !reduce && w && visible && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only remember where the cursor is; everything else happens in draw().
    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      pointer = null;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        resize();
        start();
      });
      ro.observe(host);
    }
    let io;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      });
      io.observe(host);
    }
    resize();
    start();

    return () => {
      stop();
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme, density, maxNodes, linkDist, linkAlpha, fps, maxDpr, centerFade]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none ${className}`}
    />
  );
};

export default NetworkCanvas;
