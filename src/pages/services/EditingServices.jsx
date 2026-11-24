import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";

const offerings = [
  {
    title: "Video Editing",
    desc: "Clean cuts, pacing, colour grading and sound polish for YouTube, ads and brand films.",
  },
  {
    title: "Reels & Shorts",
    desc: "Scroll-stopping vertical videos with captions, transitions and trending-style edits.",
  },
  {
    title: "Motion Graphics",
    desc: "Animated titles, logo stings, lower thirds and explainer visuals that add polish.",
  },
  {
    title: "Photo Retouching",
    desc: "Skin, colour and light correction for portraits, events and lifestyle photography.",
  },
  {
    title: "Product Photo Editing",
    desc: "Background removal, shadows and consistent catalogue-ready images for online stores.",
  },
  {
    title: "Thumbnails & Social Creatives",
    desc: "Eye-catching thumbnails, posts and banners designed to lift click-through rates.",
  },
];

const steps = [
  {
    num: "01",
    title: "Share Your Footage",
    desc: "Send raw clips or photos with a short brief, references and the platforms you need.",
  },
  {
    num: "02",
    title: "First Edit",
    desc: "We deliver a first cut or retouched set so you can see the direction early.",
  },
  {
    num: "03",
    title: "Revisions",
    desc: "Tell us what to tweak — we refine until it matches your vision.",
  },
  {
    num: "04",
    title: "Final Delivery",
    desc: "Export-ready files in the right formats and sizes for every platform.",
  },
];

const Arrow = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 7l5 5m0 0l-5 5m5-5H6"
    />
  </svg>
);

const EditingServices = () => (
  <>
    <SEO
      title="Video & Photo Editing Services | Reels, Motion Graphics, Retouching — Legendary One"
      description="Professional video editing, reels & shorts, motion graphics, photo retouching and product photo editing by Legendary One. Get polished, platform-ready content for your brand."
      pathname="/services/editing-services"
      keywords="video editing services India, reels editing, YouTube video editing, motion graphics, photo retouching, product photo editing, social media creatives, thumbnail design"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        {
          name: "Video & Photo Editing",
          path: "/services/editing-services",
        },
      ]}
    />

    <section className="relative pt-28 pb-20 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-40 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">
          <Link to="/services" className="hover:text-azure transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-navy font-semibold">Video & Photo Editing</span>
        </div>

        <div className="mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-bold text-azure bg-azure/10 rounded-full uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-azure animate-pulse"></span>
            Content Studio
          </span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-navy leading-tight mb-6">
            Editing That Makes Content{" "}
            <span className="bg-gradient-to-r from-azure to-llime bg-clip-text text-transparent">
              Stand Out
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mb-8 leading-relaxed">
            Video editing, reels, motion graphics and photo retouching — crafted
            to look sharp on every screen and keep your audience watching.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-azure to-llime text-white font-bold rounded-full shadow-azure-md hover:shadow-azure-lg hover:-translate-y-0.5 transition-all duration-200 text-sm"
          >
            Start Your Edit
            <Arrow />
          </Link>
        </div>

        <div className="mb-20">
          <h2 className="font-display font-black text-3xl text-navy mb-10">
            Editing Services We Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((o) => (
              <div
                key={o.title}
                className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-azure to-llime opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>
                <h3 className="font-display font-bold text-[15px] text-navy mb-2 group-hover:text-azure transition-colors">
                  {o.title}
                </h3>
                <p className="text-sm text-slate-500">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20 bg-gradient-to-br from-navy to-navy-800 rounded-3xl p-12 text-white relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(closest-side, rgba(42,127,255,0.25), rgba(42,127,255,0))",
            }}
          ></div>
          <div className="relative">
            <h2 className="font-display font-black text-3xl mb-10">
              How We Work
            </h2>
            <div className="space-y-6">
              {steps.map((item) => (
                <div key={item.num} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-azure to-llime flex items-center justify-center font-bold text-lg">
                    {item.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-slate-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="font-display font-black text-3xl text-navy mb-4">
            Ready to Level Up Your Content?
          </h2>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">
            Send us your footage and a quick brief — we'll turn it into
            polished, scroll-stopping content.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-azure to-llime text-white font-bold rounded-full shadow-azure-md hover:shadow-azure-lg hover:-translate-y-0.5 transition-all duration-200 text-sm"
          >
            Get in Touch
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default EditingServices;
