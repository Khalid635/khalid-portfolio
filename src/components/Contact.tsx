import { useEffect, useState } from "react";
import { ArrowUp, Copy, Download, Globe, Mail, Swords } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/Toast";
import { gmailCompose, NAV_LINKS, PROJECTS, SITE } from "@/data/portfolio";
import { usePrefs } from "@/lib/prefs";

const GMAIL_COMPOSE = gmailCompose(SITE.email, "Internship / Project Opportunity for Khalid Bin Masud");

export function Contact() {
  const { copy } = useToast();
  const { t } = usePrefs();

  return (
    <section id="contact" className="relative overflow-x-clip py-10">
      <span className="orb left-0 top-[10px] size-[180px] bg-[#8f1d14]" aria-hidden="true" />
      <span className="orb bottom-0 right-0 size-[170px] bg-[#d9261c]" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[28px] border border-[rgba(255,120,110,0.32)] bg-[radial-gradient(700px_320px_at_50%_-10%,rgba(238,52,40,0.28),transparent_65%),linear-gradient(180deg,#150d0e,#0e090a)] px-[clamp(30px,5vw,56px)] py-[clamp(30px,5vw,56px)] text-center">
          <span className="sec-tag inline-flex justify-center">{t("contactTag")}</span>
          <h2 className="mt-[14px] text-[clamp(30px,4.6vw,48px)] font-extrabold">
            {t("contactTitleA")}
            <br />
            {t("contactTitleB")}
          </h2>
          <p className="mx-auto mt-[14px] max-w-[56ch] text-[16.5px] text-soft">{t("contactPara")}</p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href={GMAIL_COMPOSE} target="_blank" rel="noreferrer">
                <Mail className="size-4" aria-hidden="true" />
                {SITE.email}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => copy(SITE.email)}
              className="transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Copy className="size-4" aria-hidden="true" />
              {t("copyEmail")}
            </Button>
            <Button asChild size="lg" variant="outline" className="transition-transform duration-200 hover:-translate-y-0.5">
              <a href="/khalid-bin-masud-resume.pdf" download>
                <Download className="size-4" aria-hidden="true" />
                Resume (PDF)
              </a>
            </Button>
          </div>
          <div className="mt-[26px] flex flex-wrap justify-center gap-2.5">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,120,110,0.15)] bg-[rgba(0,0,0,0.25)] px-[17px] py-2.5 text-sm font-extrabold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(255,120,110,0.32)] hover:bg-[rgba(255,96,84,0.13)]"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,120,110,0.15)] bg-[rgba(0,0,0,0.25)] px-[17px] py-2.5 text-sm font-extrabold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(255,120,110,0.32)] hover:bg-[rgba(255,96,84,0.13)]"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a
              href={SITE.codeforces}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,120,110,0.15)] bg-[rgba(0,0,0,0.25)] px-[17px] py-2.5 text-sm font-extrabold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(255,120,110,0.32)] hover:bg-[rgba(255,96,84,0.13)]"
            >
              <Swords className="size-4" aria-hidden="true" />
              Codeforces
            </a>
            <a
              href={SITE.previousPortfolio}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,120,110,0.15)] bg-[rgba(0,0,0,0.25)] px-[17px] py-2.5 text-sm font-extrabold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(255,120,110,0.32)] hover:bg-[rgba(255,96,84,0.13)]"
            >
              <Globe className="size-4" aria-hidden="true" />
              Previous portfolio
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FOOTER_LINK =
  "block py-[3px] text-[13.8px] text-soft no-underline transition-colors duration-200 hover:text-white";
const FOOTER_HEAD = "mb-3 block text-[12px] font-extrabold uppercase tracking-[0.14em] text-white";

function FooterIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-[rgba(255,120,110,0.32)] text-soft no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
    >
      {children}
    </a>
  );
}


