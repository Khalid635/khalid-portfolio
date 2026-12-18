import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bot, Mic, Send, Square, Volume2, VolumeX, X } from "lucide-react";
import { gmailCompose, PROJECTS, SITE, SKILL_GROUPS, STATS } from "@/data/portfolio";
import { MODE_PROMPTS, usePrefs } from "@/lib/prefs";

/**
 * Opt-in portfolio assistant. Never auto-opens.
 * - Text: POST /api/chat (Groq free tier, server-side key). If the API is
 *   unavailable or GROQ_API_KEY is not configured, answers locally from the
 *   portfolio data below — the site never breaks and nothing is invented.
 * - Voice in: mic -> POST /api/stt (Groq Whisper) when a free Groq key is
 *   configured; otherwise the browser's free Web Speech recognition
 *   (Chrome: en-US / bn-BD) so talking works with no key at all.
 *   Voice out: POST /api/tts (Microsoft Edge neural voice, free).
 *   No ElevenLabs, no paid services.
 * - Actions are limited to scrolling to a section or opening a public link.
 *   It never sends email, books anything, or quotes prices.
 */

type Action = { label: string; section?: string; href?: string };
type Msg = { role: "user" | "assistant"; text: string; actions?: Action[] };


const GREETING: Msg = {
  role: "assistant",
  text: "Hi, I'm Khalid's portfolio assistant. Ask me about his projects, skills or how to reach him — by text, or tap the mic and talk.",
  actions: [
    { label: "See projects", section: "projects" },
    { label: "Contact Khalid", section: "contact" },
  ],
};

function projectAnswer(id: string): Msg | null {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return null;
  const actions: Action[] = [{ label: "Jump to projects", section: "projects" }];
  if (p.liveUrl) actions.push({ label: p.liveLabel ?? "Live site", href: p.liveUrl });
  if (p.repoUrl) actions.push({ label: "GitHub repo", href: p.repoUrl });
  if (p.caseStudy) actions.push({ label: "Case study", href: `/case-study-${p.id}` });
  return {
    role: "assistant",
    text: `${p.title} — ${p.description}${p.metrics ? ` (${p.metrics.join(" · ")})` : ""}`,
    actions,
  };
}

