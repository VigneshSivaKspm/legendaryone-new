import React, { useEffect, useRef, useState } from "react";
import DemoCard from "./DemoCard";
import { prefersReducedMotion } from "../utils/motion";

const SLIDE_EVERY = 3500;
const PAUSE_AFTER_TOUCH = 8000;

const arrow =
  "w-9 h-9 flex items-center justify-center rounded-full bg-white border border-slate-200 text-navy shadow-sm active:scale-90 transition-transform";

/**
 * One category of demos: a right-to-left sliding carousel on phones and a
 * plain grid from the `sm` breakpoint up.
 */
const DemoRow = ({ items, onPreview, paused }) => {
  const trackRef = useRef(null);
  const indexRef = useRef(0);
  const touchedRef = useRef(0);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const track = trackRef.current;
    const card = track?.children[(i + items.length) % items.length];
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    const centre = track.scrollLeft + track.clientWidth / 2;
    const distance = (el) => Math.abs(el.offsetLeft + el.offsetWidth / 2 - centre);
    const cards = [...track.children];
    let nearest = cards.reduce((best, el, i) => (distance(el) < distance(cards[best]) ? i : best), 0);
    if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) nearest = cards.length - 1;
    indexRef.current = nearest;
    setIndex(nearest);
  };

  const touched = () => {
    touchedRef.current = Date.now();
  };

  // Auto-slide, only on phones and only while the row is on screen.
  useEffect(() => {
    const track = trackRef.current;
    if (paused || items.length < 2 || prefersReducedMotion()) return undefined;

    let onScreen = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
      },
      { threshold: 0.6 },
    );
    observer.observe(track);

    const timer = setInterval(() => {
      const isPhone = window.matchMedia("(max-width: 639px)").matches;
      if (!isPhone || !onScreen || document.hidden) return;
      if (Date.now() - touchedRef.current < PAUSE_AFTER_TOUCH) return;
      goTo(indexRef.current + 1);
    }, SLIDE_EVERY);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [items.length, paused]);

  return (
    <div onTouchStart={touched} onPointerDown={touched}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-[12vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 sm:gap-3.5 sm:mx-0 sm:px-0 sm:pt-1 sm:overflow-visible"
      >
        {items.map((demo) => (
          <div key={demo.slug} className="flex w-[76vw] max-w-[300px] flex-shrink-0 snap-center sm:w-auto sm:max-w-none">
            <DemoCard demo={demo} onPreview={onPreview} />
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="sm:hidden flex items-center justify-between mt-3">
          <button type="button" className={arrow} onClick={() => goTo(index - 1)} aria-label="Previous website">
            ‹
          </button>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {items.map((demo, i) => (
              <span
                key={demo.slug}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-navy" : "w-1.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
          <button type="button" className={arrow} onClick={() => goTo(index + 1)} aria-label="Next website">
            ›
          </button>
        </div>
      )}
    </div>
  );
};

export default DemoRow;