/** Live Dhaka clock + time-aware greeting (visitor sees Khalid's timezone). */
function DhakaClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now ?? new Date(0));
  const get = (type: string) => parts.find((x) => x.type === type)?.value ?? "00";
  const hour = Number(get("hour")) % 24;
  const greeting =
    hour < 5 ? "Good night" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 font-mono text-[12.5px] text-faint">
      <span>
        {greeting} from Dhaka —
      </span>
      <span aria-label={`Dhaka time ${get("hour")}:${get("minute")}`}>
        {get("hour")}
        <span className="clock-colon" aria-hidden="true">:</span>
        {get("minute")}
        <span className="clock-colon" aria-hidden="true">:</span>
        {get("second")}
      </span>
      <span aria-hidden="true">·</span>
      <span>Asia/Dhaka (UTC+6)</span>
    </span>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,120,110,0.15)] bg-[linear-gradient(180deg,#0d0708,#080405)]">
      <div className="wrap">
        {/* Tier 1 — brand + utility columns */}
        <div className="grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <span className="block text-[19px] font-extrabold text-white">
              Khalid Bin Masud <span className="font-mono text-[12px] font-normal text-faint">/ Dhaka</span>
            </span>
            <p className="mt-3 max-w-[42ch] text-[13.8px] leading-relaxed text-faint">
              4 projects · 1,181 automated tests · 2 live sites (DevAtlas backend paused till Jan 2027). Every project above was designed,
              built, tested and deployed by me — database to deployment, end to end.
            </p>
          </div>
          <nav aria-label="Explore">
            <span className={FOOTER_HEAD}>Explore</span>
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={FOOTER_LINK}>
                {l.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Projects">
            <span className={FOOTER_HEAD}>Projects</span>
            {PROJECTS.map((p) => (
              <a key={p.id} href="#projects" className={FOOTER_LINK}>
                {p.title}
              </a>
            ))}
          </nav>
          <nav aria-label="Contact">
            <span className={FOOTER_HEAD}>Contact</span>
            <a href={gmailCompose(SITE.email)} target="_blank" rel="noreferrer" className={FOOTER_LINK}>
              {SITE.email}
            </a>
            <a href={SITE.github} target="_blank" rel="noopener" className={FOOTER_LINK}>
              {SITE.githubHandle}
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener" className={FOOTER_LINK}>
              LinkedIn
            </a>
            <a href={SITE.codeforces} target="_blank" rel="noopener" className={FOOTER_LINK}>
              Codeforces · {SITE.codeforcesHandle}
            </a>
          </nav>
        </div>

        {/* Tier 2 — maker credit strip */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[rgba(255,120,110,0.15)] py-7">
          <a href="#about" className="flex items-center gap-3.5 no-underline">
            <img
              src="/images/asset-1.jpg"
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full border-2 border-accent object-cover object-top"
            />
            <span>
              <small className="block text-[11.5px] uppercase tracking-[0.12em] text-faint">
                Crafted with care by
              </small>
              <b className="block text-[16px] font-extrabold text-white">Khalid Bin Masud</b>
              <small className="block text-[12.5px] text-soft">
                Full-Stack Developer & AI/ML Engineer · CSE Student — Dhaka, Bangladesh
              </small>
            </span>
          </a>
          <div className="flex items-center gap-2.5">
            <FooterIconLink href={SITE.github} label="GitHub — Khalid635">
              <GithubIcon className="size-[18px]" />
            </FooterIconLink>
            <FooterIconLink href={SITE.linkedin} label="LinkedIn — Khalid Bin Masud">
              <LinkedinIcon className="size-[18px]" />
            </FooterIconLink>
            <FooterIconLink href={SITE.codeforces} label="Codeforces — Khalid_Bin_Masud">
              <Swords className="size-[18px]" aria-hidden="true" />
            </FooterIconLink>
            <FooterIconLink href={gmailCompose(SITE.email)} label={`Email — ${SITE.email}`}>
              <Mail className="size-[18px]" aria-hidden="true" />
            </FooterIconLink>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-[rgba(255,120,110,0.32)] bg-transparent text-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
            >
              <ArrowUp className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-2 border-t border-[rgba(255,120,110,0.08)] py-5 text-[12.5px] text-faint">
          <span>© 2026 Khalid Bin Masud · CSE, Presidency University</span>
          <DhakaClock />
          <span>Built with React, TypeScript &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
