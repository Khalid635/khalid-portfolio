import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, GitMerge, Rocket, TestTube2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/** Date-stamped proof, strongest first. Weak counts (streaks, small
 *  problem counts) are deliberately demoted out of this strip. */
const PROOF = [
  {
    icon: TestTube2,
    value: "1,181",
    label: "automated tests",
    detail: "DOVIRA 689 · Rung 284 · DevAtlas 141 · Hisab AI 67",
  },
  {
    icon: Rocket,
    value: "v2.0.0",
    label: "DOVIRA latest release",
    detail: "16 releases · Windows, Linux, macOS",
    href: "https://getdovira.vercel.app",
  },
  {
    icon: GitMerge,
    value: "2",
    label: "external PRs merged",
    detail: "DOVIRA PR #18 (i18n) · Rung PR #6 — reviewed & merged",
  },
  {
    icon: BadgeCheck,
    value: "4.0 CGPA",
    label: "Phitron certificate",
    detail: "Programming & Problem Solving · validation PHDSA-077495031504",
  },
] as const;

export function ProofStrip() {
  return (
    <section id="proof" aria-label="Proof of work" className="relative py-6">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="sec-tag">Proof, not promises</span>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-faint">
              Verified · December 2026
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF.map((p) => {
              const inner = (
                <>
                  <span className="flex items-center justify-between">
                    <p.icon className="size-5 text-accent" aria-hidden="true" />
                    {"href" in p && p.href ? (
                      <ArrowUpRight className="size-4 text-faint" aria-hidden="true" />
                    ) : null}
                  </span>
                  <b className="mt-3 block font-display text-[30px] leading-none">{p.value}</b>
                  <span className="mt-1 block text-[13.5px] font-bold text-soft">{p.label}</span>
                  <small className="mt-1 block text-[12.5px] leading-snug text-faint">{p.detail}</small>
                </>
              );
              const cls =
                "block rounded-2xl border border-[rgba(255,120,110,0.15)] bg-panel px-5 py-5 no-underline transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[rgba(255,120,110,0.4)]";
              return "href" in p && p.href ? (
                <a key={p.label} href={p.href} target="_blank" rel="noopener" className={cls}>
                  {inner}
                </a>
              ) : (
                <div key={p.label} className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[13.5px] text-faint">
            Live right now:{" "}
            <a className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" href="https://getdovira.vercel.app" target="_blank" rel="noopener">DOVIRA</a>
            {" · "}
            <a className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" href="https://rung-cp.vercel.app" target="_blank" rel="noopener">Rung</a>
            {" · "}
            <a className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" href="https://swift-logistics-frontend.vercel.app/" target="_blank" rel="noopener">Swift Logistics (backend paused)</a>
            {" — case studies: "}
            <Link className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" to="/case-study-dovira">DOVIRA</Link>
            {" · "}
            <Link className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" to="/case-study-rung">Rung</Link>
            {" · "}
            <Link className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" to="/case-study-devatlas">DevAtlas</Link>
            {" · "}
            <Link className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" to="/case-study-swift-logistics">Swift</Link>
            {" · "}
            <Link className="font-bold text-soft underline decoration-[rgba(255,120,110,0.4)] underline-offset-4 hover:text-white" to="/case-study-mockmate">MockMate</Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
