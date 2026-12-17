import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Lock, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/data/caseStudies";

/** Poster-first, muted, lazy demo clip — the existing showreel asset,
 *  reused honestly as a tour clip. Nothing autoplays with sound and
 *  preload="none" keeps the 3.3 MB file off the initial load. */
export function DemoClip({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => ref.current?.pause(), []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  return (
    <div className="overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.15)] bg-black">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/showreel-poster.jpg"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-auto w-full"
      >
        <source src="/images/showreel.mp4" type="video/mp4" />
      </video>
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,120,110,0.32)] bg-[rgba(255,96,84,0.07)] px-4 py-2 text-sm font-extrabold text-ink transition-colors hover:bg-[rgba(255,96,84,0.15)]"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {playing ? "Pause clip" : "Play demo clip"}
        </button>
        <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-faint">
          Showreel tour · muted · loads on play
        </span>
      </div>
    </div>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <main id="top">
      <div className="wrap pb-10 pt-[120px] max-sm:pt-[100px]">
        <Reveal className="max-w-[760px]">
          <span className="sec-tag">{study.tag}</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">{study.title}</h2>
          <p className="m-0 text-[16.5px] text-soft">{study.intro}</p>
        </Reveal>

        <div className="mt-[30px] flex flex-wrap items-center gap-3">
          {study.liveUrl && (
            <Button asChild>
              <a href={study.liveUrl} target="_blank" rel="noopener">
                {study.liveLabel ?? "Live site"}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {study.repoUrl && (
            <Button asChild variant="outline">
              <a href={study.repoUrl} target="_blank" rel="noopener">
                GitHub repo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          {study.note && (
            <span className="chip">
              <Lock className="size-3.5" aria-hidden="true" />
              {study.note}
            </span>
          )}
        </div>

        <div className="my-7 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(130px,1fr))]">
          {study.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-[rgba(255,120,110,0.15)] bg-gradient-to-[170deg] from-panel2 to-panel p-[18px]"
            >
              <b className="block font-display text-[26px]">{s.value}</b>
              <span className="text-[13px] text-soft">{s.label}</span>
            </div>
          ))}
        </div>

        {study.image && (
          <Reveal className="my-7 overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.15)]">
            <img src={study.image} alt={study.imageAlt ?? ""} width={1280} height={800} loading="lazy" className="h-auto w-full" />
          </Reveal>
        )}

        {study.chapters.map((ch, i) => (
          <Reveal key={ch.heading} className="my-9 max-w-[760px]">
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-peach">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="mb-3 mt-1 text-[clamp(24px,3vw,30px)] font-extrabold">{ch.heading}</h2>
            {ch.paragraphs?.map((p) => (
              <p key={p.slice(0, 32)} className="m-0 mb-3 text-base leading-[1.7] text-soft">
                {p}
              </p>
            ))}
            {ch.list && (
              <ul className="list-disc pl-5 text-base leading-[1.8] text-soft marker:text-accent">
                {ch.list.map((item) => (
                  <li key={item.slice(0, 40)} className="mb-1.5">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}

        <Reveal className="my-9 max-w-[760px]">
          <h2 className="mb-3 text-[clamp(24px,3vw,30px)] font-extrabold">Demo clip</h2>
          <DemoClip label={`${study.title} — showreel demo clip`} />
        </Reveal>

        <Reveal className="my-9">
          <Button asChild>
            <Link to="/#projects">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to projects
            </Link>
          </Button>
        </Reveal>
      </div>
    </main>
  );
}
