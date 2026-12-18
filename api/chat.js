import { FACTS, actionsFor, cleanText, json, methodGuard, originGuard, rateLimited } from "./_lib.js";

// POST /api/chat { message, history? } -> { reply, actions }
// Groq free tier. Without GROQ_API_KEY returns 503 and the client answers
// locally from portfolio data — the site never breaks.
export default async function handler(req, res) {
  if (!methodGuard(req, res)) return;
  if (!originGuard(req, res)) return;
  if (rateLimited(req, "chat", 20, 60_000)) {
    return json(res, 429, { error: "rate_limited" });
  }
  const message = cleanText(req.body?.message, 500);
  if (!message) return json(res, 400, { error: "message_required" });

  const key = process.env.GROQ_API_KEY;
  if (!key) return json(res, 503, { error: "ai_not_configured" });

  const history = Array.isArray(req.body?.history)
    ? req.body.history
        .slice(-6)
        .map((m) => ({
          role: m?.role === "assistant" ? "assistant" : "user",
          content: cleanText(m?.text, 600),
        }))
        .filter((m) => m.content)
    : [];

  try {
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        temperature: 0.3,
        max_tokens: 220,
        messages: [
          {
            role: "system",
            content:
              "You are the portfolio assistant for Khalid Bin Masud. Answer ONLY from the facts below. " +
              "Never invent skills, metrics, clients, prices or availability. Never quote prices, book meetings, " +
              "or promise replies — direct people to email. If asked something outside the facts, say you can only " +
              "answer about Khalid's projects, skills, studies and contact details. Keep replies under 90 words, " +
              "friendly and plain. Reply in the visitor's language (English or Bangla).\n\nFACTS:\n" +
              FACTS,
          },
          ...history,
          { role: "user", content: message },
        ],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!upstream.ok) return json(res, 503, { error: "ai_unavailable" });
    const data = await upstream.json();
    const reply = cleanText(data?.choices?.[0]?.message?.content, 900);
    if (!reply) return json(res, 503, { error: "ai_unavailable" });
    return json(res, 200, { reply, actions: actionsFor(message) });
  } catch {
    return json(res, 503, { error: "ai_unavailable" });
  }
}
