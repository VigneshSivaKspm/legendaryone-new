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

const DemoPreview = ({ demo, onClose, onStep }) => {
  const [device, setDevice] = useState(() =>
    window.innerWidth < 768 ? "mobile" : "desktop",
  );
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [fullscreen, setFullscreen] = useState(() => Boolean(document.fullscreenElement));
  const [loaded, setLoaded] = useState(false);
  const stageRef = useRef(null);
  const closeRef = useRef(null);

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

  return createPortal(
    <div
      className="fixed inset-0 z-[2100] bg-navy/95 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${demo.name} preview`}
    >
      {/* Toolbar */}
      <div className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 h-14 border-b border-white/10 flex-shrink-0">
        <button ref={closeRef} type="button" onClick={onClose} className={iconBtn} aria-label="Close preview">
          <Icon d="M6 18L18 6M6 6l12 12" className="w-5 h-5" />
        </button>

        <div className="min-w-0 mr-auto">
          <p className="text-white font-display font-bold text-sm truncate">{demo.name}</p>
          <p className="text-[11px] text-slate-400 truncate">{demo.industry}</p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-full bg-white/10">
          {DEVICES.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setDevice(key)}
              aria-pressed={device === key}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold capitalize transition-colors ${
                device === key ? "bg-white text-navy" : "text-slate-300 hover:text-white"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => onStep(-1)} className={`${iconBtn} hidden sm:flex`} aria-label="Previous demo">
          <Icon d="M15 19l-7-7 7-7" />
        </button>
        <button type="button" onClick={() => onStep(1)} className={iconBtn} aria-label="Next demo">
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
              d={
                fullscreen
                  ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"
                  : "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
              }
            />
          </button>
        )}

        <a href={demo.url} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label="Open in new tab" title="Open in new tab">
          <Icon d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </a>

        <a
          href={whatsappFor(demo)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex px-4 py-2 rounded-lg bg-white text-navy text-xs font-bold whitespace-nowrap hover:bg-slate-100"
        >
          {demo.kind === "software" ? "Get this software" : "Get this website"}
        </a>
      </div>

      {/* Stage */}
      <div className="flex-1 min-h-0">
        <div ref={stageRef} className="w-full h-full flex items-center justify-center overflow-hidden">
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
                  <p className="text-[11px] text-slate-200 text-center">
                    This demo opens in its own tab
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default DemoPreview;
