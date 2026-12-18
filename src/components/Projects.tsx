import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Copy, KeyRound, Lock, Search, Star, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/Toast";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";
import { usePrefs } from "@/lib/prefs";

const STATUS_DOT: Record<Project["status"], string> = {
  live: "bg-emerald-400", paused: "bg-amber-400", private: "bg-zinc-400",
  local: "bg-sky-400", "in-development": "bg-violet-300", "open-source": "bg-zinc-300",
};
function StatusChip({ project }: { project: Project }) {
  return (
    <span className="chip self-center" title={project.statusLabel}>
      <span className={`size-2 rounded-full ${STATUS_DOT[project.status]}`} aria-hidden="true" />
      {project.statusLabel}
    </span>
  );
}

type Filter = "all" | ProjectCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "ai", label: "AI" },
  { value: "live", label: "Live sites" },
  { value: "opensource", label: "Open source" },
];

function filtered(filter: Filter): Project[] {
  if (filter === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.categories.includes(filter));
}


function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (p: Project) => void;
}) {
  const { copy } = useToast();
  const mediaTag = (
    <span className="chip absolute right-[10px] top-[6px] z-[2] bg-[rgba(13,16,34,0.85)]">
      {project.id === "dovira" || project.id === "swift-logistics" ? (
        <Star className="size-3 fill-current" aria-hidden="true" />
      ) : null}
      {project.mediaTag}
    </span>
  );

  return (
    <article
      className={`relative grid overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.15)] bg-panel transition-[border-color,transform] duration-200 before:absolute before:inset-x-0 before:top-0 before:z-[3] before:h-[3px] before:bg-[linear-gradient(90deg,#ee3428,#ff6a55,transparent)] before:content-[''] hover:border-[rgba(255,120,110,0.32)] ${
        project.alt ? "lg:grid-cols-[0.95fr_1.05fr]" : "lg:grid-cols-[1.05fr_0.95fr]"
      }`}
    >
      {/* Screenshot lives inside a browser-mock frame on a dark panel —
          contained, never full-bleed, so the red/black theme stays
          dominant and the title/description column keeps its balance. */}
      <div
        className={`relative flex items-center bg-[radial-gradient(120%_120%_at_20%_0%,#1d0d0e_0%,#120a0b_55%,#0a0607_100%)] p-6 max-sm:p-4 ${
          project.alt ? "lg:order-2" : ""
        }`}
      >
        <div className="relative w-full overflow-hidden rounded-2xl border border-[rgba(255,120,110,0.22)] bg-panel2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-2 border-b border-[rgba(255,120,110,0.12)] bg-[rgba(0,0,0,0.35)] px-3.5 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#3a2320]" />
              <span className="size-2.5 rounded-full bg-[#3a2320]" />
              <span className="size-2.5 rounded-full bg-accent/70" />
            </span>
            <span className="truncate rounded-md bg-[rgba(0,0,0,0.35)] px-2.5 py-1 font-mono text-[11px] text-faint">
              {project.liveUrl
                ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
                : project.repoUrl
                  ? project.repoUrl.replace(/^https?:\/\//, "")
                  : project.title}
            </span>
          </div>
          {mediaTag}
          {project.image ? (
            <button
              type="button"
              onClick={() => onPreview(project)}
              className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
              aria-label={`View ${project.title} screenshot larger`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1280}
                height={800}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.3,1)] hover:scale-[1.03]"
              />
            </button>
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center" style={{ background: "linear-gradient(160deg, #140b0c, #0a0607)" }}><span className="font-mono text-sm text-faint">{project.title}</span></div>
          )}
        </div>
      </div>

      <div className="flex flex-col px-[30px] pb-[26px] pt-[30px] max-sm:px-5 max-sm:pb-[22px] max-sm:pt-6">
        <span className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-peach">
          {project.kind}
        </span>
        <h3 className="text-[26px] font-extrabold">{project.title}</h3>
        <p className="mt-2.5 text-[15.5px] text-soft">{project.description}</p>
        <ul className="mt-[18px] grid list-none gap-[9px] p-0">
          {project.features.map((f) => (
            <li key={f} className="relative pl-[26px] text-[14.8px] text-[#e3d5d1]">
              <span className="absolute left-1 font-bold text-peach" aria-hidden="true">
                ▸
              </span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-[7px]">
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        {project.metrics && (
          <div className="mt-4 flex flex-wrap gap-x-3.5 gap-y-2 font-mono text-[12.5px] text-soft">
            {project.metrics.map((m) => (
              <span key={m} className="inline-flex items-center gap-1.5">
                <span className="size-[5px] rounded-full bg-accent" aria-hidden="true" />
                {m}
              </span>
            ))}
          </div>
        )}
        {project.demoLogin && (
          <div className="mt-[18px] flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[13px] border border-dashed border-[rgba(255,120,110,0.45)] bg-[rgba(238,52,40,0.06)] px-[14px] py-3 text-[13.8px] text-[#f3d9d4]">
            <span className="inline-flex items-center gap-1.5 font-bold">
              <KeyRound className="size-4" aria-hidden="true" />
              Demo login:
            </span>
            <code className="font-mono text-[13px] text-[#ffb59d]">{project.demoLogin.user}</code>
            <code className="font-mono text-[13px] text-[#ffb59d]">{project.demoLogin.pass}</code>
            <button
              type="button"
              onClick={() => copy(`${project.demoLogin!.user} / ${project.demoLogin!.pass}`)}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(255,120,110,0.4)] bg-[rgba(238,52,40,0.14)] px-3 py-1.5 text-[12.5px] font-extrabold text-[#ffb59d] transition-colors hover:bg-[rgba(238,52,40,0.24)]"
            >
              <Copy className="size-3.5" aria-hidden="true" />
              Copy login
            </button>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[rgba(255,120,110,0.15)] pt-5">
          <StatusChip project={project} />
          {project.videoUrl && (
            <Button asChild size="sm" variant="outline"><a href={project.videoUrl}>Video walkthrough</a></Button>
          )}
          {project.liveUrl && (
            <Button asChild size="sm" className="transition-transform duration-200 hover:-translate-y-px">
              <a href={project.liveUrl} target="_blank" rel="noopener">
                {project.liveLabel}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild size="sm" variant="outline" className="transition-transform duration-200 hover:-translate-y-px">
              <a href={project.repoUrl} target="_blank" rel="noopener">
                GitHub repo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {project.caseStudy && (
            <Button asChild size="sm" variant="ghost" className="transition-transform duration-200 hover:-translate-y-px">
              <Link to={`/case-study-${project.id}`}>Case study →</Link>
            </Button>
          )}
          {project.note && (
            <span className="chip self-center">
              <Lock className="size-3.5" aria-hidden="true" />
              {project.note}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

type SortMode = "impact" | "name" | "live";

function ArchiveCard({ project }: { project: Project }) {
  // Rapid Image Reveal: on hover the screenshot flicks through the other
  // project shots (~90ms each) then settles back. Transform/opacity only,
  // skipped for reduced-motion and touch (hover only fires with a mouse).
  const [rapidSrc, setRapidSrc] = useState<string | null>(null);
  const rapidTimer = useRef(0);
  useEffect(() => () => window.clearInterval(rapidTimer.current), []);
  const startRapid = () => {
    if (!project.image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shots = PROJECTS.map((p) => p.image).filter((x): x is string => Boolean(x) && x !== project.image);
    let i = 0;
    window.clearInterval(rapidTimer.current);
    rapidTimer.current = window.setInterval(() => {
      if (i >= shots.length) {
        window.clearInterval(rapidTimer.current);
        setRapidSrc(null);
        return;
      }
      setRapidSrc(shots[i]);
      i += 1;
    }, 95);
  };
  const stopRapid = () => {
    window.clearInterval(rapidTimer.current);
    setRapidSrc(null);
  };
  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.repoUrl
      ? project.repoUrl.replace(/^https?:\/\//, "")
      : (project.note ?? "local");
  return (
    <article
      onMouseEnter={startRapid}
      onMouseLeave={stopRapid}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[rgba(255,120,110,0.15)] bg-panel transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[rgba(255,120,110,0.4)]"
    >
      {/* browser-chrome mock header */}
      <div className="flex items-center gap-2 border-b border-[rgba(255,120,110,0.12)] bg-panel2 px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#3a2320]" />
          <span className="size-2.5 rounded-full bg-[#3a2320]" />
          <span className="size-2.5 rounded-full bg-accent/70" />
        </span>
        <span className="truncate rounded-md bg-[rgba(0,0,0,0.35)] px-2.5 py-1 font-mono text-[11px] text-faint">
          {host}
        </span>
      </div>
      {!project.image && (
        <div className="flex aspect-[16/9] items-center justify-center bg-[linear-gradient(160deg,#1d0d0e,#0a0607)]"><span className="font-display text-2xl font-extrabold text-white/85">{project.title}</span></div>
      )}
      {project.image && (
        <img
          src={rapidSrc ?? project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          loading="lazy"
          className={`rapid-img aspect-[16/9] w-full object-cover object-top ${rapidSrc ? "scale-[1.03] opacity-90" : ""}`}
        />
      )}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-peach">
          {project.kind}
        </span>
        <h3 className="mt-1 text-[20px] font-extrabold">{project.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-[14px] leading-relaxed text-soft">
          {project.description}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-[6px]">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <StatusChip project={project} />
          {project.videoUrl && (
            <Button asChild size="sm" variant="outline"><a href={project.videoUrl}>Video</a></Button>
          )}
          {project.liveUrl && (
            <Button asChild size="sm">
              <a href={project.liveUrl} target="_blank" rel="noopener">
                {project.liveLabel ?? "Live"}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild size="sm" variant="outline">
              <a href={project.repoUrl} target="_blank" rel="noopener">
                GitHub
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {project.caseStudy && (
            <Button asChild size="sm" variant="ghost">
              <Link to={`/case-study-${project.id}`}>Case study →</Link>
            </Button>
          )}
          {project.note && !project.liveUrl && (
            <span className="chip self-center">
              <Lock className="size-3.5" aria-hidden="true" />
              {project.note}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [preview, setPreview] = useState<Project | null>(null);
  const [view, setView] = useState<"selected" | "all">("selected");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("impact");

  const selected = ["dovira", "rung", "mockmate", "devatlas"].map((id) => PROJECTS.find((p) => p.id === id)!).filter(Boolean);
  const { t } = usePrefs();

  const archive = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = filtered(filter).filter((p) => {
      if (!q) return true;
      const hay = [p.title, p.kind, p.description, ...p.stack, ...(p.metrics ?? [])]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
    if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "live")
      list = [...list].sort((a, b) => Number(Boolean(b.liveUrl)) - Number(Boolean(a.liveUrl)));
    return list;
  }, [filter, query, sort]);

  const tabClass = (on: boolean) =>
    `cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-bold transition-colors duration-200 ${
      on
        ? "border-transparent bg-accent text-white"
        : "border-[rgba(255,120,110,0.32)] bg-[rgba(255,96,84,0.06)] text-soft hover:bg-[rgba(255,96,84,0.16)] hover:text-white"
    }`;

  return (
    <section id="projects" className="relative overflow-x-clip py-10 pt-10">
      <span className="orb right-0 top-[30px] size-[220px] bg-[#d9261c]" aria-hidden="true" />
      <span className="orb bottom-[120px] left-0 size-[120px] bg-[#ff6a55] opacity-[0.38]" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="mb-12 max-w-[720px]">
          <span className="sec-tag">{t("projectsTag")}</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">
            {t("projectsTitle")}
          </h2>
          <p className="m-0 text-[16.5px] text-soft">
            Ordered by impact — nine real projects, not tutorial clones. Every claim carries its number, and every status is honest: live, paused, private or in development.
          </p>
        </Reveal>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project views">
          <button
            type="button"
            role="tab"
            aria-selected={view === "selected"}
            onClick={() => setView("selected")}
            className={tabClass(view === "selected")}
          >
            Selected
            <span className="ml-1.5 font-mono text-[11.5px] opacity-75">{selected.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "all"}
            onClick={() => setView("all")}
            className={tabClass(view === "all")}
          >
            All projects
            <span className="ml-1.5 font-mono text-[11.5px] opacity-75">{PROJECTS.length}</span>
          </button>
        </div>

        {view === "selected" ? (
          <div className="mt-8 grid gap-[26px]">
            {selected.map((project) => (
              <ProjectCard key={project.id} project={project} onPreview={setPreview} />
            ))}
            <button
              type="button"
              onClick={() => setView("all")}
              className="cursor-pointer rounded-2xl border border-dashed border-[rgba(255,120,110,0.4)] bg-[rgba(238,52,40,0.05)] px-6 py-5 text-left transition-colors duration-200 hover:bg-[rgba(238,52,40,0.1)]"
            >
              <b className="font-display text-[18px] text-white">
                Browse all {PROJECTS.length} projects →
              </b>
              <span className="mt-0.5 block text-[14px] text-soft">
                Searchable archive with live links, repos and case studies.
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <label className="relative min-w-[240px] flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-faint"
                  aria-hidden="true"
                />
                <span className="sr-only">Search projects</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, tech, metrics…"
                  className="w-full rounded-full border border-[rgba(255,120,110,0.32)] bg-[rgba(0,0,0,0.3)] py-2.5 pl-11 pr-4 text-[14px] text-white placeholder:text-faint"
                />
              </label>
              <label className="flex items-center gap-2 text-[13px] font-bold text-soft">
                Sort
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  className="cursor-pointer rounded-full border border-[rgba(255,120,110,0.32)] bg-panel2 px-3.5 py-2.5 text-[13.5px] font-bold text-white"
                >
                  <option value="impact">By impact</option>
                  <option value="live">Live first</option>
                  <option value="name">A–Z</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter projects by category">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={filter === f.value}
                  onClick={() => setFilter(f.value)}
                  className={tabClass(filter === f.value)}
                >
                  {f.label}
                  <span className="ml-1.5 font-mono text-[11.5px] opacity-75">
                    {filtered(f.value).length}
                  </span>
                </button>
              ))}
              <span className="ml-auto self-center font-mono text-[12px] uppercase tracking-[0.1em] text-faint" aria-live="polite">
                {archive.length} {archive.length === 1 ? "project" : "projects"}
              </span>
            </div>

            {archive.length > 0 ? (
              <div className="mt-7 grid gap-[22px] sm:grid-cols-2">
                {archive.map((project) => (
                  <ArchiveCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="mt-7 rounded-2xl border border-dashed border-[rgba(255,120,110,0.35)] px-6 py-10 text-center">
                <b className="font-display text-[18px] text-white">No project matches “{query}”.</b>
                <p className="mt-1 text-[14px] text-soft">
                  Try a tech name like React or FastAPI, or clear the search.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-extrabold text-white"
                >
                  Show everything
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog
        open={preview !== null}
        onOpenChange={(open) => {
          if (!open) setPreview(null);
        }}
      >
        <DialogBackdrop className="fixed inset-0 bg-black/70" />
        <DialogContent
          className="fixed left-1/2 top-1/2 z-[70] m-0 max-h-[90vh] w-[min(900px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-3xl border border-[rgba(255,120,110,0.32)] bg-panel2 p-0 shadow-[0_30px_80px_rgba(0,0,0,0.6)] outline-none"
          aria-label={preview ? `${preview.title} — screenshot` : "Project screenshot"}
        >
          {preview && (
            <>
              <div className="relative">
                <img src={preview.image ?? ""} alt={preview.imageAlt} className="h-auto w-full" />
                <DialogClose
                  aria-label="Close"
                  className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center rounded-full border border-[rgba(255,120,110,0.32)] bg-[rgba(6,4,5,0.85)] text-white transition-colors hover:bg-accent"
                >
                  <X className="size-5" aria-hidden="true" />
                </DialogClose>
              </div>
              <div className="px-6 pb-6 pt-5">
                <DialogTitle className="text-2xl font-extrabold">{preview.title}</DialogTitle>
                <DialogDescription className="mt-2 text-[15px] leading-relaxed text-soft">
                  {preview.description}
                </DialogDescription>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {preview.liveUrl && (
                    <Button asChild size="sm">
                      <a href={preview.liveUrl} target="_blank" rel="noopener">
                        {preview.liveLabel}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  {preview.repoUrl && (
                    <Button asChild size="sm" variant="outline">
                      <a href={preview.repoUrl} target="_blank" rel="noopener">
                        GitHub repo
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  {preview.caseStudy && (
                    <Button asChild size="sm" variant="ghost">
                      <Link to={`/case-study-${preview.id}`}>Case study →</Link>
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
