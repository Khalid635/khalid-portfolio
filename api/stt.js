import { json, methodGuard, originGuard, rateLimited } from "./_lib.js";

// POST /api/stt { audio: base64, mime } -> { text }
// Groq Whisper free tier. Client caps recording at 30s; server caps size.
const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/wav", "audio/x-wav"];

export default async function handler(req, res) {
  // GET probe: lets the client pick Groq Whisper vs free browser speech
  // recognition without recording first. Reveals only a boolean.
  if (req.method === "GET") {
    return json(res, 200, { configured: Boolean(process.env.GROQ_API_KEY) });
  }
  if (!methodGuard(req, res)) return;
  if (!originGuard(req, res)) return;
  if (rateLimited(req, "stt", 10, 60_000)) {
    return json(res, 429, { error: "rate_limited" });
  }
  const key = process.env.GROQ_API_KEY;
  if (!key) return json(res, 503, { error: "ai_not_configured" });

  const mime = String(req.body?.mime || "").split(";")[0].trim().toLowerCase();
  const audio = typeof req.body?.audio === "string" ? req.body.audio : "";
  if (!audio || !ALLOWED.includes(mime)) {
    return json(res, 400, { error: "audio_required" });
  }
  const buf = Buffer.from(audio, "base64");
  if (buf.length === 0 || buf.length > MAX_BYTES) {
    return json(res, 413, { error: "audio_too_large" });
  }
  const ext = mime.includes("mp4") ? "mp4" : mime.includes("mpeg") ? "mp3" : mime.includes("wav") ? "wav" : mime.includes("ogg") ? "ogg" : "webm";

  try {
    const form = new FormData();
    form.append("file", new Blob([buf], { type: mime }), `voice.${ext}`);
    form.append("model", process.env.GROQ_STT_MODEL || "whisper-large-v3-turbo");
    form.append("response_format", "json");
    const language = ["bn", "en"].includes(req.body?.language) ? req.body.language : null;
    if (language) form.append("language", language);
    // Vocabulary prompt: names Whisper otherwise mangles.
    form.append(
      "prompt",
      "Khalid Bin Masud, DOVIRA, Rung, DevAtlas, Hisab AI, FastAPI, Codeforces, Presidency University, Phitron, internship, portfolio.",
    );
    form.append("temperature", "0");
    const upstream = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}` },
      body: form,
      signal: AbortSignal.timeout(30_000),
    });
    if (!upstream.ok) return json(res, 503, { error: "stt_unavailable" });
    const data = await upstream.json();
    const text = typeof data?.text === "string" ? data.text.trim().slice(0, 500) : "";
    return json(res, 200, { text });
  } catch {
    return json(res, 503, { error: "stt_unavailable" });
  }
}
