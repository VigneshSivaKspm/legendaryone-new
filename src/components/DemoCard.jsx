import React from "react";

const MAX_CHIPS = 3;

const DemoCard = ({ demo, onPreview }) => {
  const extra = demo.features ? demo.features.length - MAX_CHIPS : 0;
  const isSoftware = demo.kind === "software";

  return (
    <article className="group w-full flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-card-hover sm:hover:-translate-y-1 transition-all duration-300">
      {/* Screenshot: phone view on phones, desktop + phone on larger screens */}
      <button
        type="button"
        onClick={() => onPreview(demo)}
        disabled={demo.soon}
        aria-label={demo.soon ? `${demo.name} coming soon` : `View details of ${demo.name}`}
        className="relative block w-full aspect-[4/5] sm:aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-200 disabled:cursor-default"
      >
        {demo.soon ? (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy">
            <span className="font-display font-bold text-xl text-white">Coming Soon</span>
            <span className="text-xs text-slate-400">{demo.industry} demo</span>
          </span>
        ) : (
          <>
            <span className="sm:hidden absolute inset-0 bg-gradient-to-b from-slate-100 to-slate-200">
              <img
                src={demo.mobileImage}
                alt={`${demo.name} on mobile`}
                width="585"
                height="1266"
                loading="lazy"
                decoding="async"
                className="absolute left-1/2 -translate-x-1/2 top-4 w-[68%] rounded-[24px] border-[5px] border-navy shadow-lift"
              />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-navy/90 text-white text-[11px] font-semibold whitespace-nowrap shadow-lift">
                Tap for details
              </span>
            </span>

            <span className="hidden sm:block absolute inset-0">
              <img
                src={demo.image}
                alt={`${demo.name} on desktop`}
                width="1008"
                height="630"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <img
                src={demo.mobileImage}
                alt=""
                width="585"
                height="1266"
                loading="lazy"
                decoding="async"
                className="absolute right-3 -bottom-6 w-[19%] rounded-xl border-[3px] border-navy shadow-lift group-hover:-translate-y-4 transition-transform duration-500"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-navy/35 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                <span className="px-5 py-2.5 rounded-lg bg-white text-navy text-xs font-bold shadow-lift">
                  View details
                </span>
              </span>
            </span>
          </>
        )}
      </button>

      {/* Details */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-azure mb-1.5">
          {demo.industry} · {isSoftware ? "Software" : "Website"}
        </p>
        <h3 className="font-display font-bold text-base text-navy mb-1.5 group-hover:text-azure transition-colors">
          {demo.name}
        </h3>
        <p className="text-[13px] text-slate-500 leading-relaxed mb-3">{demo.blurb}</p>

        {demo.features && !demo.soon && (
          <ul className="flex flex-wrap gap-1.5 mb-4" aria-label="Key features">
            {demo.features.slice(0, MAX_CHIPS).map((f) => (
              <li key={f} className="px-2 py-1 rounded-md bg-slate-100 text-[11px] font-medium text-slate-600 leading-tight">
                {f}
              </li>
            ))}
            {extra > 0 && (
              <li className="px-2 py-1 rounded-md bg-azure/10 text-[11px] font-bold text-azure leading-tight">
                +{extra} more
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center gap-2">
          {demo.soon ? (
            <span className="flex-1 text-center px-3 py-3 sm:py-2.5 rounded-lg bg-slate-100 text-xs font-semibold text-slate-500">
              Coming soon
            </span>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onPreview(demo)}
                className="flex-1 text-center px-3 py-3 sm:py-2.5 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-azure transition-colors"
              >
                View details
              </button>
              <a
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-3 py-3 sm:py-2.5 rounded-lg border border-slate-300 text-navy text-xs font-semibold hover:border-navy hover:bg-slate-50 transition-colors"
              >
                Live demo ↗
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default DemoCard;
