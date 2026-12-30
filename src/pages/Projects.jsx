import React, { useEffect, useState } from "react";
import AOS from "aos";
import SEO from "../components/SEO";
import { githubProjects } from "../data/githubProjects";

const projectsData = [
  {
    year: "2026",
    title: "Spark Writers Retreat",
    desc: "Premier Himalayan writers retreat offering 7-day immersive experience with award-winning mentors and manuscript development.",
    categories: ["Websites"],
    link: "https://www.sparkwritersretreat.com/",
    image: "/projects/sparkwriters.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "Niklaus Solutions",
    desc: "Industry-oriented training platform offering 50+ workshops in ethical hacking, full-stack development, AI/ML, and cloud computing.",
    categories: ["Websites"],
    link: "https://www.theniklaus.com/",
    image: "/projects/theniklaus.png",
    tech: ["React", "Firebase", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "Velvet Luxury Salon",
    desc: "Premium salon platform with online booking for hair services, facials, body treatments, and wellness therapies.",
    categories: ["Websites"],
    link: "https://www.velvetluxurysalon.in/",
    image: "/projects/velvetluxurysalon.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "KALI TRADERS",
    desc: "Professional website for a trusted tile solutions provider specializing in tile pastes, grout, epoxy, and beeding solutions.",
    categories: ["Websites"],
    link: "https://kalitraders.in/",
    image: "/projects/kalitraders.png",
    tech: ["React", "CSS", "JavaScript"],
    status: "Live",
  },
  {
    year: "2025",
    title: "TrainArch",
    desc: "Revolutionary AI-powered fitness platform connecting users with certified trainers, featuring AI nutrition tracking and gamified rewards.",
    categories: ["Websites"],
    link: "https://trainarch.in/",
    image: "/projects/trainarch.png",
    tech: ["React", "AI", "Node.js", "MongoDB"],
    status: "Live",
  },
  {
    year: "2025",
    title: "PaviiSunn",
    desc: "Leading solar power solutions provider with 15+ years of experience offering end-to-end EPC services for rooftop solar projects.",
    categories: ["Websites"],
    link: "https://paviisunn.in/",
    image: "/projects/paviisunn.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "Shivaa Engineering Works",
    desc: "Manufacturer of high-quality solar structures for solar parks, on/off-grid systems, solar street lights, and solar pumping systems.",
    categories: ["Websites"],
    link: "https://shivaaengineering.com/",
    image: "/projects/shivaaeng.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "Primetel Solutions",
    desc: "Telecom software specialists redefining infrastructure through custom OSS/BSS platforms, AI/ML automation, and cloud-native solutions.",
    categories: ["Websites"],
    link: "https://www.primetels.com/",
    image: "/projects/primetels.png",
    tech: ["Python", "Go", "Kubernetes", "AWS"],
    status: "Live",
  },
  {
    year: "2023",
    title: "Royal Photography",
    desc: "Professional photography studio specializing in wedding, events, fashion, and commercial photography with cinematic film services.",
    categories: ["Websites"],
    link: "https://www.royalphotography.org/",
    image: "/projects/royal.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    title: "Sri Amman Smart Store",
    desc: "Trusted destination for fresh, organic, and local products delivered right to your doorstep.",
    categories: ["Websites"],
    link: "https://www.sriammansmartstore.in/",
    image: "/projects/sriamman.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2025",
    date: "2025-10-16",
    title: "Spark Learning Hub",
    desc: "Expert tuition center offering personalized coaching for CBSE, ICSE, JEE, NEET, and CET exams with 95% success rate.",
    categories: ["Websites"],
    link: "https://www.sparktuitions.in/",
    image: "/projects/sparktuition.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2024",
    title: "The Spark Books",
    desc: "Literary platform showcasing award-winning author with 25+ published works spanning fiction, poetry, and philosophy.",
    categories: ["Websites"],
    link: "https://www.thesparkbooks.com/",
    image: "/projects/sparkbooks.png",
    tech: ["React", "HTML", "CSS"],
    status: "Live",
  },
  {
    year: "2026",
    title: "Blue Bell Gifts",
    desc: "Premier gift shop offering a curated selection of unique and personalized gifts for all occasions.",
    categories: ["Websites"],
    link: "https://www.bluebellgifts.in/",
    image: "/projects/bluebellgifts.png",
    tech: ["React", "Tailwind CSS", "Firebase"],
    status: "Live",
  },
  {
    year: "2026",
    title: "Quick Mail Filter",
    desc: "Efficient email filtering solution to manage and organize your inbox effectively.",
    categories: ["Websites"],
    link: "https://www.quickmailfilter.com/",
    image: "/projects/quickmailfilter.png",
    tech: ["React", "Tailwind CSS", "Firebase"],
    status: "Live",
  },
  {
    year: "2026",
    date: "2026-04-02",
    title: "Eco Solar Enterprises",
    desc: "Leading provider of solar energy solutions, specializing in solar panels, inverters, and complete solar systems for residential and commercial use.",
    categories: ["Websites"],
    link: "https://www.ecosolarenterprises.in/",
    image: "/projects/ecosolarenterprises.png",
    tech: ["React", "Tailwind CSS", "Firebase"],
    status: "Live",
  },
];

// Newest first by exact Vercel creation date; entries without a date fall back to year.
const sortKey = (p) => p.date || `${p.year}-00-00`;
const allProjects = [...projectsData, ...githubProjects].sort((a, b) =>
  sortKey(b).localeCompare(sortKey(a)),
);
const CATEGORIES = ["All", "Websites", "Web Apps", "E-commerce"];
const PAGE_SIZE = 9;

const statusColors = {
  Demo: "bg-violet-50 text-violet-700 border-violet-200",
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Development": "bg-blue-50 text-azure border-blue-200",
  Completed: "bg-mint/10 text-teal-700 border-mint/30",
};

const Projects = ({ hideSEO = false }) => {
  const [cat, setCat] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered =
    cat === "All"
      ? allProjects
      : allProjects.filter((p) => p.categories.includes(cat));
  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;
  const countFor = (c) =>
    c === "All"
      ? allProjects.length
      : allProjects.filter((p) => p.categories.includes(c)).length;

  // Newly rendered cards carry data-aos; tell AOS to pick them up.
  useEffect(() => {
    const t = setTimeout(() => AOS.refreshHard(), 60);
    return () => clearTimeout(t);
  }, [cat, visible]);

  return (
    <>
      {!hideSEO && (
        <SEO
          title="Portfolio | Web, Mobile & Software Projects — Legendary One"
          description="Browse Legendary One's portfolio of 100+ successful projects: e-commerce stores, React web apps, Android apps, SaaS platforms, brand identities, and more delivered across India and globally. See our work live."
          pathname="/projects"
          keywords="web development portfolio India, mobile app portfolio, React projects portfolio, e-commerce development portfolio, IT agency projects India, Legendary One work"
        />
      )}

      <section
        id="projects"
        className="py-28 bg-slate-50/60 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 w-[700px] h-[400px] -translate-x-1/2 rounded-full bg-azure/4 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Badge */}
          <div className="flex justify-center mb-4" data-aos="fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-bold text-azure bg-azure/10 rounded-full uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-azure animate-pulse"></span>
              Our Portfolio
            </span>
          </div>

          <h2
            className="text-center font-display font-black text-4xl text-navy mb-5 leading-tight"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            Work We're{" "}
            <span className="bg-gradient-to-r from-azure to-llime bg-clip-text text-transparent">
              Proud Of
            </span>
          </h2>
          <p
            className="text-center text-slate-500 text-lg max-w-2xl mx-auto mb-8"
            data-aos="fade-up"
            data-aos-delay="140"
          >
            Explore our portfolio of innovative solutions across web, mobile,
            and software development.
          </p>

          {/* Category filter */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            data-aos="fade-up"
            data-aos-delay="180"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => {
                  setCat(c);
                  setVisible(PAGE_SIZE);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-all duration-200 ${
                  cat === c
                    ? "bg-gradient-to-r from-azure to-azure-dark text-white border-transparent shadow-azure-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-azure/40 hover:text-azure"
                }`}
              >
                {c}
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                    cat === c
                      ? "bg-white/25 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {countFor(c)}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {shown.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <div className="text-5xl mb-4">📂</div>
              <h3 className="font-bold text-lg text-navy mb-2">
                No Projects Found
              </h3>
              <p className="text-sm">
                We're working on something amazing for this category!
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((p, i) => (
                <article
                  key={p.title + p.year}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={(i % PAGE_SIZE) * 50}
                >
                  {/* Image (or clean gradient placeholder when a preview isn't available) */}
                  {p.image ? (
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent"></div>
                      {/* Badges */}
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                        <span className="px-2.5 py-1 bg-gradient-to-r from-azure to-llime text-white text-xs font-bold rounded-full shadow">
                          {p.year}
                        </span>
                        <span
                          className={`px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[p.status] || statusColors.Live}`}
                        >
                          {p.status}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-44 overflow-hidden bg-gradient-to-br from-navy via-azure-dark to-azure flex items-center justify-center">
                      <span className="font-display font-black text-2xl text-white/90 tracking-tight px-4 text-center">
                        {p.title}
                      </span>
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                        <span className="px-2.5 py-1 bg-gradient-to-r from-azure to-llime text-white text-xs font-bold rounded-full shadow">
                          {p.year}
                        </span>
                        <span
                          className={`px-2.5 py-1 text-xs font-bold rounded-full border ${statusColors[p.status] || statusColors.Live}`}
                        >
                          {p.status}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-5">
                    <h3 className="font-display font-bold text-base text-navy mb-2 group-hover:text-azure transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-3">
                      {p.desc}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-[11px] font-semibold bg-azure/8 text-azure rounded-md border border-azure/15"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-azure hover:text-azure-dark transition-colors group/link"
                      >
                        View Project
                        <svg
                          className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Load more */}
          {remaining > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-12">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-azure to-azure-dark text-white font-bold rounded-full shadow-azure-md hover:shadow-azure-lg hover:-translate-y-0.5 transition-all duration-200 text-sm"
              >
                Show {Math.min(PAGE_SIZE, remaining)} more projects
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setVisible(filtered.length)}
                className="px-6 py-3.5 text-sm font-bold text-slate-500 hover:text-azure transition-colors"
              >
                Show all {filtered.length}
              </button>
            </div>
          )}
          {remaining === 0 && filtered.length > PAGE_SIZE && (
            <div className="flex justify-center mt-12">
              <button
                type="button"
                onClick={() => setVisible(PAGE_SIZE)}
                className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-azure transition-colors"
              >
                Show fewer
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;
