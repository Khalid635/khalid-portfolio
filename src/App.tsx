import { lazy, Suspense, useEffect, useState } from "react";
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
import { NotFound } from "@/components/NotFound";
import { PrefsProvider } from "@/lib/prefs";

/* Renders children only after mount so first client render matches
   prerendered HTML (lazy chunks must not hydrate against absent SSR). */
function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
}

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
function Home() {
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
      <ClientOnly>
        <Suspense fallback={null}>
          <DsaPlayground />
        </Suspense>
      </ClientOnly>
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
          <Route path="/" element={<Home />} />
          <Route path="/case-study-dovira" element={<CaseStudyDovira />} />
          <Route path="/case-study-rung" element={<CaseStudyRung />} />
          <Route path="/case-study-devatlas" element={<CaseStudyPage study={CASE_STUDIES.devatlas} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        </div>
        <ClientOnly>
          <Suspense fallback={null}>
            <Assistant />
          </Suspense>
        </ClientOnly>
      </ToastProvider>
      </PrefsProvider>
  );
  return url ? <StaticRouter location={url}>{inner}</StaticRouter> : <BrowserRouter>{inner}</BrowserRouter>;
}
