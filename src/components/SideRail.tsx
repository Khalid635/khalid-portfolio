import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { gmailCompose, NAV_LINKS, SITE } from "@/data/portfolio";

const SECTION_IDS = ["about", "projects", "activity", "skills", "credentials", "journey", "contact"];

/**
 * Sticky left rail (xl screens only): scrollspy navigation + persistent CTA.
 * Below xl the top Navbar remains the only navigation — no triple scroll zones,
 * the page itself is the single scroller.
 */
export function SideRail() {
  const [active, setActive] = useState("");
  const location = useLocation();
  const onHome = location.pathname === "/";

  useEffect(() => {
    if (!onHome) {
      setActive("");
      return;
    }
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  return (
    <aside
      className="fixed inset-y-0 left-0 z-[55] hidden w-[232px] flex-col border-r border-[rgba(255,120,110,0.15)] bg-[rgba(9,5,6,0.92)] px-5 pb-6 pt-24 backdrop-blur-md min-[1280px]:flex"
      aria-label="Section navigation"
    >
      <div className="flex items-center gap-2.5 px-2">
        <span className="relative flex size-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3ddc97] opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-[#3ddc97]" />
        </span>
        <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-soft">
          Open to internships
        </span>
      </div>

      <nav className="mt-7 flex flex-col gap-1" aria-label="Sections">
        {NAV_LINKS.map((link, i) => {
          const isActive = active === link.id;
          return (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`group flex items-center gap-3 rounded-full px-3.5 py-2.5 text-sm font-bold no-underline transition-colors duration-200 ${
                isActive
                  ? "bg-accent text-white"
                  : "text-soft hover:bg-[rgba(255,96,84,0.13)] hover:text-white"
              }`}
            >
              <span
                className={`font-mono text-[11px] ${isActive ? "text-white/80" : "text-faint group-hover:text-peach"}`}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-[rgba(255,120,110,0.22)] bg-panel2 p-4">
        <b className="block font-display text-[16px] leading-snug text-white">
          Build something real?
        </b>
        <p className="mt-1 text-[12.5px] leading-relaxed text-soft">
          Full-stack products with React &amp; FastAPI, growing into AI/ML.
        </p>
        <a
          href={gmailCompose(SITE.email, "Internship / Project Opportunity for Khalid Bin Masud")}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-extrabold text-white no-underline transition-transform duration-200 hover:-translate-y-0.5"
        >
          <Mail className="size-4" aria-hidden="true" />
          Let&apos;s talk
        </a>
        <div className="mt-3 flex items-center justify-center gap-4">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub — Khalid635"
            className="text-soft transition-colors hover:text-white"
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn — Khalid Bin Masud"
            className="text-soft transition-colors hover:text-white"
          >
            <LinkedinIcon className="size-[18px]" />
          </a>
          <a
            href={SITE.liveUrl}
            target="_blank"
            rel="noopener"
            aria-label="Live portfolio"
            className="text-soft transition-colors hover:text-white"
          >
            <ArrowUpRight className="size-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