/** Local fallback brain: answers only from real portfolio data. */
function localAnswer(raw: string): Msg {
  const q = raw.toLowerCase();
  const has = (...words: string[]) => words.some((w) => q.includes(w));

  for (const p of PROJECTS) {
    if (q.includes(p.title.toLowerCase()) || q.includes(p.id.replace("-", " "))) {
      const a = projectAnswer(p.id);
      if (a) return a;
    }
  }
  if (has("প্রজেক্ট", "কাজ", "project", "built", "build", "shipped", "work", "portfolio", "app")) {
    return {
      role: "assistant",
      text: `Khalid has shipped ${PROJECTS.length} projects: ${PROJECTS.map((p) => p.title).join(", ")}. DOVIRA, Rung and Swift Logistics are live — ask me about any of them by name.`,
      actions: [{ label: "Browse projects", section: "projects" }],
    };
  }
  if (has("স্কিল", "দক্ষতা", "skill", "tech", "stack", "language", "know", "python", "react", "fastapi")) {
    return {
      role: "assistant",
      text: SKILL_GROUPS.map((g) => `${g.title}: ${g.items.join(", ")}`).join(". ") +
        ". He is currently learning AI/ML on Phitron's Batch 3 path.",
      actions: [{ label: "See skills", section: "skills" }],
    };
  }
  if (has("ইন্টার্ন", "চাকরি", "intern", "hire", "job", "opportunit", "available", "work with")) {
    return {
      role: "assistant",
      text: "Yes — Khalid is looking for an internship or a project collaborator. The fastest way is email; he replies there.",
      actions: [
        { label: "Email Khalid", href: gmailCompose(SITE.email) },
        { label: "LinkedIn", href: SITE.linkedin },
      ],
    };
  }
  if (has("যোগাযোগ", "ইমেইল", "contact", "email", "reach", "github", "linkedin", "codeforces")) {
    return {
      role: "assistant",
      text: `Email: ${SITE.email}. GitHub: ${SITE.githubHandle}. He is also on LinkedIn and Codeforces (${SITE.codeforcesHandle}).`,
      actions: [
        { label: "Email", href: gmailCompose(SITE.email) },
        { label: "GitHub", href: SITE.github },
        { label: "LinkedIn", href: SITE.linkedin },
      ],
    };
  }
  if (has("পড়াশোনা", "বিশ্ববিদ্যালয়", "study", "university", "student", "education", "cse", "phitron", "cgpa")) {
    return {
      role: "assistant",
      text: "Khalid is a CSE student at Presidency University, Dhaka (B.Sc. 2025–2029). He finished Phitron's Programming & Problem Solving track with a 4.0 CGPA and is now on the AI/ML path, with daily DSA practice.",
      actions: [{ label: "His journey", section: "journey" }],
    };
  }
  if (has("test", "quality", "number", "stat")) {
    return {
      role: "assistant",
      text: STATS.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(" · ") + ".",
      actions: [{ label: "See the proof", section: "projects" }],
    };
  }
  if (has("hello", "hi", "hey", "salam", "assalamu")) {
    return {
      role: "assistant",
      text: "Hello! Ask me about Khalid's projects, skills, or how to contact him.",
      actions: [{ label: "See projects", section: "projects" }],
    };
  }
  if (has("price", "cost", "charge", "rate", "pay", "book", "meeting", "call")) {
    return {
      role: "assistant",
      text: "I can't quote prices or book anything — that's Khalid's call. Email him and he'll reply personally.",
      actions: [{ label: "Email Khalid", href: gmailCompose(SITE.email) }],
    };
  }
  return {
    role: "assistant",
    text: "I can only answer from Khalid's portfolio — his projects, skills, studies and contact details. Try asking about DOVIRA, Rung, or his skills.",
    actions: [
      { label: "Projects", section: "projects" },
      { label: "Skills", section: "skills" },
      { label: "Contact", section: "contact" },
    ],
  };
}

async function apiChat(message: string, history: Msg[]): Promise<Msg | null> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history.slice(-6).map((m) => ({ role: m.role, text: m.text })),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { reply?: string; actions?: Action[] };
    if (!data.reply) return null;
    return { role: "assistant", text: data.reply, actions: data.actions };
  } catch {
    return null;
  }
}

