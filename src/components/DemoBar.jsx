import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DEMO_CATEGORIES, demos } from "../data/demos";
import { products } from "../data/products";

const arrow =
  "hidden lg:flex w-8 h-8 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-navy hover:border-azure hover:text-azure disabled:opacity-30 disabled:pointer-events-none transition-colors";

const SECTIONS = [
  {
    id: "websites",
    to: "/demo",
    label: "Websites",
    count: demos.filter((d) => !d.soon).length,
    icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  },
  {
    id: "products",
    to: "/products",
    label: "Products",
    count: products.filter((d) => !d.soon).length,
    icon: "M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zm10-4a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z",
  },
];

// The only bar on these pages: way back, Websites / Products switch, search,
// categories and quote.
const DemoBar = ({ section, items, category, search, onSearch, onCategory }) => {
  const chips = [
    { id: "all", label: "All", count: items.length },
    ...DEMO_CATEGORIES.map((c) => ({
      ...c,
      count: items.filter((d) => d.category === c.id).length,
    })).filter((c) => c.count > 0),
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
      <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2 flex flex-wrap lg:flex-nowrap items-center gap-2 lg:gap-3">
        <Link
          to="/"
          className="order-1 flex items-center gap-2 flex-shrink-0 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100 transition-colors"
          aria-label="Back to Legendary One website"
        >
          <span className="text-slate-400 text-lg leading-none">←</span>
          <img src="/logo.png" alt="" className="w-6 h-6 object-contain" />
          <span className="hidden xl:inline font-black text-[13px] tracking-tight whitespace-nowrap">
            <span className="bg-gradient-to-r from-azure to-llime bg-clip-text text-transparent">LEGENDARY</span>
            <span className="text-navy"> ONE</span>
          </span>
        </Link>

        {/* Websites / Products switch: the main way between the two sections */}
        <nav
          aria-label="Browse websites or products"
          className="order-2 flex flex-1 lg:flex-none p-1 gap-1 rounded-xl bg-navy shadow-[0_6px_18px_rgba(15,23,42,0.28)]"
        >
          {SECTIONS.map((s) => {
            const active = section === s.id;
            return (
              <Link
                key={s.id}
                to={s.to}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-1 lg:flex-none items-center justify-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-[13px] font-extrabold whitespace-nowrap transition-all duration-200 ${
                  active
                    ? "bg-azure text-white shadow-[0_0_18px_rgba(42,127,255,0.7)]"
                    : "text-white hover:bg-white/15"
                }`}
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
                </svg>
                {s.label}
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${active ? "bg-white/25" : "bg-white/15"}`}>
                  {s.count}
                </span>
                {!active && (
                  <span className="absolute -top-1 -right-1 flex w-2.5 h-2.5" aria-hidden="true">
                    <span className="absolute inset-0 rounded-full bg-llime animate-ping opacity-80" />
                    <span className="relative w-2.5 h-2.5 rounded-full bg-llime" />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search your industry…"
          aria-label="Search by industry"
          className="order-3 flex-1 min-w-0 lg:flex-none lg:w-44 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:border-azure focus:ring-4 focus:ring-azure/10"
        />

        <Link
          to="/contact"
          className="order-4 lg:order-5 flex-shrink-0 px-3.5 py-1.5 rounded-lg bg-navy text-white text-xs font-semibold whitespace-nowrap hover:bg-azure transition-colors"
        >
          Free Quote
        </Link>

        <div className="order-5 lg:order-4 w-full lg:w-auto lg:flex-1 min-w-0 flex items-center gap-1.5">
          <button type="button" className={arrow} onClick={() => nudge(-1)} disabled={edges.start} aria-label="Scroll categories left">
            ‹
          </button>
          <div
            ref={trackRef}
            onScroll={measure}
            className="relative flex-1 min-w-0 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter by category"
          >
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={category === c.id}
                onClick={() => onCategory(c.id)}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap transition-colors ${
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
