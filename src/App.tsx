import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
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
import { CASE_STUDIES } from "@/data/caseStudies";
import { Intro } from "@/components/Intro";
import { PrefsProvider, usePrefs, type VisitorMode } from "@/lib/prefs";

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

const MODE_ORDER: Record<VisitorMode, string[]> = {
  recruiter: ["proof", "projects", "credentials", "skills", "about", "showreel", "activity", "journey"],
  client: ["projects", "showreel", "proof", "about", "skills", "credentials", "activity", "journey"],
  student: ["about", "journey", "skills", "credentials", "projects", "activity", "showreel", "proof"],
};

function Home() {
  const { mode } = usePrefs();
  const sections: Record<string, React.ReactNode> = {
    proof: <ProofStrip key="proof" />,
    about: <About key="about" />,
    projects: <Projects key="projects" />,
    showreel: <Showreel key="showreel" />,
    activity: <Activity key="activity" />,
    skills: <Skills key="skills" />,
    credentials: <Credentials key="credentials" />,
    journey: <Journey key="journey" />,
  };
  return (
    <main id="top">
      <Hero />
      <Marquee />
      {MODE_ORDER[mode].map((id) => sections[id])}
      <Suspense fallback={null}>
        <DsaPlayground />
      </Suspense>
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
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
          <Route path="/case-study-swift-logistics" element={<CaseStudyPage study={CASE_STUDIES["swift-logistics"]} />} />
          <Route path="/case-study-mockmate" element={<CaseStudyPage study={CASE_STUDIES.mockmate} />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        </div>
        <Suspense fallback={null}>
          <Assistant />
        </Suspense>
      </ToastProvider>
      </PrefsProvider>
    </BrowserRouter>
  );
}