export function Assistant() {
  const { mode, lang, t } = usePrefs();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  useEffect(() => {
    setMsgs((prev) =>
      prev.length === 1 ? [{ ...GREETING, text: t("assistantGreeting") }] : prev,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [recording, setRecording] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechLang, setSpeechLang] = useState<"en-US" | "bn-BD">("en-US");
  const [notice, setNotice] = useState("");
  const [isBrave, setIsBrave] = useState(false);
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const sttConfiguredRef = useRef<boolean | null>(null);
  const watchdogRef = useRef<number | null>(null);
  const lastTranscriptRef = useRef("");
  const audioUrlRef = useRef<string | null>(null);
  const suppressAskRef = useRef(false);

  // Brave ships webkitSpeechRecognition but has no recognition backend
  // behind it (Chrome's is Google's cloud service), so voice input there
  // always fails. Detect it to give an honest message instead of a
  // misleading "needs internet" error.
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const brave = (navigator as any).brave;
    brave?.isBrave?.().then((v: boolean) => setIsBrave(Boolean(v))).catch(() => {});
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, open, notice]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const stopAllVoice = () => {
    suppressAskRef.current = true; // closing must not submit a transcript
    if (watchdogRef.current) window.clearTimeout(watchdogRef.current);
    watchdogRef.current = null;
    try { recognitionRef.current?.abort?.(); } catch { /* already stopped */ }
    recognitionRef.current = null;
    setListening(false);
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    audioRef.current?.pause();
  };

  const closePanel = () => {
    stopAllVoice();
    setOpen(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runAction = (a: Action) => {
    if (a.section) {
      closePanel();
      navigate(`/#${a.section}`);
      window.setTimeout(() => {
        document.getElementById(a.section!)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else if (a.href) {
      if (a.href.startsWith("/")) {
        closePanel();
        navigate(a.href);
      } else {
        window.open(a.href, "_blank", "noopener");
      }
    }
  };

  // One persistent audio element, unlocked inside a user gesture, so the
  // async TTS fetch cannot lose autoplay permission (NotAllowedError).
  const ensureAudio = (): HTMLAudioElement => {
    if (!audioRef.current) audioRef.current = new Audio();
    return audioRef.current;
  };
  const unlockAudio = () => {
    const audio = ensureAudio();
    audio.muted = true;
    audio.play().then(() => { audio.pause(); audio.muted = false; }).catch(() => { audio.muted = false; });
  };

  const speak = async (text: string, force = false) => {
    if (!voiceOn && !force) return;
    const lang = /[\u0980-\u09FF]/.test(text) ? "bn" : "en";
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 420), lang }),
      });
      if (!res.ok) throw new Error("tts unavailable");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = ensureAudio();
      audio.pause();
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = url;
      audio.src = url;
      audio.onended = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch {
      setNotice("Voice reply unavailable right now — text answer above.");
    }
  };

  const ask = async (raw: string, spoken = false) => {
    const text = raw.trim();
    if (!text || busy) return;
    const history = msgs;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);
    setNotice("");
    const reply = (await apiChat(text, history)) ?? localAnswer(text);
    setMsgs((m) => [...m, reply]);
    setBusy(false);
    void speak(reply.text); // voice replies on by default; mute toggle in header
    void spoken;
  };

  const startWebSpeech = () => {
    if (isBrave) {
      setNotice(
        "Voice input doesn't work in Brave — it blocks browser speech recognition. Open this page in Chrome to talk, or type below. The Listen button still plays voice replies here.",
      );
      return;
    }
    if (listening || recognitionRef.current) return; // double-start guard
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Ctor = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Ctor) {
      setNotice("Voice input is not supported in this browser — please use Chrome, or type below.");
      return;
    }
    const rec = new Ctor();
    rec.lang = speechLang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let finalText = "";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript as string;
        if (e.results[i].isFinal) finalText += t;
        else interim += t;
      }
      lastTranscriptRef.current = (finalText + interim).trim();
      setInput(lastTranscriptRef.current);
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onerror = (e: any) => {
      if (watchdogRef.current) window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
      setListening(false);
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setNotice("Microphone permission was blocked — allow the mic in Chrome, or type below.");
      } else if (e.error === "no-speech") {
        setNotice("I didn't hear anything — tap the mic and speak again.");
      } else if (e.error === "language-not-supported") {
        setNotice("That language is not supported here — switched to English, tap the mic again.");
        setSpeechLang("en-US");
      } else if (e.error === "network") {
        setNotice(
          isBrave
            ? "Voice input doesn't work in Brave — open this page in Chrome to talk, or type below."
            : "Browser voice recognition couldn't reach its service — check connection, or type below.",
        );
      } else if (e.error !== "aborted") {
        setNotice("Voice input hit a snag — tap the mic to retry, or type below.");
      }
    };
    rec.onend = () => {
      if (watchdogRef.current) window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
      setListening(false);
      recognitionRef.current = null;
      // Preserve interim transcript too — stopping mid-sentence must not
      // throw away what was already heard.
      const text = (finalText.trim() || lastTranscriptRef.current.trim());
      lastTranscriptRef.current = "";
      if (suppressAskRef.current) { suppressAskRef.current = false; return; }
      if (text) {
        setInput("");
        void ask(text, true);
      }
    };
    recognitionRef.current = rec;
    suppressAskRef.current = false;
    lastTranscriptRef.current = "";
    setNotice("");
    try {
      rec.start();
      setListening(true);
      // Watchdog: some browsers fail silently and never fire onend/onerror,
      // leaving the button stuck on "Listening…" forever.
      watchdogRef.current = window.setTimeout(() => {
        if (recognitionRef.current === rec) {
          try { rec.stop(); } catch { /* noop */ }
          setListening(false);
          recognitionRef.current = null;
          if (!lastTranscriptRef.current.trim()) {
            setNotice("Voice input timed out — tap the mic to retry, or type below.");
          }
        }
      }, 15000);
    } catch {
      setNotice("Voice input could not start — tap the mic to retry, or type below.");
    }
  };

  const toggleRecording = async () => {
    unlockAudio();
    if (busy && !listening && !recording) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    if (recording) {
      recorderRef.current?.stop();
      return;
    }
    // Groq Whisper stays primary when a free key is configured; with no key
    // (503 ai_not_configured) fall back to free browser recognition so the
    // mic works immediately instead of dead-ending.
    if (sttConfiguredRef.current === null) {
      try {
        const probe = await fetch("/api/stt", { method: "GET" });
        const data = (await probe.json()) as { configured?: boolean };
        sttConfiguredRef.current = data.configured === true;
      } catch {
        sttConfiguredRef.current = false;
      }
    }
    if (!sttConfiguredRef.current) {
      startWebSpeech();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = async () => {
        setRecording(false);
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
        if (blob.size < 1200) {
          setNotice("That was too short — tap the mic and ask again.");
          return;
        }
        setBusy(true);
        try {
          const buf = await blob.arrayBuffer();
          let bin = "";
          const bytes = new Uint8Array(buf);
          for (let i = 0; i < bytes.length; i += 0x8000) {
            bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
          }
          const res = await fetch("/api/stt", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ audio: btoa(bin), mime: blob.type, language: speechLang === "bn-BD" ? "bn" : "en" }),
          });
          if (!res.ok) throw new Error("stt unavailable");
          const data = (await res.json()) as { text?: string };
          setBusy(false);
          if (data.text?.trim()) {
            void ask(data.text, true);
          } else {
            setNotice("I couldn't hear that clearly — try again or type it.");
          }
        } catch {
          setBusy(false);
          sttConfiguredRef.current = false;
          setNotice("Server voice is off — tap the mic again and speak, browser voice will listen.");
          startWebSpeech();
        }
      };
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
      window.setTimeout(() => {
        if (rec.state === "recording") rec.stop();
      }, 30000);
    } catch {
      setNotice("Microphone permission was blocked — text chat works below.");
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => { unlockAudio(); setOpen(true); }}
          aria-label="Ask Khalid's AI assistant"
          className="fixed bottom-[max(14px,env(safe-area-inset-bottom))] right-[14px] z-40 flex cursor-pointer items-center gap-1.5 rounded-full bg-accent/95 px-3.5 py-2.5 text-[13px] font-extrabold text-white shadow-[0_10px_26px_rgba(238,52,40,0.4)] transition-transform duration-200 hover:-translate-y-0.5 min-[1280px]:bottom-[18px] min-[1280px]:left-[250px] min-[1280px]:right-auto min-[1280px]:px-5 min-[1280px]:py-3 min-[1280px]:text-sm"
        >
          <Bot className="size-5" aria-hidden="true" />
          {t("askAi")}
        </button>
      )}

      {open && (
        <section
          aria-label="Khalid's AI assistant"
          className="fixed bottom-[18px] left-[18px] right-[18px] z-[65] flex max-h-[min(620px,calc(100dvh-36px))] flex-col overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.35)] bg-panel2 shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:right-auto sm:w-[400px] min-[1280px]:left-[250px]"
        >
          <header className="flex items-center gap-3 border-b border-[rgba(255,120,110,0.15)] px-5 py-4">
            <span className="grid size-10 place-items-center rounded-full bg-accent text-white">
              <Bot className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <b className="block font-display text-[16px] leading-tight text-white">
                Khalid&apos;s assistant
              </b>
              <small className="block text-[12px] text-faint">
                Answers from his portfolio only
              </small>
            </div>
            <button
              type="button"
              onClick={() => setVoiceOn((v) => !v)}
              aria-label={voiceOn ? "Mute voice replies" : "Unmute voice replies"}
              aria-pressed={voiceOn}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-[rgba(255,120,110,0.32)] text-soft transition-colors hover:text-white"
            >
              {voiceOn ? (
                <Volume2 className="size-4" aria-hidden="true" />
              ) : (
                <VolumeX className="size-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close assistant"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-[rgba(255,120,110,0.32)] text-soft transition-colors hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 overflow-y-auto px-5 py-4" aria-live="polite">
            <div className="flex flex-col gap-3">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "self-end" : "self-start"}>
                  <div
                    className={`max-w-[320px] rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-md bg-accent text-white"
                        : "rounded-bl-md border border-[rgba(255,120,110,0.15)] bg-panel text-[#f0dcd8]"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.role === "assistant" && (
                    <button
                      type="button"
                      onClick={() => void speak(m.text, true)}
                      aria-label="Play voice reply"
                      className="mt-1.5 flex cursor-pointer items-center gap-1 text-[12px] font-bold text-[#ffb59d] transition-colors hover:text-white"
                    >
                      <Volume2 className="size-3.5" aria-hidden="true" /> Listen
                    </button>
                  )}
                  {m.actions && m.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.actions.map((a) => (
                        <button
                          key={a.label}
                          type="button"
                          onClick={() => runAction(a)}
                          className="cursor-pointer rounded-full border border-[rgba(255,120,110,0.4)] bg-[rgba(238,52,40,0.1)] px-3 py-1.5 text-[12.5px] font-extrabold text-[#ffb59d] transition-colors hover:bg-[rgba(238,52,40,0.22)]"
                        >
                          {a.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {busy && (
                <div
                  className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-md border border-[rgba(255,120,110,0.15)] bg-panel px-4 py-3.5"
                  aria-label="Assistant is thinking"
                >
                  <span className="typing-dot size-2 rounded-full bg-peach" />
                  <span className="typing-dot size-2 rounded-full bg-peach" />
                  <span className="typing-dot size-2 rounded-full bg-peach" />
                </div>
              )}
            </div>

            {msgs.length <= 1 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {MODE_PROMPTS[mode].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void ask(s)}
                    className="cursor-pointer rounded-full border border-[rgba(255,120,110,0.3)] px-3 py-1.5 text-[12.5px] font-bold text-soft transition-colors hover:border-accent hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {notice && <p className="mt-3 text-[12.5px] text-peach">{notice}</p>}
          </div>

          <form
            className="flex items-center gap-2 border-t border-[rgba(255,120,110,0.15)] px-4 py-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              void ask(input);
            }}
          >
            <button
              type="button"
              onClick={() => void toggleRecording()}
              disabled={busy && !recording && !listening}
              aria-label={recording || listening ? "Stop listening" : busy ? "Assistant is busy" : "Ask by voice"}
              aria-pressed={recording || listening}
              className={`grid size-11 flex-none cursor-pointer place-items-center rounded-full border transition-colors ${
                recording || listening
                  ? "listening border-transparent bg-accent text-white"
                  : "border-[rgba(255,120,110,0.4)] text-[#ffb59d] hover:bg-[rgba(238,52,40,0.15)]"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {recording || listening ? (
                <Square className="size-4" aria-hidden="true" />
              ) : (
                <Mic className="size-5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setSpeechLang((l) => (l === "en-US" ? "bn-BD" : "en-US"))}
              aria-label={`Voice language: ${speechLang === "en-US" ? "English" : "Bangla"}. Tap to switch.`}
              title="Voice language"
              className="h-11 flex-none cursor-pointer rounded-full border border-[rgba(255,120,110,0.4)] px-2.5 text-[12px] font-extrabold text-[#ffb59d] transition-colors hover:bg-[rgba(238,52,40,0.15)]"
            >
              {speechLang === "en-US" ? "EN" : "বাং"}
            </button>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder={listening ? "Listening… speak now" : recording ? "Recording… tap stop when done" : t("assistantPlaceholder")}
              aria-label="Ask the assistant"
              className="min-w-0 flex-1 rounded-full border border-[rgba(255,120,110,0.25)] bg-[rgba(0,0,0,0.3)] px-4 py-3 text-[14px] text-white placeholder:text-faint"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid size-11 flex-none cursor-pointer place-items-center rounded-full bg-accent text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
