// GET /api/availability — read-only availability + contact. Cached, rate-limited.
import { rateLimited } from "./_lib.js";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "method_not_allowed" }));
  }
  if (rateLimited(req, "api-availability", 60, 60_000)) {
    res.status(429).setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ error: "rate_limited" }));
  }
  res.status(200)
    .setHeader("Content-Type", "application/json")
    .setHeader("Cache-Control", "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400");
  return res.end(JSON.stringify({
    name: "Khalid Bin Masud",
    role: "Full-Stack Developer, CSE student (Presidency University, Dhaka, B.Sc. 2025-2029)",
    location: "Dhaka, Bangladesh",
    timezone: "Asia/Dhaka",
    openTo: ["internships", "project collaboration"],
    contact: {
      email: "khalidmasud22@gmail.com",
      github: "https://github.com/Khalid635",
      linkedin: "https://www.linkedin.com/in/khalid-bin-masud/",
      codeforces: "https://codeforces.com/profile/Khalid_Bin_Masud",
    },
    updated: "2026-12",
  }));
}
