import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, StaticRouter, useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { SideRail } from "@/components/SideRail";
const DsaPlayground = lazy(() =>
  import("@/components/DsaPlayground").then((m) => ({ default: m.DsaPlayground })),
);
const Assistant = lazy(() =>
  import("@/components/Assistant").then((m) => ({ default: m.Assistant })),
);
import { ToastProvider } from "@/components/Toast";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Showreel } from "@/components/Showreel";
import { Activity } from "@/components/Activity";
import { Skills } from "@/components/Skills";
import { Credentials } from "@/components/Credentials";
import { Journey } from "@/components/Journey";
import { Contact, Footer } from "@/components/Contact";
import { CaseStudyDovira } from "@/components/CaseStudyDovira";
import { CaseStudyRung } from "@/components/CaseStudyRung";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { ProofStrip } from "@/components/ProofStrip";
import { Faq } from "@/components/Faq";
import { CASE_STUDIES } from "@/data/caseStudies";
import { Intro } from "@/components/Intro";
import { PrefsProvider } from "@/lib/prefs";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        const t = window.setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
        return () => window.clearTimeout(t);
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* One canonical section order for every visitor mode, matching the
   side-rail / navbar numbering and the section tags:
   01 About, 02 Projects, 03 Activity, 04 Skills, 05 Credentials,
   06 Journey, 07 Contact. Visitor mode changes assistant prompts and
   emphasis copy only — never the order (reordering made the numbers
   run 4-before-3 while scrolling). Proof strip and showreel are
   unnumbered inserts. */
function Home({ server }: { server?: boolean }) {
  return (
    <main id="top">
      <Hero />
      <Marquee />
      <ProofStrip />
      <About />
      <Projects />
      <Showreel />
      <Activity />
      <Skills />
      <Credentials />
      <Journey />
      {!server && (
        <Suspense fallback={null}>
          <DsaPlayground />
        </Suspense>
      )}
      <Faq />
      <Contact />
    </main>
  );
}

export default function App({ url }: { url?: string }) {
  const inner = (
      <PrefsProvider>
      <ToastProvider>
        <Intro />
        <div className="ambient" aria-hidden="true" />
        <div className="gridlines" aria-hidden="true" />
        <ScrollManager />
        <Navbar />
        <SideRail />
        <div className="shell">
        <Routes>
          <Route path="/" element={<Home server={Boolean(url)} />} />
          <Route path="/case-study-dovira" element={<CaseStudyDovira />} />
          <Route path="/case-study-rung" element={<CaseStudyRung />} />
          <Route path="/case-study-devatlas" element={<CaseStudyPage study={CASE_STUDIES.devatlas} />} />
          <Route path="/case-study-swift-logistics" element={<CaseStudyPage study={CASE_STUDIES["swift-logistics"]} />} />
          <Route path="/case-study-mockmate" element={<CaseStudyPage study={CASE_STUDIES.mockmate} />} />
          <Route path="*" element={<Home server={Boolean(url)} />} />
        </Routes>
        <Footer />
        </div>
        {!url && (
          <Suspense fallback={null}>
            <Assistant />
          </Suspense>
        )}
      </ToastProvider>
      </PrefsProvider>
  );
  return url ? <StaticRouter location={url}>{inner}</StaticRouter> : <BrowserRouter>{inner}</BrowserRouter>;
}
