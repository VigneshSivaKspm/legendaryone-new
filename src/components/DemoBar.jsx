import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DEMO_CATEGORIES } from "../data/demos";

const arrow =
  "hidden lg:flex w-8 h-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-navy hover:border-azure hover:text-azure disabled:opacity-30 disabled:pointer-events-none transition-colors";

// The only bar on the Demo page: way back, search, categories, quote.
const DemoBar = ({ items, category, search, onSearch, onCategory }) => {
  const chips = [
    { id: "all", label: "All", count: items.length },
    ...DEMO_CATEGORIES.map((c) => ({
      ...c,
      count: items.filter((d) => d.category === c.id).length,
    })),
  ];
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = () => {
    const el = trackRef.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  };

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  // Keep the selected category visible (e.g. when opened from a shared link).
  useEffect(() => {
    const el = trackRef.current;
    const active = el?.querySelector('[aria-pressed="true"]');
    if (active) {
      el.scrollTo({
        left: active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [category]);

  const nudge = (dir) => trackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/70 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap lg:flex-nowrap items-center gap-2 lg:gap-3">
        <Link
          to="/"
          className="order-1 flex items-center gap-2 flex-shrink-0 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100 transition-colors"
          aria-label="Back to Legendary One website"
        >
          <span className="text-slate-400 text-lg leading-none">←</span>
          <img src="/logo.png" alt="" className="w-7 h-7 object-contain" />
          <span className="hidden xl:inline font-black text-[13px] tracking-tight whitespace-nowrap">
            <span className="bg-gradient-to-r from-azure to-llime bg-clip-text text-transparent">LEGENDARY</span>
            <span className="text-navy"> ONE</span>
          </span>
        </Link>

        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search your industry…"
          aria-label="Search demos"
          className="order-2 flex-1 min-w-0 lg:flex-none lg:w-52 px-4 py-2 rounded-full border border-slate-200 bg-white text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:border-azure focus:ring-4 focus:ring-azure/10"
        />

        <Link
          to="/contact"
          className="order-3 lg:order-4 flex-shrink-0 px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold whitespace-nowrap hover:bg-azure transition-colors"
        >
          Free Quote
        </Link>

        <div className="order-4 lg:order-3 w-full lg:w-auto lg:flex-1 min-w-0 flex items-center gap-1.5">
          <button type="button" className={arrow} onClick={() => nudge(-1)} disabled={edges.start} aria-label="Scroll categories left">
            ‹
          </button>
          <div
            ref={trackRef}
            onScroll={measure}
            className="relative flex-1 min-w-0 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter demos by category"
          >
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={category === c.id}
                onClick={() => onCategory(c.id)}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap transition-colors ${
                  category === c.id
                    ? "bg-navy text-white border-navy"
                    : "bg-white text-slate-600 border-slate-200 hover:border-azure/40 hover:text-azure"
                }`}
              >
                {c.label}
                <span className={`text-[10px] ${category === c.id ? "text-white/60" : "text-slate-400"}`}>{c.count}</span>
              </button>
            ))}
          </div>
          <button type="button" className={arrow} onClick={() => nudge(1)} disabled={edges.end} aria-label="Scroll categories right">
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoBar;
