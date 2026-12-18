/* All copy is ported verbatim from the static site (legacy/index.html,
   legacy/case-study-dovira.html). No projects, numbers or links were invented. */

export const SITE = {
  name: "Khalid Bin Masud",
  title: "Khalid Bin Masud — Full-Stack Developer & AI/ML Engineer",
  email: "khalidmasud22@gmail.com",
  github: "https://github.com/Khalid635",
  githubHandle: "github.com/Khalid635",
  linkedin: "https://www.linkedin.com/in/khalid-bin-masud/",
  codeforces: "https://codeforces.com/profile/Khalid_Bin_Masud",
  codeforcesHandle: "Khalid_Bin_Masud",
  previousPortfolio: "https://khalidbinmasud-portfolio.netlify.app/",
  liveUrl: "https://khalid-portfolio-lac.vercel.app/",
} as const;

/** Gmail compose link (browser) instead of a mailto link, which opens the OS
 *  default mail app (Outlook on Windows) that many visitors don't have. */
export function gmailCompose(email: string, subject?: string): string {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  return subject ? `${base}&su=${encodeURIComponent(subject)}` : base;
}

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "activity", label: "Activity" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const TYPED_PHRASES = [
  "REST APIs with JWT & PostgreSQL",
  "real products — live on the internet",
  "DSA solutions in C++, every week",
  "AI / ML with Python, step by step",
  "backends that hold up in production",
] as const;

export const TERMINAL_COMMANDS: Record<string, string> = {
  help:
    "Available commands:\n  help      — show this list\n  whoami    — who is Khalid?\n  skills    — languages, frontend, backend, databases\n  projects  — the 5 shipped projects\n  contact   — email and profiles\n  clear     — clear the terminal",
  whoami:
    "Khalid Bin Masud — CSE student at Presidency University, Dhaka.\nFull-stack developer. Learning by shipping, now going deeper into AI/ML.",
  skills:
    "Languages:  Python, Java, C, C++, JavaScript\nFrontend:   React 19, Tailwind CSS, Bootstrap 5, HTML/CSS, Axios, Vite\nBackend:    FastAPI, SQLAlchemy, Pydantic, JWT Auth, REST APIs\nDatabases:  PostgreSQL, SQLite\nDeployment: Vercel, Render, Netlify, GitHub Pages",
  projects:
    "1. DOVIRA — open-source AI download manager (live: getdovira.vercel.app)\n2. Rung — Codeforces practice planner (live: rung-cp.vercel.app)\n3. MockMate — AI mock interviews, BN+EN (private, in development)\n4. DevAtlas — project-monitoring dashboard (backend paused till Jan 2027)\n5. Swift Logistics — parcel booking & tracking (frontend live, backend paused till Jan 2027)\n+ Hisab AI, n8n automation, Expense Tracker API, Movie Collection API in the archive",
  contact:
    "Email:      khalidmasud22@gmail.com\nGitHub:     github.com/Khalid635\nLinkedIn:   linkedin.com/in/khalid-bin-masud\nCodeforces: codeforces.com/profile/Khalid_Bin_Masud",
};

export const STATS = [
  { value: 9, label: "Projects built", sub: "Full-stack, AI & automation — end to end" },
  { value: 2, label: "Live sites", sub: "DOVIRA & Rung (2 backends paused)" },
  { value: 1181, label: "Automated tests", sub: "DOVIRA 689 · Rung 284 · DevAtlas 141 · Hisab 67" },
  { value: "4.0", label: "Phitron CGPA", sub: "Programming & Problem Solving track" },
] as const;

export const MARQUEE_ITEMS = [
  "Python",
  "FastAPI",
  "React",
  "PostgreSQL",
  "Tailwind CSS",
  "JavaScript",
  "C++",
  "SQLAlchemy",
  "JWT Auth",
  "REST APIs",
  "Git & GitHub",
  "Docker",
] as const;

