import { useEffect, useState } from "react";

/**
 * Intro: KM logo cutout + PORTFOLIO letter-grid, then a two-panel curtain
 * lift. Total ≤1.5s, once per session, pointer-events none (never blocks
 * content or clicks), skipped entirely for reduced-motion.
 */
export function Intro() {
  // Start "gone" so first client render matches prerendered HTML
  // (hydration); the effect below shows it once per session.
  const [phase, setPhase] = useState<"show" | "lift" | "gone">("gone");
  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (window.sessionStorage.getItem("km-intro")) return;
    } catch {
      return;
    }
    setPhase("show");
  }, []);

  useEffect(() => {
    if (phase !== "show") return;
    try { window.sessionStorage.setItem("km-intro", "1"); } catch { /* ignore */ }
    const lift = window.setTimeout(() => setPhase("lift"), 780);
    const gone = window.setTimeout(() => setPhase("gone"), 1450);
    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(gone);
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div className={`intro ${phase === "lift" ? "intro-lift" : ""}`} aria-hidden="true">
      <div className="intro-panel intro-panel-l" />
      <div className="intro-panel intro-panel-r" />
      <div className="intro-center">
        <span className="intro-km">KM</span>
        <span className="intro-word">
          {"PORTFOLIO".split("").map((ch, i) => (
            <span key={i} className="intro-letter">
              {ch}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
