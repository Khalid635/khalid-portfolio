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
  "swift-logistics": {
    id: "swift-logistics",
    tag: "Case study — Swift Logistics",
    title: "Swift Logistics — parcel booking & tracking.",
    intro:
      "A parcel booking and tracking platform with role-based access: admins approve users, staff manage parcels, and anyone can track a parcel by ID. Frontend on Vercel; the Render backend is paused until the free tier resets in January 2027, so live booking is temporarily unavailable — screenshots and this case study show the full flow.",
    image: "/images/asset-2.png",
    imageAlt: "Swift Logistics admin panel — parcel counts and the add-a-new-parcel form",
    liveUrl: "https://swift-logistics-frontend.vercel.app/",
    liveLabel: "Frontend (backend paused)",
    repoUrl: "https://github.com/Khalid635/Swift-logistics",
    stats: [
      { value: "Paused", label: "Backend resets Jan 2027" },
      { value: "4", label: "Parcel timeline stages" },
      { value: "3", label: "Address hierarchy levels" },
      { value: "JWT", label: "Auth + bcrypt hashing" },
    ],
    chapters: [
      {
        heading: "The problem",
        paragraphs: [
          "Small parcel operations run on phone calls and guesswork: who booked what, where it is, and whether it arrived. Swift Logistics gives that workflow one system — booking, staff handling, and public tracking by parcel ID.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Solo full-stack build: database design, JWT-secured REST API, React frontend and deployment to Vercel + Render with Neon PostgreSQL.",
        ],
      },
      {
        heading: "Key decisions",
        list: [
          "Role-based access from day one: admins approve users, staff manage parcels, the public only tracks by ID.",
          "Bangladesh-shaped addresses: District → Upazila → Thana hierarchy instead of a free-text address box.",
          "A 4-stage parcel timeline (Pending → Delivered) that anyone with the ID can read without an account.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "React 19 frontend on Vercel, FastAPI backend on Render, PostgreSQL on Neon. Authentication is JWT with bcrypt password hashing; parcel data exports to CSV for offline records.",
        ],
      },
      {
        heading: "Metrics",
        list: [
          "Frontend anyone can open; backend paused until Jan 2027 (free-tier reset), demo login returns with it",
          "4-stage tracking timeline, 3-level address hierarchy, CSV export",
        ],
      },
    ],
  },
  mockmate: {
    id: "mockmate",
    tag: "Case study — MockMate (in development)",
    title: "MockMate — AI mock interviews for Bangladesh.",
    intro:
      "An AI mock-interview product built for Bangladeshi job seekers: practice interviews in Bangla and English, priced for the local market (৳499–1,999 via bKash/Nagad). Currently in development in a private repo — bring-your-own-key (BYOK) support is complete and the landing page was rebuilt as a scroll-animated experience in December 2026.",
    note: "Private repo · in development",
    stats: [
      { value: "60/60", label: "Tests passing (landing build)" },
      { value: "BN + EN", label: "Interview languages" },
      { value: "BYOK", label: "Bring your own API key" },
      { value: "৳499–1,999", label: "Planned pricing (bKash/Nagad)" },
    ],
    chapters: [
      {
        heading: "The problem",
        paragraphs: [
          "Interview practice tools are built for English-first, card-paying markets. Bangladeshi candidates think and answer in Bangla and English mixed, and pay with bKash or Nagad — MockMate is built for that reality instead of translating a foreign product.",
        ],
      },
      {
        heading: "My role",
        paragraphs: [
          "Solo product build: interview flow, BYOK integration, payments planning and the marketing landing page.",
        ],
      },
      {
        heading: "Key decisions",
        list: [
          "Bangla + English interviews as a first-class feature, not a translation layer.",
          "BYOK (bring your own key) so heavy users can run on their own API quota instead of a shared pool.",
          "Local pricing and local payment rails (bKash/Nagad) planned from the start.",
          "A quality gate before launch: the product ships only after it passes its own mock-interview quality bar.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "BYOK is complete, the scroll-animated landing page builds clean with 60/60 tests passing, and launch waits on final design approval, a public payment number and the quality gate. No public link yet — this page will carry it when it ships.",
        ],
      },
    ],
  },
};
