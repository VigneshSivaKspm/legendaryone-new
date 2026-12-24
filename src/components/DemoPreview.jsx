import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export const whatsappFor = (demo) =>
  `https://wa.me/917904596165?text=${encodeURIComponent(
    `Hi Legendary One, I'm interested in ${demo.kind === "software" ? "management software" : "a website"} like your ${demo.industry} demo (${demo.soon ? demo.name : demo.url}).`,
  )}`;

const DEVICES = ["desktop", "mobile"];

const Icon = ({ d, className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);

const iconBtn =
  "w-9 h-9 flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0";

const Section = ({ title, children }) => (
  <section className="mb-7">
    <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-3">{title}</h3>
    {children}
  </section>
);

/**
 * Full-screen details view: what the item includes, how it is used and what it
 * does for the business, next to the live preview. On phones the two sit in
 * "Overview" and "Live preview" tabs.
 */
const DemoPreview = ({ demo, onClose, onStep }) => {
  const isSoftware = demo.kind === "software";
  const [device, setDevice] = useState(() => (window.innerWidth < 768 ? "mobile" : "desktop"));
  const [tab, setTab] = useState("overview");
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [fullscreen, setFullscreen] = useState(() => Boolean(document.fullscreenElement));
  const [loaded, setLoaded] = useState(false);
  const stageRef = useRef(null);
  const closeRef = useRef(null);
  const infoRef = useRef(null);

  // Desktop fills the whole stage (never narrower than a 1280px layout).
  // Mobile fills the screen on real phones and is framed everywhere else.
  const framed = device === "mobile" && stage.w >= 640;
  let width = stage.w;
  let height = stage.h;
  let scale = 1;
  if (device === "desktop") {
    width = Math.max(stage.w, 1280);
    scale = stage.w / width;
    height = scale ? stage.h / scale : 0;
  } else if (framed) {
    width = 390;
    height = 800;
    scale = Math.min(1, (stage.w - 32) / width, (stage.h - 32) / height);
  }
  const visible = stage.w > 0 && stage.h > 0;

  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      if (document.fullscreenElement) document.exitFullscreen();
    };
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };

  useEffect(() => setLoaded(false), [demo.slug, device]);
  useEffect(() => {
    infoRef.current?.scrollTo({ top: 0 });
  }, [demo.slug]);

  // Lock page scroll and restore focus to the card when closing.
  useEffect(() => {
    const opener = document.activeElement;
    const { documentElement: html, body } = document;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      [html.style.overflow, body.style.overflow] = prev;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const fit = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const getLabel = isSoftware ? "Get this software" : "Get this website";

  return createPortal(
    <div
      className="fixed inset-0 z-[2100] bg-navy flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${demo.name} details`}
    >
      {/* Toolbar */}
      <div className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 h-14 border-b border-white/10 flex-shrink-0">
        <button ref={closeRef} type="button" onClick={onClose} className={iconBtn} aria-label="Close">
          <Icon d="M6 18L18 6M6 6l12 12" className="w-5 h-5" />
        </button>

        <div className="min-w-0 mr-auto">
          <p className="text-white font-display font-bold text-sm truncate">{demo.name}</p>
          <p className="text-[11px] text-slate-400 truncate">{demo.industry}</p>
        </div>

        <button type="button" onClick={() => onStep(-1)} className={iconBtn} aria-label="Previous">
          <Icon d="M15 19l-7-7 7-7" />
        </button>
        <button type="button" onClick={() => onStep(1)} className={iconBtn} aria-label="Next">
          <Icon d="M9 5l7 7-7 7" />
        </button>

        {document.fullscreenEnabled && (
          <button
            type="button"
            onClick={toggleFullscreen}
            className={`${iconBtn} hidden sm:flex`}
            aria-label={fullscreen ? "Exit full screen" : "Full screen"}
            title={fullscreen ? "Exit full screen" : "Full screen"}
          >
            <Icon
              d={fullscreen ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"}
            />
          </button>
        )}

        <a href={demo.url} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label="Open in new tab" title="Open in new tab">
          <Icon d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </a>
      </div>

      {/* Phone tabs */}
      <div className="lg:hidden flex gap-1 p-1.5 bg-navy-800 flex-shrink-0">
        {[
          ["overview", "Overview"],
          ["preview", "Live preview"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${
              tab === id ? "bg-azure text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 flex">
        {/* Details panel */}
        <aside
          className={`${tab === "overview" ? "flex" : "hidden"} lg:flex flex-col w-full lg:w-[400px] xl:w-[440px] flex-shrink-0 bg-white min-h-0`}
        >
          <div ref={infoRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-6">
            <span className="inline-block px-2.5 py-1 rounded-md bg-azure/10 text-[10px] font-black uppercase tracking-widest text-azure mb-3">
              {demo.industry} · {isSoftware ? "Software" : "Website"}
            </span>
            <h2 className="font-display font-black text-2xl text-navy leading-tight mb-2">{demo.name}</h2>
            <p className="text-slate-500 text-[15px] leading-relaxed mb-7">{demo.blurb}</p>

            {demo.features && (
              <>
                <Section title={isSoftware ? "Key features" : "What's on the site"}>
                  <ul className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2.5">
                    {demo.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[13px] text-slate-700 leading-snug">
                        <svg className="w-4 h-4 mt-px flex-shrink-0 text-azure" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title={isSoftware ? "How teams use it" : "How visitors use it"}>
                  <ol className="space-y-3">
                    {demo.use.map((u, i) => (
                      <li key={u} className="flex items-start gap-3 text-[13px] text-slate-700 leading-snug">
                        <span className="w-6 h-6 rounded-full bg-navy text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{u}</span>
                      </li>
                    ))}
                  </ol>
                </Section>

                <Section title="Benefits for your business">
                  <ul className="space-y-2">
                    {demo.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-[13px] font-semibold text-navy leading-snug">
                        <span className="w-7 h-7 rounded-md bg-azure text-white flex items-center justify-center flex-shrink-0">
                          <Icon d="M5 10l7-7m0 0l7 7m-7-7v18" className="w-3.5 h-3.5" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </Section>
              </>
            )}
          </div>

          <div className="flex-shrink-0 p-3 sm:p-4 border-t border-slate-200 bg-white grid grid-cols-2 gap-2">
            <a
              href={`https://wa.me/917904596165?text=${encodeURIComponent(
                `Hi Legendary One, I'm interested in ${isSoftware ? "management software" : "a website"} like your ${demo.industry} demo (${demo.url}).`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center px-3 py-3 rounded-lg bg-navy text-white text-sm font-bold hover:bg-azure transition-colors"
            >
              {getLabel}
            </a>
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center px-3 py-3 rounded-lg border border-slate-300 text-navy text-sm font-bold hover:border-navy transition-colors"
            >
              Open live demo ↗
            </a>
          </div>
        </aside>

        {/* Live preview */}
        <div className={`${tab === "preview" ? "flex" : "hidden"} lg:flex flex-1 min-w-0 flex-col`}>
          <div className="flex items-center justify-center gap-1 h-11 flex-shrink-0 border-b border-white/10">
            <div className="flex items-center gap-1 p-1 rounded-full bg-white/10">
              {DEVICES.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDevice(key)}
                  aria-pressed={device === key}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold capitalize transition-colors ${
                    device === key ? "bg-white text-navy" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <div ref={stageRef} className="w-full h-full flex items-center justify-center overflow-hidden">
              {visible && (
                <div
                  className={`relative bg-white overflow-hidden flex-shrink-0 ${
                    framed ? "rounded-[28px] ring-4 ring-white/15 shadow-lift" : ""
                  }`}
                  style={{ width: width * scale, height: height * scale }}
                >
                  {demo.embed ? (
                    <>
                      {!loaded && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full border-[3px] border-azure/20 border-t-azure animate-spin" />
                        </div>
                      )}
                      <iframe
                        key={`${demo.slug}-${device}`}
                        src={demo.url}
                        title={`${demo.name} live demo`}
                        onLoad={() => setLoaded(true)}
                        className="border-0 origin-top-left relative"
                        style={{ width, height, transform: `scale(${scale})` }}
                      />
                    </>
                  ) : (
                    <>
                      <img
                        src={device === "mobile" ? demo.mobileImage : demo.image}
                        alt={`${demo.name} ${device} screenshot`}
                        className={`w-full h-full ${
                          device === "mobile" ? "object-cover object-top" : "object-contain bg-navy"
                        }`}
                      />
                      <div className="absolute inset-x-0 bottom-0 pt-16 pb-4 px-3 flex flex-col items-center gap-2 bg-gradient-to-t from-navy/90 to-transparent">
                        <a
                          href={demo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-lg bg-azure text-white text-xs sm:text-sm font-semibold whitespace-nowrap hover:bg-azure-dark"
                        >
                          Open live demo ↗
                        </a>
                        <p className="text-[11px] text-slate-200 text-center">This demo opens in its own tab</p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default DemoPreview;
