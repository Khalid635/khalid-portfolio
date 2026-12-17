// GET /api/skills — read-only skill groups. Cached, rate-limited.
import { rateLimited } from "./_lib.js";

const SKILLS = [
  { group: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript"] },
  { group: "Frontend", items: ["React 19", "Tailwind CSS", "Bootstrap 5", "HTML / CSS", "Axios", "Vite"] },
  { group: "Backend", items: ["FastAPI", "SQLAlchemy", "Pydantic", "JWT Auth", "REST APIs"] },
  { group: "Databases", items: ["PostgreSQL", "SQLite"] },
  { group: "Deployment", items: ["Vercel", "Render", "Netlify", "GitHub Pages"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Docker (basics)"] },
];

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "method_not_allowed" }));
  }
  if (rateLimited(req, "api-skills", 60, 60_000)) {
    res.status(429).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "rate_limited" }));
  }
  res.status(200)
    .setHeader("Content-Type", "application/json")
    .setHeader("Cache-Control", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
  return res.end(JSON.stringify({ owner: "Khalid Bin Masud", updated: "2026-12", skills: SKILLS }));
}