export type ProjectCategory = "ai" | "live" | "opensource";

export type Project = {
  id: string;
  title: string;
  kind: string;
  description: string;
  features: string[];
  stack: string[];
  image: string | null;
  imageAlt: string;
  mediaTag: string;
  metrics?: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  caseStudy?: boolean;
  note?: string;
  status: "live" | "paused" | "private" | "local" | "in-development" | "open-source";
  statusLabel: string;
  videoUrl?: string;
  demoLogin?: { user: string; pass: string };
  categories: ProjectCategory[];
  alt?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "dovira",
    title: "DOVIRA",
    kind: "Full Stack · Open Source",
    description:
      "Open-source AI download manager, v2.0.0 live on Windows, Linux and macOS — “Download Smarter. Go Further.” Download videos and audio with quality choice, audio-only MP3, a floating Download button, and an AI Assistant that takes English and Bangla commands. Free, no ads, no tracking.",
    features: [
      "aria2 engine with adaptive connections, resume, mirrors, DHT magnet — IDM-class speed, open source",
      "Extension media sniffing, torrent file selection, swarm view in the drawer",
      "Signature layer: data-cost in taka, night budget, GitHub publisher hash verification",
      "AI Assistant takes English & Bangla commands; self-healing yt-dlp updates",
    ],
    stack: ["Electron", "React", "TypeScript", "aria2", "yt-dlp", "FFmpeg"],
    image: "/images/dovira-app.png",
    imageAlt: "DOVIRA app — compact download list with chunk-map progress, categories and live speed",
    mediaTag: "Open source · Free",
    metrics: ["v2.0.0 · 3 platforms", "689 automated tests", "1 external contributor", "Bangla + English UI"],
    liveUrl: "https://getdovira.vercel.app",
    liveLabel: "Live site",
    repoUrl: "https://github.com/Khalid635/dovira",
    caseStudy: true,
    status: "live", statusLabel: "Live",
    categories: ["ai", "live", "opensource"],
  },
  {
    id: "rung",
    title: "Rung",
    kind: "Full Stack · AI",
    description:
      "Codeforces practice planner — turns your submissions into a daily plan: which topic is weak, which problem to solve today, and what to revise. Weak-topic analysis, smart recommendations, spaced revision, and an ML solvability predictor.",
    features: [
      "Weak-topic analysis and smart daily recommendations",
      "AI hint ladder and contest post-mortem (Gemini)",
      "Spaced revision (1/3/7/14/30 days) with Again/Hard/Good/Easy grading",
    ],
    stack: ["React 19", "FastAPI", "PostgreSQL", "scikit-learn", "Gemini"],
    image: "/images/rung-dashboard.png",
    imageAlt: "Rung dashboard \u2014 weak topics, today's recommendations and the revision queue",
    mediaTag: "Live app · AI",
    metrics: ["17 batches shipped", "284 tests (253 backend + 31 frontend)", "Random Forest AUC 0.773", "RLS on 22 tables"],
    liveUrl: "https://rung-cp.vercel.app",
    liveLabel: "Live app",
    repoUrl: "https://github.com/Khalid635/rung",
    caseStudy: true,
    status: "live", statusLabel: "Live",
    categories: ["ai", "live"],
    alt: true,
  },
  {
    id: "devatlas",
    title: "DevAtlas",
    kind: "Full Stack · Monitoring",
    description:
      "Project-monitoring dashboard that watches my 10 projects (screenshot from an earlier 15-project setup) around the clock — live status, response graphs, incidents, deploys and commits in one place, plus a local agent that reports laptop services honestly (\"Laptop off\", not a false alarm).",
    features: [
      "Status engine: polling with cold-start retry, 90-day uptime strips, slow-threshold alerts",
      "Detail pages: response graphs (24h/7d/30d), incident history, GitHub commit sync",
      "Local agent: token-authenticated reports for laptop services, stale-agent detection",
      "Activity feed: 635 real events backfilled from checks, deploys and incidents",
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Recharts"],
    image: "/images/devatlas.png",
    imageAlt: "DevAtlas overview — project status cards, uptime strips and response charts",
    mediaTag: "Dashboard · Open source",
    metrics: ["8 batches", "141 tests", "10 projects monitored", "Lighthouse 93/100/100"],
    repoUrl: "https://github.com/Khalid635/devatlas",
    caseStudy: true,
    note: "Backend paused — free tier resets Jan 2027",
    status: "paused", statusLabel: "Backend paused · Jan 2027", videoUrl: "#showreel",
    categories: ["opensource"],
  },
  {
    id: "hisab-ai",
    title: "Hisab AI",
    kind: "Full Stack · AI",
    description:
      "AI receipt scanner and expense manager for Bangladeshi SMEs and freelancers — Gemini vision reads receipts, then expenses, categories, a dashboard and CSV export keep the books tidy.",
    features: [
      "Gemini vision extracts data from receipts",
      "Expenses CRUD, categories, dashboard, CSV export",
      "Built for Bangladeshi SMEs & freelancers",
    ],
    stack: ["FastAPI", "React 19", "SQLite", "Gemini", "JWT"],
    image: "/images/hisab-ai.png",
    imageAlt:
      "Hisab AI landing page — 'Your business hisab, done by AI' with the receipt-to-expense flow",
    mediaTag: "Landing page",
    metrics: ["67 backend tests", "200 scans/month quota", "SteadFast · Pathao · RedX read-only"],
    note: "Private repo",
    status: "private", statusLabel: "Private repo",
    categories: ["ai"],
    alt: true,
  },
  {
    id: "swift-logistics",
    title: "Swift Logistics",
    kind: "Full Stack · Demo (backend paused)",
    description:
      "Parcel booking & tracking platform — admins approve users, staff manage parcels, anyone can track by ID.",
    features: [
      "Role-based access with JWT auth & bcrypt",
      "4-stage timeline: Pending → Delivered",
      "District → Upazila → Thana hierarchy, CSV export",
    ],
    stack: ["React 19", "FastAPI", "PostgreSQL", "JWT"],
    image: "/images/asset-2.png",
    imageAlt:
      "Swift Logistics admin panel in full — parcel counts and the complete add-a-new-parcel form",
    mediaTag: "Featured · Backend paused",
    metrics: ["Frontend on Vercel", "Backend paused — resets Jan 2027", "Neon PostgreSQL", "4-stage parcel timeline"],
    liveUrl: "https://swift-logistics-frontend.vercel.app/",
    liveLabel: "Frontend (backend paused)",
    status: "paused", statusLabel: "Backend paused · Jan 2027", videoUrl: "#showreel",
    repoUrl: "https://github.com/Khalid635/Swift-logistics",
    caseStudy: true,
    demoLogin: { user: "user@swiftlogistics.com", pass: "user12345" },
    categories: ["live"],
  },
  {
    id: "mockmate",
    title: "MockMate",
    kind: "AI Product · In development",
    description:
      "AI mock-interview product for Bangladeshi job seekers — practice interviews in Bangla and English, bring-your-own-key (BYOK) support complete, planned local pricing ৳499–1,999 via bKash/Nagad. Private repo, not launched yet — no public link until it passes its quality gate.",
    features: [
      "Bangla + English interviews as a first-class feature",
      "BYOK: encrypted own-key storage, masked last-4, one-click delete",
      "Scroll-animated landing page rebuilt December 2026",
    ],
    stack: ["React", "FastAPI", "Gemini", "PostgreSQL"],
    image: null,
    imageAlt: "MockMate — AI mock interviews in Bangla and English (in development)",
    mediaTag: "AI · In development",
    metrics: ["60 backend tests", "BYOK complete", "৳499–1,999 planned"],
    caseStudy: true,
    note: "Private repo · in development",
    status: "in-development", statusLabel: "In development",
    categories: ["ai"],
    alt: true,
  },
  {
    id: "n8n-automation",
    title: "n8n E-commerce Automation",
    kind: "Automation · Client workflow",
    description:
      "Self-hosted n8n automation for a Bangladeshi jewelry shop: order intake, WhatsApp confirmations, PDF invoices, owner summaries and COD follow-up reminders — five workflows, four active, running locally with a WhatsApp CRM.",
    features: [
      "Order intake → save → WhatsApp confirmation → PDF invoice → owner notify",
      "Daily owner summary and COD pending-order reminders",
      "WhatsApp CRM with order-status bridge",
    ],
    stack: ["n8n", "WhatsApp API", "Supabase", "Webhooks"],
    image: null,
    imageAlt: "n8n e-commerce automation workflows",
    mediaTag: "Automation · Local",
    metrics: ["5 workflows · 4 active", "Order-to-invoice automated"],
    note: "Runs locally for client",
    status: "local", statusLabel: "Runs locally",
    categories: ["ai"],
  },
  {
    id: "expense-tracker-api",
    title: "Expense Tracker API",
    kind: "Backend · REST API",
    description:
      "REST API for tracking personal expenses — an early backend build (September 2026) that taught me API design, auth and database modelling before the bigger platforms.",
    features: ["Expense CRUD with categories", "JWT-secured endpoints"],
    stack: ["FastAPI", "Python", "PostgreSQL"],
    image: null,
    imageAlt: "Expense Tracker API",
    mediaTag: "API · Open source",
    repoUrl: "https://github.com/Khalid635/expense-tracker-api",
    status: "open-source", statusLabel: "Open source",
    categories: ["opensource"],
    alt: true,
  },
  {
    id: "movie-collection-api",
    title: "Movie Collection API",
    kind: "Backend · REST API",
    description:
      "REST API for managing a personal movie collection — an early backend build (August 2026), part of the path from console programs to production APIs.",
    features: ["Movie collection CRUD", "RESTful design with validation"],
    stack: ["FastAPI", "Python", "SQLite"],
    image: null,
    imageAlt: "Movie Collection API",
    mediaTag: "API · Open source",
    repoUrl: "https://github.com/Khalid635/Movie-Collection-API",
    status: "open-source", statusLabel: "Open source",
    categories: ["opensource"],
  },
];

