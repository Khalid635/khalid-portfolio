// GET /api/projects — read-only portfolio projects for agents/tools.
// Cached at the edge, rate-limited per IP. No secrets, no writes.
import { rateLimited } from "./_lib.js";

const PROJECTS = [
  { id: "dovira", title: "DOVIRA", kind: "Open-source AI download manager", stack: ["Electron", "React", "TypeScript", "aria2", "yt-dlp", "FFmpeg"], metrics: { tests: 689, version: "2.0.0", platforms: ["Windows", "Linux", "macOS"] }, liveUrl: "https://getdovira.vercel.app", repoUrl: "https://github.com/Khalid635/dovira", caseStudy: "/case-study-dovira" },
  { id: "rung", title: "Rung", kind: "Codeforces practice planner with ML predictor", stack: ["React 19", "FastAPI", "PostgreSQL", "scikit-learn", "Gemini"], metrics: { tests: 284, randomForestAuc: 0.773 }, liveUrl: "https://rung-cp.vercel.app", repoUrl: "https://github.com/Khalid635/rung", caseStudy: "/case-study-rung" },
  { id: "devatlas", title: "DevAtlas", kind: "Project-monitoring dashboard", stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Recharts"], metrics: { tests: 141, batches: 8, projectsMonitored: 10 }, repoUrl: "https://github.com/Khalid635/devatlas", caseStudy: "/case-study-devatlas", note: "Runs locally" },
  { id: "hisab-ai", title: "Hisab AI", kind: "AI receipt scanner and expense manager", stack: ["FastAPI", "React 19", "SQLite", "Gemini", "JWT"], metrics: { backendTests: 67 }, note: "Private repo" },
  { id: "swift-logistics", title: "Swift Logistics", kind: "Parcel booking and tracking platform", stack: ["React 19", "FastAPI", "PostgreSQL", "JWT"], liveUrl: "https://swift-logistics-frontend.vercel.app/", repoUrl: "https://github.com/Khalid635/Swift-logistics", caseStudy: "/case-study-swift-logistics" },
  { id: "mockmate", title: "MockMate", kind: "AI mock interviews for Bangladesh (in development)", stack: [], metrics: { tests: 60 }, caseStudy: "/case-study-mockmate", note: "Private repo, in development" },
];

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "method_not_allowed" }));
  }
  if (rateLimited(req, "api-projects", 60, 60_000)) {
    res.status(429).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "rate_limited" }));
  }
  res.status(200)
    .setHeader("Content-Type", "application/json")
    .setHeader("Cache-Control", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
  return res.end(JSON.stringify({ owner: "Khalid Bin Masud", updated: "2026-12", projects: PROJECTS }));
}
