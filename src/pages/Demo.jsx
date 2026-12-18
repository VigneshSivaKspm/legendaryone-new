import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import AOS from "aos";
import SEO from "../components/SEO";
import DemoBar from "../components/DemoBar";
import DemoRow from "../components/DemoRow";
import DemoPreview from "../components/DemoPreview";
import { DEMO_CATEGORIES, demos, liveDemos } from "../data/demos";

// A strip of screenshots drifting right to left under the headline.
const Showreel = () => (
  <div
    className="hidden sm:block mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    aria-hidden="true"
  >
    <div className="flex w-max mq-track" style={{ animationDuration: "80s" }}>
      {[...liveDemos.slice(0, 12), ...liveDemos.slice(0, 12)].map((demo, n) => (
        <img
          key={`${demo.slug}-${n}`}
          src={demo.image}
          alt=""
          width="1008"
          height="630"
          loading="lazy"
          decoding="async"
          className="w-56 mr-4 my-2 rounded-xl border border-slate-200/80 shadow-md"
        />
      ))}
    </div>
  </div>
);

const matches = (demo, query) =>
  `${demo.industry} ${demo.name} ${demo.blurb}`.toLowerCase().includes(query);

const showGallery = () =>
  document.getElementById("demo-gallery")?.scrollIntoView({ behavior: "smooth" });

const Demo = () => {
  const [params, setParams] = useSearchParams();
  const [preview, setPreview] = useState(null);

  const requested = params.get("category");
  const category = DEMO_CATEGORIES.some((c) => c.id === requested) ? requested : "all";
  const search = params.get("q") || "";
  const query = search.trim().toLowerCase();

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
      items: demos.filter((d) => d.category === c.id && (!query || matches(d, query))),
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
        title={`${liveDemos.length} Live Website Demos by Industry | Legendary One`}
        description={`Explore ${liveDemos.length} live website demos for hospitals, schools, hotels, real estate, restaurants, manufacturers and more. Pick your industry and get a website like it from Legendary One.`}
        pathname="/demo"
        keywords="website demos, industry website templates India, hospital website demo, school website demo, restaurant website demo, real estate website demo"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Demo", path: "/demo" },
        ]}
      />

      <DemoBar
        category={category}
        search={search}
        onSearch={(value) => setFilter("q", value)}
        onCategory={(id) => setFilter("category", id)}
      />

      {/* Hero, kept short so the demos are on the first screen */}
      <section className="relative overflow-hidden pt-8 pb-6 bg-gradient-to-b from-[#f0f7ff] to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-bold text-azure bg-azure/10 rounded-full uppercase tracking-widest mb-3">
            {liveDemos.length} Live Demos · {DEMO_CATEGORIES.length} Categories
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-navy leading-tight mb-2">
            See Your Website <span className="text-azure">Before We Build It</span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base">
            Pick your industry and open a working demo. We make it yours.
          </p>
        </div>

        <Showreel />
      </section>

      {/* Gallery */}
      <section id="demo-gallery" className="relative overflow-hidden bg-slate-50/70 pt-8 pb-20 scroll-mt-24 lg:scroll-mt-14">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="sr-only" aria-live="polite">{visible.length} demos shown</p>

          {groups.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="font-display font-bold text-xl text-navy mb-2">No demo matches “{search}”</h3>
              <p className="text-sm text-slate-500 mb-6">We can still build it for your industry.</p>
              <button
                type="button"
                onClick={() => setParams({}, { replace: true })}
                className="px-6 py-3 rounded-lg bg-navy text-white text-sm font-semibold"
              >
                Show all demos
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.id} className="mb-12">
                <header className="flex items-center gap-3 mb-4">
                  <span className="w-1 h-6 rounded-full bg-azure" />
                  <h2 className="font-display font-black text-lg sm:text-2xl text-navy">{group.label}</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-azure/10 text-azure text-xs font-black">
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
          <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-12 sm:p-14 text-center">
            <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />
            <div className="relative">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white mb-3">
                Don't see your industry?
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-7">
                Tell us about your business and we will design a website around it.
              </p>
              <Link
                to="/contact"
                className="inline-block px-8 py-3.5 rounded-lg bg-white text-navy text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                Start your project
              </Link>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-400 mt-6">
            LEO brands, names and content in these demos are fictional and for illustration only.
          </p>
        </div>
      </section>

      {preview && <DemoPreview demo={preview} onClose={close} onStep={step} />}
    </div>
  );
};

export default Demo;