export const SKILL_GROUPS = [
  { n: "01", title: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript"] },
  {
    n: "02",
    title: "Frontend",
    items: ["React 19", "Tailwind CSS", "Bootstrap 5", "HTML / CSS", "Axios", "Vite"],
  },
  {
    n: "03",
    title: "Backend",
    items: ["FastAPI", "SQLAlchemy", "Pydantic", "JWT Auth", "REST APIs", "yt-dlp · FFmpeg"],
  },
  {
    n: "04",
    title: "AI / ML",
    items: ["Python ML", "pandas", "scikit-learn", "Random Forest (AUC 0.773)", "Gemini API", "Kaggle"],
  },
  { n: "05", title: "Databases", items: ["PostgreSQL", "SQLite"] },
  {
    n: "06",
    title: "Deployment",
    items: ["Vercel", "Render", "Netlify", "GitHub Pages"],
  },
  { n: "07", title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Docker (basics)"] },
] as const;

export const JOURNEY = [
  {
    when: "2025",
    title: "Started B.Sc. in CSE — Presidency University",
    text: "Began the degree in Dhaka and, in parallel, Phitron's Programming & Problem Solving track: C, C++, then Data Structures & Algorithms.",
  },
  {
    when: "2025 — 2026",
    title: "Phitron track completed — CGPA 4.0",
    text: "Finished the first two semesters with a perfect CGPA, then moved from console programs to the web: Python, FastAPI and React.",
  },
  {
    when: "2026",
    title: "Projects built & shipped",
    text: "DOVIRA and Rung are live. Swift Logistics and DevAtlas frontends are up with backends paused until the free tier resets in January 2027 — labelled honestly on every card. MockMate is in development.",
  },
  {
    when: "NOW — LATE 2026",
    title: "AI/ML path + daily DSA",
    text: "Studying AI Programming with Python on Phitron's AI/ML Batch 3, practising on Kaggle's free GPUs, keeping the Codeforces streak alive — and looking for internship opportunities.",
    now: true,
  },
  {
    when: "NEXT",
    title: "Internships & bigger products",
    text: "Real team experience, production code reviews, and ML features inside real products — the bridge from student projects to professional engineering.",
  },
] as const;

export const GOAL_POINTS = [
  "Master DSA & core CS fundamentals",
  "Ship full-stack products end to end",
  "Grow into AI/ML engineering",
  "Contribute, collaborate, learn in public",
] as const;

export const CASE_STUDY = {
  tag: "Case study — DOVIRA",
  title: "DOVIRA — an AI download manager, built in the open.",
  intro:
    "“Download Smarter. Go Further.” A free, open-source desktop app that downloads video and audio with quality choice, an AI Assistant, and no ads, no tracking, no paywall. Built in November 2026 and developed in public on GitHub — 16 releases so far. Version 2.0.0 shipped on 7 December 2026 — six upgrade rounds, a Study pack, one-click downloads from Facebook, Instagram, YouTube, TikTok and X, and verified Windows, macOS and Linux builds.",
  liveUrl: "https://getdovira.vercel.app",
  repoUrl: "https://github.com/Khalid635/dovira",
  launchPost:
    "https://www.linkedin.com/feed/update/urn:li:share:7535641566175174656/",
  stats: [
    { value: "v2.0.0", label: "Latest release" },
    { value: "16", label: "Releases" },
    { value: "98", label: "Commits" },
    { value: "689", label: "Automated tests passing" },
    { value: "8/8", label: "Playwright E2E tests" },
    { value: "3", label: "Platforms — Win · Linux · macOS" },
  ],
  blocks: [
    {
      heading: "The problem",
      paragraphs: [
        "Most download managers are closed-source, paid, Windows-only, or abandoned. The open ones are often single-platform or unmaintained. I wanted one that is free, open, cross-platform — and smart: it should understand what I ask for in plain English or Bangla, and keep working when video sites change.",
      ],
    },
    {
      heading: "What it does",
      list: [
        "Downloads video and audio with quality choice, or audio-only MP3",
        "A floating Download button in the browser, plus a browser extension that pairs with the app",
        "An AI Assistant that takes commands in English and Bangla",
        "Playlist and channel downloads, with a fallback when a direct download fails",
        "Self-healing engine updates — when YouTube breaks, the app updates yt-dlp itself and retries",
        "Auto-start with Windows, a progress window, and download history",
        "New in v2.0.0: a Study pack, one-click video downloads from Facebook, Instagram, YouTube, TikTok and X, data-cost budgets, a LAN cache, and native Windows, macOS and Linux builds",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "Electron + React + TypeScript + Tailwind, with electron-vite, Zustand for state and SQLite for history. The download engines are yt-dlp, aria2 and FFmpeg, bundled with the app. A small local API runs on the machine so the browser extension can talk to the app securely, with a Bearer token. The AI is rule-based first — an optional local model stays off by default, so the app works with no setup and no account.",
      ],
    },
    {
      heading: "Hard bugs I fixed",
      list: [
        "YouTube broke overnight. Video sites change constantly — I added a startup auto-update for yt-dlp plus a self-heal that updates the engine and retries the download once.",
        "A real bug caught by tests. My Playwright E2E suite found the download code requesting 32 connections when aria2 caps at 16 — fixed in the adaptive-network code.",
        "A dialog nobody could click. At 1280×800 the Add-download dialog's footer buttons were unreachable by mouse — fixed with a scrollable dialog, verified by a real click in the E2E suite.",
        "A corrupt cookies file. A bad cookies export used to break downloads — the app now validates the file and skips it safely instead of failing.",
      ],
    },
    {
      heading: "What is next",
      paragraphs: [
        "The v2.0 public launch, right after the final installer passes its last on-device tests (YouTube download, Facebook reel and feed one-click). The three platform builds are already verified — Linux smoke-tested, macOS checked in CI — but a real-Mac GUI test is still owed, and the Mac builds are unsigned for now (right-click, then Open). A launch video for the README follows. The code is MIT-licensed and every release, issue and fix is on GitHub.",
      ],
    },
  ],
} as const;
export const CASE_STUDY_RUNG = {
  tag: "Case study — Rung",
  title: "Rung — a Codeforces practice planner, built in the open.",
  intro:
    "A Codeforces practice planner that turns your submissions into a daily plan: which topic is weak, which problem to solve today, and what to revise. Weak-topic analysis, smart recommendations, spaced revision, and an ML solvability predictor — live since 27 November 2026.",
  liveUrl: "https://rung-cp.vercel.app",
  repoUrl: "https://github.com/Khalid635/rung",
  stats: [
    { value: "253", label: "Backend tests passing" },
    { value: "0.773", label: "Random Forest AUC (random split)" },
    { value: "0.683", label: "Honest forward AUC (by-time split)" },
    { value: "22", label: "Tables protected by RLS" },
    { value: "40", label: "RLS policies" },
    { value: "11", label: "Tables in the core schema" },
  ],
  blocks: [
    {
      heading: "The problem",
      paragraphs: [
        "Codeforces practice is unstructured. Submissions pile up, there is no sense of which topics are weak, and revision is ad-hoc — you re-solve what you already know and forget what you struggled with. Rung turns a submission history into a daily plan: which topic is weak, which problem to solve today, and what to revise.",
      ],
    },
    {
      heading: "What it does",
      list: [
        "Weak-topic analysis and smart daily recommendations, scored 0.35W + 0.30D + 0.20R + 0.15P",
        "Spaced revision on a 1/3/7/14/30-day ladder, graded Again / Hard / Good / Easy",
        "An ML solvability predictor (Random Forest) for every problem",
        "An AI hint ladder and contest post-mortem powered by Gemini, with per-user daily limits",
        "Live sync of Codeforces submissions over SSE, backed by a database job queue",
        "A PWA with offline support, public profiles, and friend compare",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "React 19 + FastAPI + PostgreSQL on Neon, deployed on Vercel (frontend) and Render (backend) on the free tier. Passwords use Argon2, auth is JWT access + refresh with revocation, tokens live in HttpOnly cookies with CSRF protection, and sensitive endpoints are rate-limited. Row-Level Security covers all 22 tables, and the ML model is a constrained Random Forest trained on attempt history.",
      ],
    },
    {
      heading: "Hard bugs I fixed",
      list: [
        "A live auth outage, 27 November 2026. A migration used SQLite syntax (email_verified = 1); Postgres rejected it, the startup migration failed silently, and health stayed 200 while every auth endpoint returned 500. Fixed the syntax and re-ran the migration — and the real lesson: verify deploys with DB-backed probes (register/login), never health-only checks.",
        "A wedged Codeforces client. One shared asyncio.Lock across event loops and threads deadlocked sync; fixed with a threading.Lock plus slot reservation.",
        "A deploy saga from a dependency swap. Removing python-jose silently dropped its transitive cryptography dependency and broke three deploys in a row — lesson: verify every dependency swap with a fresh venv install, never just the dev venv.",
      ],
    },
    {
      heading: "What is next",
      paragraphs: [
        "Model reselection: logistic regression beats the Random Forest on forward (by-time) evaluation, so it is the leading candidate as real rows grow. Then real-user testing, and the email-signup fix — verification emails need a custom domain before they can reach new users.",
      ],
    },
  ],
} as const;
