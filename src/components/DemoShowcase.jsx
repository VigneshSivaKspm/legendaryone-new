import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AOS from "aos";
import SEO from "./SEO";
import DemoBar from "./DemoBar";
import DemoRow from "./DemoRow";
import DemoPreview from "./DemoPreview";
import { DEMO_CATEGORIES } from "../data/demos";

// A strip of screenshots drifting right to left under the headline.
const Showreel = ({ items }) => (
  <div
    className="hidden sm:block mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    aria-hidden="true"
  >
    <div className="flex w-max mq-track" style={{ animationDuration: "80s" }}>
      {[...items.slice(0, 12), ...items.slice(0, 12)].map((demo, n) => (
        <img
          key={`${demo.slug}-${n}`}
          src={demo.image}
          alt=""
          width="1008"
          height="630"
          loading="lazy"
          decoding="async"
          className="w-40 mr-3 my-1 rounded-lg border border-slate-200/80 shadow-md"
        />
      ))}
    </div>
  </div>
);

const matches = (demo, query) =>
  `${demo.industry} ${demo.name} ${demo.blurb}`.toLowerCase().includes(query);

const showGallery = () =>
  document.getElementById("demo-gallery")?.scrollIntoView({ behavior: "smooth" });

/**
 * Full-screen gallery shared by /demo (websites) and /products (software).
 * `items` are entries from src/data; `copy` holds the page wording.
 */
const DemoShowcase = ({ items, copy }) => {
  const [params, setParams] = useSearchParams();
  const [preview, setPreview] = useState(null);

  const requested = params.get("category");
  const category = DEMO_CATEGORIES.some((c) => c.id === requested) ? requested : "all";
  const search = params.get("q") || "";
  const query = search.trim().toLowerCase();
  const liveItems = items.filter((d) => !d.soon);

  // Filters live in the URL so a filtered list can be shared with a client.
  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
    showGallery();
  };

  const groups = DEMO_CATEGORIES.filter((c) => category === "all" || c.id === category)
    .map((c) => ({
      ...c,
      items: items.filter((d) => d.category === c.id && (!query || matches(d, query))),
    }))
    .filter((c) => c.items.length > 0);

  const visible = groups.flatMap((g) => g.items);
  const previewable = visible.filter((d) => !d.soon);

  useEffect(() => {
    const t = setTimeout(() => AOS.refresh(), 60);
    return () => clearTimeout(t);
  }, [category, query]);

  const close = useCallback(() => setPreview(null), []);
  const step = useCallback(
    (dir) =>
      setPreview((current) => {
        const i = previewable.findIndex((d) => d.slug === current?.slug);
        return previewable[(i + dir + previewable.length) % previewable.length] || current;
      }),
    [previewable],
  );

  return (
    <div className="lo-demo">
      <SEO
        title={copy.seoTitle(liveItems.length)}
        description={copy.seoDescription(liveItems.length)}
        pathname={copy.path}
        keywords={copy.keywords}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: copy.crumb, path: copy.path },
        ]}
      />

      <DemoBar
        section={copy.section}
        items={items}
        category={category}
        search={search}
        onSearch={(value) => setFilter("q", value)}
        onCategory={(id) => setFilter("category", id)}
      />

      {/* Hero, kept short so the items are on the first screen */}
      <section className="relative overflow-hidden pt-5 pb-3 bg-gradient-to-b from-[#f0f7ff] to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative">
          <span className="inline-flex items-center gap-2 px-3 py-0.5 text-[10px] font-bold text-azure bg-azure/10 rounded-full uppercase tracking-widest mb-2">
            {liveItems.length} {copy.badge} · {DEMO_CATEGORIES.length} Categories
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-navy leading-tight mb-1">
            {copy.title} <span className="text-azure">{copy.titleAccent}</span>
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">{copy.subtitle}</p>
          <Link
            to={copy.cross.to}
            className="group mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy text-white text-xs sm:text-sm font-bold shadow-[0_8px_22px_rgba(15,23,42,0.25)] hover:bg-azure hover:-translate-y-0.5 transition-all"
          >
            {copy.cross.label}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>

        <Showreel items={liveItems} />
      </section>

      {/* Gallery */}
      <section id="demo-gallery" className="relative overflow-hidden bg-slate-50/70 pt-5 pb-14 scroll-mt-24 lg:scroll-mt-14">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-5 lg:px-6">
          <p className="sr-only" aria-live="polite">{visible.length} shown</p>

          {groups.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="font-display font-bold text-xl text-navy mb-2">Nothing matches “{search}”</h3>
              <p className="text-sm text-slate-500 mb-6">We can still build it for your industry.</p>
              <button
                type="button"
                onClick={() => setParams({}, { replace: true })}
                className="px-6 py-3 rounded-lg bg-navy text-white text-sm font-semibold"
              >
                Show all
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.id} className="mb-7">
                <header className="flex items-center gap-2.5 mb-3">
                  <span className="w-1 h-5 rounded-full bg-azure" />
                  <h2 className="font-display font-black text-base sm:text-lg text-navy">{group.label}</h2>
                  <span className="px-2 py-0.5 rounded-full bg-azure/10 text-azure text-[11px] font-black">
                    {group.items.length}
                  </span>
                  <span className="flex-1 h-px bg-slate-200" />
                </header>
                <DemoRow
                  key={group.items.map((d) => d.slug).join()}
                  items={group.items}
                  onPreview={setPreview}
                  paused={Boolean(preview)}
                />
              </div>
            ))
          )}

          {/* CTA */}
          <div className="relative overflow-hidden rounded-xl bg-navy px-6 py-8 sm:p-9 text-center">
            <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />
            <div className="relative">
              <h2 className="font-display font-black text-xl sm:text-2xl text-white mb-2">
                Don't see your industry?
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mb-5">{copy.cta}</p>
              <Link
                to="/contact"
                className="inline-block px-6 py-2.5 rounded-lg bg-white text-navy text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                Start your project
              </Link>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-400 mt-6">
            LEO brands, names and data shown here are fictional and for illustration only.
          </p>
        </div>
      </section>

      {preview && <DemoPreview demo={preview} onClose={close} onStep={step} />}
    </div>
  );
};

export default DemoShowcase;
