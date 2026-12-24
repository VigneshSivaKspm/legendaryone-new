import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";

const Navbar = ({ announcementVisible = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);
  const dropdownRef = useRef(null);
  const leaveTimeoutRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setActiveDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggle = (m) => setActiveDropdown(activeDropdown === m ? null : m);
  const enter = (m) => {
    if (!isMobile) {
      clearTimeout(leaveTimeoutRef.current);
      setActiveDropdown(m);
    }
  };
  const leave = (m) => {
    if (!isMobile) {
      leaveTimeoutRef.current = setTimeout(() => {
        setActiveDropdown((c) => (c === m ? null : c));
      }, 150);
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${announcementVisible ? "top-10" : "top-0"} ${
        scrolled
          ? "bg-white/[0.97] shadow-[0_1px_0_rgba(0,0,0,0.06),0_4px_20px_rgba(0,0,0,0.04)]"
          : "bg-white/90"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[66px]">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <img
            src="/logo.png"
            alt="Legendary One"
            className="h-8 w-8 rounded-lg object-contain"
          />
          <span className="font-black text-[13px] tracking-tight">
            <span className="bg-gradient-to-r from-azure to-llime bg-clip-text text-transparent">
              LEGENDARY
            </span>
            <span className="text-navy"> ONE</span>
          </span>
        </Link>

        {/* Portfolio link for small screens, where the desktop nav is hidden */}
        <div className="lg:hidden">
          <NavItem to="/projects">Portfolio</NavItem>
        </div>

        {/* Demo link for tablet widths (phones use the menu) */}
        <SectionPill to="/demo" label="Website" tone="azure" className="hidden sm:flex lg:hidden" />

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0.5 whitespace-nowrap" ref={dropdownRef}>
          <NavItem to="/">Home</NavItem>
          <NavItem to="/about">About</NavItem>
          <SectionPill to="/demo" label="Website" tone="azure" className="flex mx-1" />
          <SectionPill to="/products" label="Products" tone="navy" className="hidden xl:flex mr-1" />
          <NavItem to="/projects">
            <span className="flex items-center gap-1.5">
              Portfolio
              <span className="w-1.5 h-1.5 rounded-full bg-llime" aria-hidden="true"></span>
            </span>
          </NavItem>

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => enter("services")}
            onMouseLeave={() => leave("services")}
          >
            {/* The label is a real link to the services overview (hover opens
                the menu); the chevron toggles it for keyboard/touch users. */}
            <div
              className={`flex items-center rounded-lg transition-colors ${
                location.pathname.startsWith("/services")
                  ? "text-azure bg-blue-50/70"
                  : "text-slate-600 hover:text-azure hover:bg-blue-50/70"
              }`}
            >
              <Link
                to="/services"
                className="pl-3 pr-1 py-2 text-[13px] font-semibold"
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => toggle("services")}
                aria-label="Toggle services menu"
                aria-expanded={activeDropdown === "services"}
                className="pr-2.5 pl-0.5 py-2"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "services" ? "rotate-180" : ""}`}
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
            </div>
            {activeDropdown === "services" && (
              // pt-2 (not a margin) keeps the pointer inside the hover area
              // while it travels from the label down to the menu.
              <div className="absolute top-full left-0 pt-2 z-50">
                <div className="w-60 bg-white rounded-2xl shadow-lift border border-gray-100/80 py-2">
                  {[
                    ["All Services", "/services"],
                    ["Software Development", "/services/software-development"],
                    ["Web Development", "/services/web-development"],
                    ["Branding", "/services/branding"],
                    ["Technical Solutions", "/services/technical-solutions"],
                    ["College Projects", "/services/college-projects"],
                    ["E-commerce Solutions", "/services/ecommerce-solutions"],
                    [
                      "Mobile App Development",
                      "/services/mobile-app-development",
                    ],
                    ["UI/UX Design", "/services/ui-ux-design"],
                    ["Video & Photo Editing", "/services/editing-services"],
                    ["Cloud & DevOps", "/services/cloud-devops"],
                  ].map(([label, to], i) => (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-2.5 px-4 py-2.5 text-[13px] hover:text-azure hover:bg-blue-50/70 transition-colors ${
                        i === 0
                          ? "font-bold text-azure border-b border-gray-100 mb-1"
                          : "text-slate-600"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-azure/30 flex-shrink-0"></span>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* More dropdown */}
          <div
            className="relative"
            onMouseEnter={() => enter("more")}
            onMouseLeave={() => leave("more")}
          >
            <button
              // hover already opens the menu, so a click must keep it open
              onClick={() => setActiveDropdown("more")}
              className="flex items-center gap-1 px-3 py-2 text-[13px] font-semibold text-slate-600 hover:text-azure transition-colors rounded-lg hover:bg-blue-50/70"
            >
              More
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "more" ? "rotate-180" : ""}`}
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
            {activeDropdown === "more" && (
              <div className="absolute top-full left-0 pt-2 z-50">
                <div className="w-44 bg-white rounded-2xl shadow-lift border border-gray-100/80 py-2">
                  {[
                    ["technologies", "Tech Stack"],
                    ["leadership", "Reviews"],
                    ["products", "Products"],
                    ["industries", "Industries"],
                  ].map(([path, label]) => (
                    <Link
                      key={path}
                      to={`/${path}`}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-slate-600 hover:text-azure hover:bg-blue-50/70 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-azure/30 flex-shrink-0"></span>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavItem to="/why">Why Us</NavItem>
          <NavItem to="/internship">Internship</NavItem>

          <Link
            to="/contact"
            className="hidden xl:block ml-2 px-4 py-2 text-azure text-[13px] font-bold rounded-full border border-azure/30 hover:bg-azure/10 transition-all duration-200"
          >
            Contact
          </Link>

          <Link
            to="/contact"
            className="ml-1 px-5 py-2 bg-gradient-to-r from-llime to-chart text-navy text-[13px] font-black rounded-full shadow-md hover:shadow-lg hover:shadow-llime/30 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Free Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-[5px]">
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            ></span>
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "opacity-0 scale-x-0" : ""}`}
            ></span>
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            ></span>
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            <div className="grid grid-cols-2 gap-2 mb-2">
              <SectionPill to="/demo" label="Website" tone="azure" className="flex justify-center py-3" />
              <SectionPill to="/products" label="Products" tone="navy" className="flex justify-center py-3" />
            </div>
            {[
              ["/", "Home"],
              ["/about", "About"],
              ["/services", "Services"],
              ["/technologies", "Tech Stack"],
              ["/leadership", "Reviews"],
              ["/industries", "Industries"],
              ["/why", "Why Us"],
              ["/internship", "Internship"],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="px-3 py-2.5 text-sm font-semibold text-slate-700 hover:text-azure hover:bg-blue-50 rounded-xl transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-3 py-3 bg-azure text-white text-sm font-bold rounded-xl text-center shadow-azure-sm hover:bg-azure-dark transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/contact"
              className="py-3 bg-gradient-to-r from-llime to-chart text-navy text-sm font-black rounded-xl text-center shadow-md hover:shadow-lg transition-colors flex items-center justify-center gap-2"
            >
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
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

// Highlighted section pills ("Website", "Products") with a live dot. They are
// solid and glowing so visitors notice them in the header.
const PILL_TONES = {
  azure: "bg-azure text-white shadow-[0_4px_14px_rgba(42,127,255,0.45)] hover:bg-azure-dark",
  navy: "bg-navy text-white shadow-[0_4px_14px_rgba(15,23,42,0.35)] hover:bg-navy-800",
};

const SectionPill = ({ to, label, tone, className = "" }) => (
  <RouterNavLink
    to={to}
    className={({ isActive }) =>
      `items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-black uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 ${
        PILL_TONES[tone]
      } ${isActive ? "ring-2 ring-offset-2 ring-azure/60" : ""} ${className}`
    }
  >
    <span className="relative flex w-2 h-2">
      <span className="absolute inset-0 rounded-full bg-llime animate-ping opacity-75" />
      <span className="relative w-2 h-2 rounded-full bg-llime" />
    </span>
    {label}
  </RouterNavLink>
);

const NavItem = ({ to, children }) => (
  <RouterNavLink
    to={to}
    className={({ isActive }) =>
      `relative px-2 xl:px-3 py-2 text-[13px] font-semibold rounded-lg transition-colors ${
        isActive
          ? "text-azure bg-blue-50/70"
          : "text-slate-600 hover:text-azure hover:bg-blue-50/70"
      }`
    }
  >
    {children}
  </RouterNavLink>
);

export default Navbar;
