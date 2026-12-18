import { BookOpen, GraduationCap, Languages, Layers, Rocket } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { usePrefs } from "@/lib/prefs";

const PRINCIPLES = [
  {
    icon: Rocket,
    title: "Ship, then polish",
    text: "Finish it and put it online — a working project beats a screenshot every time.",
  },
  {
    icon: Layers,
    title: "Fundamentals first",
    text: "DSA, databases and clean API design before frameworks-of-the-week.",
  },
  {
    icon: BookOpen,
    title: "Learn in public",
    text: "All code is on GitHub — roadmaps, READMEs and honest commit history.",
  },
] as const;

const INFO = [
  { label: "University", value: "Presidency University — B.Sc. in CSE (2025–2029)" },
  { label: "Current focus", value: "Full-stack development · AI/ML with Python" },
  { label: "Daily practice", value: "Data Structures & Algorithms — Codeforces, C++" },
  { label: "Goal", value: "Software Developer & AI/ML Engineer" },
] as const;

export function About() {
  const { t } = usePrefs();
  return (
    <section id="about" className="relative overflow-x-clip py-[104px] max-sm:py-[72px]">
      <span className="orb right-0 top-10 size-[170px] bg-[#e8322a]" aria-hidden="true" />
      <span className="orb bottom-[60px] left-0 size-[150px] bg-[#a01c12]" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="mb-12 max-w-[720px]">
          <span className="sec-tag">{t("aboutTag")}</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">
            {t("aboutTitleA")}
            <br />
            {t("aboutTitleB")}
          </h2>
          <p className="m-0 text-[16.5px] text-soft">{t("aboutIntro")}</p>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-12">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[330px]">
              <div className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-accent" aria-hidden="true" />
              <figure className="relative m-0 overflow-hidden rounded-[18px] border border-[rgba(255,120,110,0.22)] bg-[#120807] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="bg-[radial-gradient(120%_90%_at_80%_0%,rgba(238,52,40,0.20),transparent_55%),linear-gradient(180deg,#1a0b08,#0d0505)] px-5 pt-5">
                  <img
                    src="/images/khalid-cream-suit.webp"
                    alt="Khalid Bin Masud in a cream double-breasted suit, sliced studio portrait"
                    width={640}
                    height={740}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto aspect-[640/740] w-full max-w-[270px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                  />
                </div>
                <figcaption className="border-t border-[rgba(255,120,110,0.18)] px-6 py-5">
                  <span className="block text-[22px] font-extrabold leading-tight text-ink">Khalid Bin Masud</span>
                  <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-peach">
                    Full-stack developer &middot; CSE, Dhaka
                  </span>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13.5px] font-bold text-white no-underline transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="size-2 rounded-full bg-emerald-300" aria-hidden="true" />
                    Open to internships
                  </a>
                  <span className="mt-4 flex flex-wrap gap-2">
                    <span className="chip bg-[rgba(13,16,34,0.85)]">
                      <GraduationCap className="size-3.5" aria-hidden="true" />
                      CSE &rsquo;25&ndash;&rsquo;29
                    </span>
                    <span className="chip bg-[rgba(13,16,34,0.85)]">
                      <Languages className="size-3.5" aria-hidden="true" />
                      Bangla &middot; English
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <Reveal>
            <p className="mb-[18px] text-[16.8px] text-soft">
              I&apos;m a <strong className="text-ink">Computer Science &amp; Engineering (Honours)</strong>{" "}
              student at Presidency University. Every project I ship covers the full path —{" "}
              <strong className="text-ink">database design, authenticated APIs, a React frontend, and deployment</strong>{" "}
              on Vercel, Render and Netlify.
            </p>
            <p className="mb-[18px] text-[16.8px] text-soft">
              I like backends with <strong className="text-ink">clear validation and honest error handling</strong>,
              and frontends that work well on a phone. Alongside coursework, I practise algorithms on{" "}
              <strong className="text-ink">Codeforces</strong> to sharpen problem-solving, and I&apos;m now going
              deeper into <strong className="text-ink">AI &amp; Machine Learning with Python</strong> through
              Phitron&apos;s AI/ML path.
            </p>
            <p className="mb-[18px] text-[16.8px] text-soft">
              Before university coursework took over, I also completed Phitron&apos;s{" "}
              <strong className="text-ink">Programming &amp; Problem Solving</strong> track — C, C++, Data
              Structures and Algorithms — with a <strong className="text-ink">4.0 CGPA</strong>.
            </p>
            <blockquote className="my-6 rounded-r-[14px] border-l-[3px] border-accent bg-[linear-gradient(90deg,rgba(238,52,40,0.12),transparent)] px-[22px] py-5 font-display text-[19px] leading-[1.45] text-[#f2e6e2]">
              “My philosophy is simple: don&apos;t collect tutorials —{" "}
              <span className="text-peach">collect finished projects</span>. Building end to end teaches you what
              no course can: validation, errors, users, and finishing.”
            </blockquote>

            <div className="my-[26px] grid gap-3 sm:grid-cols-2">
              {INFO.map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-[14px] border border-[rgba(255,120,110,0.15)] bg-panel px-4 py-[14px]"
                >
                  <small className="block text-xs font-extrabold uppercase tracking-[0.08em] text-faint">
                    {cell.label}
                  </small>
                  <b className="mt-[3px] block text-[15.5px]">{cell.value}</b>
                </div>
              ))}
            </div>

            <div className="mt-2 grid gap-3 md:grid-cols-3 max-md:grid-cols-1">
              {PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  className="rounded-[14px] border border-[rgba(255,120,110,0.15)] bg-[linear-gradient(180deg,rgba(255,96,84,0.07),transparent)] p-4"
                >
                  <b className="mb-1 flex items-center gap-2 text-[15px]">
                    <p.icon className="size-4 text-accent" aria-hidden="true" />
                    {p.title}
                  </b>
                  <span className="text-[13.8px] text-soft">{p.text}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
