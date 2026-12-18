// Prerender: render each route to static HTML at build time so crawlers
// (Google, ChatGPT, Gemini) read full text without executing JS.
// Client hydrates the same markup — design/animations unchanged.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { render } = await import(join(root, "dist-ssr/entry-server.js"));
const template = readFileSync(join(root, "dist/index.html"), "utf8");
const SITE = "https://khalid-portfolio-lac.vercel.app";

const FAQ = [
  ["Who is Khalid Bin Masud?", "Khalid Bin Masud is a Computer Science & Engineering student at Presidency University, Dhaka (B.Sc. 2025-2029), and a full-stack developer growing into AI/ML. He builds with React, FastAPI and Python and ships real products, including the open-source DOVIRA download manager."],
  ["What has Khalid Bin Masud built?", "Four projects: DOVIRA, an open-source AI download manager (v2.0.0, 689 tests, live at getdovira.vercel.app); Rung, a Codeforces practice planner with an ML solvability predictor (Random Forest AUC 0.773, 284 tests, live at rung-cp.vercel.app); DevAtlas, a project-monitoring dashboard (141 tests, backend paused till January 2027); and Hisab AI, an AI receipt scanner for Bangladeshi SMEs (67 backend tests, private repo). Together they carry 1,181 automated tests (December 2026)."],
  ["What are Khalid Bin Masud's skills?", "Languages: Python, Java, C, C++, JavaScript and TypeScript. Frontend: React 19, Tailwind CSS and Vite. Backend: FastAPI, SQLAlchemy, JWT auth and REST APIs. Databases: PostgreSQL and SQLite. AI/ML: scikit-learn, pandas and Gemini APIs. Deployment: Vercel, Render and Netlify."],
  ["Is Khalid Bin Masud open to internships?", "Yes. As of December 2026 he is open to internships in Dhaka or remote, alongside his CSE studies at Presidency University. The fastest way to reach him is email at khalidmasud22@gmail.com."],
  ["How can I contact Khalid Bin Masud?", "Email khalidmasud22@gmail.com, or find him on GitHub (github.com/Khalid635), LinkedIn (linkedin.com/in/khalid-bin-masud) and Codeforces (Khalid_Bin_Masud). His resume is downloadable from this portfolio."],
  ["Where is Khalid Bin Masud based?", "Dhaka, Bangladesh (Asia/Dhaka timezone). He works remotely with tools and teams anywhere."],
];
const faqLd = JSON.stringify({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const ROUTES = [
  { path: "/", file: "index.html", title: null, desc: null, faq: true },
  { path: "/case-study-dovira", file: "case-study-dovira.html",
    title: "DOVIRA Case Study — Khalid Bin Masud",
    desc: "How Khalid Bin Masud built DOVIRA, an open-source AI download manager (Electron, React, TypeScript, aria2): v2.0.0 on Windows/Linux/macOS, 689 automated tests, English+Bangla AI assistant." },
  { path: "/case-study-rung", file: "case-study-rung.html",
    title: "Rung Case Study — Khalid Bin Masud",
    desc: "How Khalid Bin Masud built Rung, a Codeforces practice planner with a Random Forest ML solvability predictor (AUC 0.773): React 19, FastAPI, PostgreSQL, 284 tests, live at rung-cp.vercel.app." },
  { path: "/case-study-devatlas", file: "case-study-devatlas.html",
    title: "DevAtlas Case Study — Khalid Bin Masud",
    desc: "How Khalid Bin Masud built DevAtlas, a project-monitoring dashboard watching 10 projects (React, TypeScript, FastAPI, PostgreSQL): 141 tests, backend paused till January 2027." },
  { path: "/404", file: "404.html", title: "404 — Khalid Bin Masud", desc: "Page not found on Khalid Bin Masud's portfolio." },
];

for (const r of ROUTES) {
  const appHtml = render(r.path);
  if (!appHtml || appHtml.length < 1000) throw new Error(`prerender empty for ${r.path}`);
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (r.title) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${r.title}</title>`);
    html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${r.title}$2`);
    html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${r.title}$2`);
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${r.desc}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${r.desc}$2`);
    html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${r.desc}$2`);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${r.path}$2`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${r.path}$2`);
  }
  if (r.faq) html = html.replace("</head>", `<script type="application/ld+json">${faqLd}</script>\n  </head>`);
  const out = join(root, "dist", r.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${r.path} -> dist/${r.file} (${html.length} bytes)`);
}

// llms-full.txt: complete plain-text extraction of every prerendered
// route, so AI readers that fail on HTML can read the full content.
function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<noscript>[\s\S]*?<\/noscript>/g, " ")
    .replace(/<\/(p|h1|h2|h3|li|section|article|div|main|header|footer)>/g, "\n")
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}
const fullParts = [
  "# Khalid Bin Masud — Full-Stack Developer & AI/ML Engineer (full text)",
  "Source: https://khalid-portfolio-lac.vercel.app/ — generated at build time from the prerendered pages.",
];
for (const r of ROUTES) {
  if (r.path === "/404") continue;
  const html = readFileSync(join(root, "dist", r.file), "utf8");
  fullParts.push(`\n\n===== ${SITE}${r.path} =====\n\n${htmlToText(html)}`);
}
writeFileSync(join(root, "dist", "llms-full.txt"), fullParts.join("\n") + "\n");
console.log(`llms-full.txt written (${fullParts.join("\n").length} chars)`);
