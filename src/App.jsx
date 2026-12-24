import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Leadership from "./pages/Leadership";
import Projects from "./pages/Projects";
import Demo from "./pages/Demo";
import Products from "./pages/Products";
import Technologies from "./pages/Technologies";
import Industries from "./pages/Industries";
import WhyLegendaryOne from "./pages/WhyPrimetel";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Internship from "./pages/Internship";
import SoftwareDevelopment from "./pages/services/SoftwareDevelopment";
import WebDevelopment from "./pages/services/WebDevelopment";
import Branding from "./pages/services/Branding";
import TechnicalSolutions from "./pages/services/TechnicalSolutions";
import CollegeProjects from "./pages/services/CollegeProjects";
import EcommerceSolutions from "./pages/services/EcommerceSolutions";
import MobileAppDevelopment from "./pages/services/MobileAppDevelopment";
import UIUXDesign from "./pages/services/UIUXDesign";
import CloudDevOps from "./pages/services/CloudDevOps";
import EditingServices from "./pages/services/EditingServices";
import "./App.css";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ChatBot from "./components/ChatBot";
import AnnouncementBar from "./components/AnnouncementBar";
import LeadCapturePopup from "./components/LeadCapturePopup";
import FloatingCTA from "./components/FloatingCTA";
import StickyMobileCTA from "./components/StickyMobileCTA";
import Preloader from "./components/effects/Preloader";
import ScrollProgress from "./components/effects/ScrollProgress";
import CursorFX from "./components/effects/CursorFX";
import TiltCards from "./components/effects/TiltCards";
import InstagramButton from "./components/InstagramButton";
import PageEnhancer from "./components/effects/PageEnhancer";
import PageTransition from "./components/effects/PageTransition";
import AOS from "aos";
import "aos/dist/aos.css";
import { prefersReducedMotion } from "./utils/motion";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Scroll-reveal (AOS) used to be initialised only by the Home page, so pages
// opened directly (e.g. /about) never revealed their data-aos elements. Init
// once for the whole app and re-scan the DOM after every route change.
function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
      easing: "ease-out-cubic",
      disable: () => prefersReducedMotion(),
    });
  }, []);
  useEffect(() => {
    const t = setTimeout(() => AOS.refreshHard(), 150);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}

// The Demo page is a full-screen showcase: no offer bar, header or floating
// buttons, so nothing covers the websites on display.
const useOnDemo = () => /^\/(demo|products)\/?$/i.test(useLocation().pathname);

function HideOnDemo({ children }) {
  return useOnDemo() ? null : children;
}

// Hidden rather than unmounted, so an open chat conversation isn't lost.
function ConcealOnDemo({ children }) {
  return <div hidden={useOnDemo()}>{children}</div>;
}

function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(
    () => !sessionStorage.getItem("announcement_dismissed"),
  );

  const dismissAnnouncement = () => {
    sessionStorage.setItem("announcement_dismissed", "1");
    setShowAnnouncement(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <ScrollReveal />
      <PageEnhancer />
      <PageTransition />
      <Preloader />
      <ScrollProgress />
      <CursorFX />
      <TiltCards />
      <HideOnDemo>
        {showAnnouncement && (
          <AnnouncementBar onDismiss={dismissAnnouncement} />
        )}
        <Navbar announcementVisible={showAnnouncement} />
      </HideOnDemo>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route
          path="/services/software-development"
          element={<SoftwareDevelopment />}
        />
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/branding" element={<Branding />} />
        <Route
          path="/services/technical-solutions"
          element={<TechnicalSolutions />}
        />
        <Route
          path="/services/college-projects"
          element={<CollegeProjects />}
        />
        <Route
          path="/services/ecommerce-solutions"
          element={<EcommerceSolutions />}
        />
        <Route
          path="/services/mobile-app-development"
          element={<MobileAppDevelopment />}
        />
        <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
        <Route path="/services/cloud-devops" element={<CloudDevOps />} />
        <Route
          path="/services/editing-services"
          element={<EditingServices />}
        />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/products" element={<Products />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/why" element={<WhyLegendaryOne />} />
        <Route path="/why-legendary" element={<WhyLegendaryOne />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
      <HideOnDemo>
        <LeadCapturePopup />
        <FloatingCTA />
        <StickyMobileCTA />
        <InstagramButton />
        <WhatsAppButton />
      </HideOnDemo>
      <ConcealOnDemo>
        <ChatBot />
      </ConcealOnDemo>
    </Router>
  );
}

export default App;
