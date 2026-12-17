import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { cleanText, json, methodGuard, rateLimited } from "./_lib.js";

// POST /api/tts { text } -> audio/mpeg
// Microsoft Edge neural voice (en-US-AriaNeural) via the free Read Aloud
// service — human-like, no API key, no paid credits. Server-side only.
export default async function handler(req, res) {
  if (!methodGuard(req, res)) return;
  if (rateLimited(req, "tts", 20, 60_000)) {
    return json(res, 429, { error: "rate_limited" });
  }
  // Strip anything that could break out of the SSML template.
  const text = cleanText(req.body?.text, 420).replace(/[<>&"']/g, " ");
  if (!text) return json(res, 400, { error: "text_required" });

  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(
      process.env.TTS_VOICE || "en-US-AriaNeural",
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3,
    );
    const { audioStream } = tts.toStream(text);
    const chunks = [];
    let total = 0;
    for await (const chunk of audioStream) {
      total += chunk.length;
      if (total > 2 * 1024 * 1024) throw new Error("audio_too_large");
      chunks.push(chunk);
    }
    const audio = Buffer.concat(chunks);
    if (audio.length === 0) throw new Error("empty_audio");
    res.status(200);
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "no-store");
    res.end(audio);
  } catch {
    return json(res, 503, { error: "tts_unavailable" });
  }
}
