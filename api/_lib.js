// Shared helpers for the portfolio assistant API (Vercel serverless functions).
// Free tier only: Groq (chat + Whisper) and Microsoft Edge neural TTS.
// No secrets in code — GROQ_API_KEY comes from the hosting env.

const buckets = new Map();

/** Simple per-IP fixed-window rate limit (per warm instance). */
export function rateLimited(req, key, limit, windowMs) {
  // Prefer Vercel's trusted client-IP headers; x-forwarded-for is
  // client-spoofable and would let attackers rotate rate-limit buckets.
  const ip =
    req.headers["x-real-ip"] ||
    (req.headers["x-vercel-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  const id = `${key}:${ip}`;
  const now = Date.now();
  const bucket = buckets.get(id);
  if (!bucket || now - bucket.start > windowMs) {
    buckets.set(id, { start: now, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}

export function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export function methodGuard(req, res) {
  if (req.method !== "POST") {
    json(res, 405, { error: "method_not_allowed" });
    return false;
  }
  return true;
}

export function cleanText(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

/** Facts the assistant may use. Mirrors src/data/portfolio.ts — keep in sync. */
export const FACTS = `
Khalid Bin Masud — CSE student at Presidency University, Dhaka (B.Sc. 2025-2029), full-stack developer growing into AI/ML. Open to internships (Dhaka / remote) and project collaboration.
Contact: email khalidmasud22@gmail.com, GitHub github.com/Khalid635, LinkedIn linkedin.com/in/khalid-bin-masud, Codeforces Khalid_Bin_Masud.
Stats: 4 projects, 2 live sites, DevAtlas backend paused till Jan 2027, 1,181 automated tests, Phitron CGPA 4.0 (Programming & Problem Solving track). Now on Phitron AI/ML Batch 3, daily DSA practice.
Projects:
1. DOVIRA — open-source AI download manager, v2.0.0 live on Windows/Linux/macOS, Electron+React+TypeScript, aria2/yt-dlp/FFmpeg, AI Assistant in English and Bangla, 689 tests, live at getdovira.vercel.app, repo github.com/Khalid635/dovira.
2. Rung — Codeforces practice planner, weak-topic analysis, smart recommendations, spaced revision, ML solvability predictor (Random Forest AUC 0.773), React 19+FastAPI+PostgreSQL, 284 tests, live at rung-cp.vercel.app.
3. DevAtlas — project-monitoring dashboard watching 10 projects, status/uptime/incidents/deploys, React+TypeScript+FastAPI, 141 tests, backend paused till Jan 2027, repo github.com/Khalid635/devatlas.
4. Hisab AI — AI receipt scanner and expense manager for Bangladeshi SMEs and freelancers, Gemini vision, FastAPI+React 19+SQLite, 67 backend tests, private repo.
Skills: Languages Python, Java, C, C++, JavaScript. Frontend React 19, Tailwind CSS, Bootstrap 5, HTML/CSS, Axios, Vite. Backend FastAPI, SQLAlchemy, Pydantic, JWT Auth, REST APIs. Databases PostgreSQL, SQLite. Deployment Vercel, Render, Netlify, GitHub Pages. Tools Git, GitHub, Postman, VS Code, Docker basics.
`.trim();

/** Deterministic, allowlisted actions based on the question — never model-chosen URLs. */
export function actionsFor(question) {
  const q = question.toLowerCase();
  const actions = [];
  if (q.includes("dovira")) {
    actions.push({ label: "DOVIRA live site", href: "https://getdovira.vercel.app" });
    actions.push({ label: "Case study", href: "/case-study-dovira" });
  } else if (q.includes("rung")) {
    actions.push({ label: "Rung live app", href: "https://rung-cp.vercel.app" });
    actions.push({ label: "Case study", href: "/case-study-rung" });
  } else if (/(project|built|shipped|work|app)/.test(q)) {
    actions.push({ label: "Browse projects", section: "projects" });
  } else if (/(skill|tech|stack|language)/.test(q)) {
    actions.push({ label: "See skills", section: "skills" });
  } else if (/(intern|hire|job|contact|email|reach)/.test(q)) {
    actions.push({ label: "Email Khalid", href: "https://mail.google.com/mail/?view=cm&fs=1&to=khalidmasud22%40gmail.com" });
    actions.push({ label: "LinkedIn", href: "https://www.linkedin.com/in/khalid-bin-masud/" });
  }
  return actions;
}

/** Block cross-site POST abuse (quota burn / CSRF-style) on assistant APIs.
 * Browsers always send Origin on POST; same-origin and non-browser
 * same-host calls pass, foreign origins are rejected. */
export function originGuard(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    if (new URL(origin).host === req.headers.host) return true;
  } catch { /* malformed origin -> reject below */ }
  json(res, 403, { error: "forbidden_origin" });
  return false;
}
