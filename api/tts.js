import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { cleanText, json, methodGuard, originGuard, rateLimited } from "./_lib.js";

// POST /api/tts { text, lang?: "en"|"bn" } -> audio/mpeg
// Microsoft Edge neural voices (en-US-AriaNeural / bn-BD-PradeepNeural)
// via the free Read Aloud service — human-like, no API key, no paid
// credits. Server-side only. Bangla voice falls back to Aria on failure.
export default async function handler(req, res) {
  if (!methodGuard(req, res)) return;
  if (!originGuard(req, res)) return;
  if (rateLimited(req, "tts", 20, 60_000)) {
    return json(res, 429, { error: "rate_limited" });
  }
  // Strip anything that could break out of the SSML template.
  const text = cleanText(req.body?.text, 420).replace(/[<>&"']/g, " ");
  if (!text) return json(res, 400, { error: "text_required" });

  const lang = req.body?.lang === "bn" ? "bn" : "en";
  const voices =
    lang === "bn"
      ? [process.env.TTS_VOICE_BN || "bn-BD-PradeepNeural", "bn-IN-TanishaaNeural", "en-US-AriaNeural"]
      : [process.env.TTS_VOICE || "en-US-AriaNeural"];
  for (const voice of voices) {
    try {
      const tts = new MsEdgeTTS();
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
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
      return;
    } catch {
      // try next voice; final failure handled below
    }
  }
  try {
    throw new Error("tts_unavailable");
} catch {
    return json(res, 503, { error: "tts_unavailable" });
  }
}
