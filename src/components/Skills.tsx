import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { SITE, SKILL_GROUPS } from "@/data/portfolio";

const ROW_NOTES: Record<string, string> = {
  Languages: "Daily DSA in C++, product code in Python & JavaScript.",
  Frontend: "Production React interfaces that stay fast and accessible.",
  Backend: "APIs with auth, validation and rate limits — built to hold up.",
  "AI / ML": "Shipped ML in Rung (Random Forest AUC 0.773); Phitron AI/ML Batch 3 + Kaggle practice.",
  Databases: "Relational data with migrations, RLS and honest probes.",
  Deployment: "Free-tier shipping: Vercel frontends, Render backends.",
  Tools: "The everyday kit behind every project above.",
};

/**
 * Full-width skill rows. The row nearest the viewport centre activates
 * (accent bar + peach title); hover/focus activates immediately.
 */
export function Skills() {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const rows = rowRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (rows.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index ?? 0);
            setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="relative overflow-x-clip py-10">
      <span className="orb left-0 top-5 size-[150px] bg-[#a01c12]" aria-hidden="true" />
      <span className="orb bottom-10 right-0 size-[160px] bg-[#c22418]" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="mb-12 max-w-[720px]">
          <span className="sec-tag">04 — Skills</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">
            The toolbox behind
            <br />
            the projects above.
          </h2>
          <p className="m-0 text-[16.5px] text-soft">
            Grouped by layer — and nothing here is decorative: every tool below has shipped in a real
            project or daily coursework.
          </p>
        </Reveal>

        <div className="overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.15)] bg-panel">
          {SKILL_GROUPS.map((group, i) => (
            <div
              key={group.title}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              data-index={i}
              data-active={active === i}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`skill-row relative grid gap-3 px-6 py-6 outline-none sm:px-8 lg:grid-cols-[64px_1fr_auto] lg:items-center lg:gap-6 ${
                i > 0 ? "border-t border-[rgba(255,120,110,0.12)]" : ""
              }`}
            >
              <span
                className="skill-bar absolute inset-y-0 left-0 w-[3px] bg-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-[13px] font-bold text-faint" aria-hidden="true">
                {group.n}
              </span>
              <div>
                <h3 className="skill-title text-[21px] font-extrabold text-white transition-colors duration-200">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-[14px] text-soft">{ROW_NOTES[group.title]}</p>
              </div>
              <div className="flex max-w-[420px] flex-wrap gap-[7px] lg:justify-end">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-[20px] border border-[rgba(255,150,110,0.3)] bg-[linear-gradient(120deg,rgba(255,150,110,0.08),rgba(255,96,84,0.08))] px-[26px] py-6">
          <div>
            <b className="flex items-center gap-2 font-display text-xl">
              <Bot className="size-5 text-accent" aria-hidden="true" />
              Currently learning — AI &amp; Machine Learning
            </b>
            <p className="mt-1 max-w-[62ch] text-[15px] text-soft">
              On Phitron&apos;s AI/ML path (Batch 3): AI Programming with Python, moving into Pandas and
              model-building — plus free GPU practice on Kaggle. The goal is to bring ML into real
              products, not just notebooks.
            </p>
          </div>
          <Button asChild variant="outline">
            <a href={SITE.github} target="_blank" rel="noopener">
              Follow the progress
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
