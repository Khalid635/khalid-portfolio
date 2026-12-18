/* Case-study chapters. Every fact here comes from src/data/portfolio.ts or
   Khalid's own project records. Missing facts are left out, never invented. */

export type CaseChapter = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  note?: string;
  stats: { value: string; label: string }[];
  chapters: CaseChapter[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  devatlas: {
    id: "devatlas",
    tag: "Case study — DevAtlas",
    title: "DevAtlas — watching my own projects, honestly.",
    intro:
      "A project-monitoring dashboard that watches my 10 projects around the clock — live status, response graphs, incidents, deploys and commits in one place, plus a local agent that reports laptop services honestly (\"Laptop off\", not a false alarm). Built in 8 batches; release v1.0.1 is live on GitHub.",
    image: "/images/devatlas.png",
    imageAlt: "DevAtlas overview — project status cards, uptime strips and response charts",
    repoUrl: "https://github.com/Khalid635/devatlas",
    note: "Backend paused — free tier resets Jan 2027",
    stats: [
      { value: "8", label: "Batches shipped" },
      { value: "141", label: "Automated tests" },
      { value: "10", label: "Projects monitored" },
      { value: "635", label: "Real events backfilled" },
      { value: "93/100/100", label: "Lighthouse (perf/SEO/a11y)" },
      { value: "v1.0.1", label: "Latest release" },
    ],
    chapters: [
      {
        heading: "The problem",
        paragraphs: [
          "My projects live on free tiers that sleep, suspend and cold-start. I had no single place that told me what was actually up, what had slowed down, and what had changed — so problems were discovered by accident, usually late.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Solo build, end to end: status engine, API, dashboard, local agent and deployment. Shipped in 8 verified batches — each batch built, tested and checked before the next one started.",
        ],
      },
      {
        heading: "Key decisions",
        list: [
          "Honest states over green lies: a laptop service that is off reports \"Laptop off\" instead of raising a false incident.",
          "Cold-start aware polling: free-tier backends get a retry before being marked down, so a sleeping service is not reported as dead.",
          "Real history, not demo data: 635 real events were backfilled from actual checks, deploys and incidents.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "React + TypeScript frontend with Recharts for response graphs (24h/7d/30d), FastAPI + PostgreSQL backend, and a token-authenticated local agent that reports laptop services with stale-agent detection. Detail pages combine incident history with GitHub commit sync, and the status engine keeps 90-day uptime strips with slow-threshold alerts.",
        ],
      },
      {
        heading: "Metrics",
        list: [
          "141 automated tests across the 8 batches",
          "10 projects monitored from one dashboard",
          "635 real events in the activity feed",
          "Lighthouse mobile: Performance 93, SEO 100, Accessibility 100",
        ],
      },
      {
        heading: "Failure & learning",
        paragraphs: [
          "The hosted backend runs on a free tier whose monthly allowance can run out — when it does, the API suspends until the next cycle. That taught me to design the dashboard to say so plainly instead of spinning forever, and to never launch anything public on top of a suspended backend.",
        ],
      },
    ],
  },
};
