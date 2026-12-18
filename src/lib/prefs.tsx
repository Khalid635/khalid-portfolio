import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type VisitorMode = "recruiter" | "client" | "student";
export type Lang = "en" | "bn";

type Prefs = {
  mode: VisitorMode;
  setMode: (m: VisitorMode) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof STRINGS.en) => string;
};

const PrefsContext = createContext<Prefs>({
  mode: "recruiter",
  setMode: () => {},
  lang: "en",
  setLang: () => {},
  t: (k) => STRINGS.en[k],
});

export function usePrefs() {
  return useContext(PrefsContext);
}

function stored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = window.localStorage.getItem(key);
    return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
  } catch {
    return fallback;
  }
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  // Defaults first so hydration matches prerendered HTML; stored
  // preferences load right after mount.
  const [mode, setModeState] = useState<VisitorMode>("recruiter");
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    setModeState(stored("km-mode", ["recruiter", "client", "student"] as const, "recruiter"));
    setLangState(stored("km-lang", ["en", "bn"] as const, "en"));
  }, []);

  const setMode = (m: VisitorMode) => {
    setModeState(m);
    try { window.localStorage.setItem("km-mode", m); } catch { /* private mode */ }
  };
  const setLang = (l: Lang) => {
    setLangState(l);
    try { window.localStorage.setItem("km-lang", l); } catch { /* private mode */ }
  };

  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
  }, [lang]);

  const t = (key: keyof typeof STRINGS.en) => STRINGS[lang][key] ?? STRINGS.en[key];

  return (
    <PrefsContext.Provider value={{ mode, setMode, lang, setLang, t }}>
      {children}
    </PrefsContext.Provider>
  );
}

export const MODE_LABELS: Record<VisitorMode, { en: string; bn: string }> = {
  recruiter: { en: "Recruiter", bn: "রিক্রুটার" },
  client: { en: "Client", bn: "ক্লায়েন্ট" },
  student: { en: "Student", bn: "শিক্ষার্থী" },
};

/** Assistant suggested prompts per visitor mode (English — the assistant
 *  answers in the language it is asked in). */
export const MODE_PROMPTS: Record<VisitorMode, string[]> = {
  recruiter: [
    "Is he open to internships?",
    "What has Khalid built?",
    "What are his skills?",
    "Show me DOVIRA",
    "How do I contact him?",
  ],
  client: [
    "What has Khalid built?",
    "Show me Rung",
    "Can he build a full-stack app?",
    "How do I contact him?",
  ],
  student: [
    "How did he learn DSA?",
    "What is Rung?",
    "What are his skills?",
    "Show me DOVIRA",
  ],
};

/* Partial Bangla: hero / about / contact / assistant UI strings.
   Copy drafted for Khalid's approval — natural spoken Bangla, not literal. */
export const STRINGS = {
  en: {
    openTo: "Open to internships · Dhaka / remote · CSE student, Presidency University",
    hello: "Hello, I'm",
    roleLine: "FULL-STACK DEVELOPER & AI/ML ENGINEER · CSE STUDENT — DHAKA, BANGLADESH",
    heroTitleA: "I build ",
    heroTitleB: "full-stack + AI/ML products",
    heroTitleC: " with React, FastAPI & Python.",
    alsoExploring: "Also exploring",
    heroPara:
      "Computer Science & Engineering student at Presidency University, Dhaka, learning by shipping: an open-source AI download manager, a Codeforces practice planner with an ML predictor, and JWT-secured REST APIs — database to deployment, end to end.",
    viewProjects: "View my projects",
    workTogether: "Let's work together",
    visitingAs: "I'm visiting as a",
    modeRecruiterNote: "Proof and credentials are highlighted for you.",
    modeClientNote: "Live products and demos are highlighted for you.",
    modeStudentNote: "Journey, skills and practice are highlighted for you.",
    aboutTag: "01 — Background & philosophy",
    aboutTitleA: "Background &",
    aboutTitleB: "Philosophy.",
    aboutIntro:
      "Where I come from, how I think about building software — and why every project I start gets finished and put online.",
    contactTag: "07 — Contact",
    contactTitleA: "Looking for an intern",
    contactTitleB: "who actually ships?",
    contactPara:
      "I'm looking for an internship or a project collaborator. Send a message and I'll reply by email — or find me on GitHub and LinkedIn.",
    copyEmail: "Copy email",
    projectsTag: "02 — Selected projects", projectsTitle: "Platforms I've shipped.",
    activityTag: "03 — GitHub activity", activityTitle: "Shipping, week after week.",
    skillsTag: "04 — Skills", skillsTitle: "The toolbox behind the projects above.",
    credentialsTag: "05 — Credentials & practice", credentialsTitle: "Certified foundations, practised daily.",
    journeyTag: "06 — Journey", nowTitle: "Now", resumeSoon: "Résumé PDF — coming soon",
    askAi: "Ask AI",
    assistantPlaceholder: "Ask about projects, skills…",
    assistantGreeting:
      "Hi, I'm Khalid's portfolio assistant. Ask me about his projects, skills or how to reach him — by text, or tap the mic and talk.",
  },
  bn: {
    openTo: "ইন্টার্নশিপের জন্য খোলা · ঢাকা / রিমোট · CSE শিক্ষার্থী, প্রেসিডেন্সি ইউনিভার্সিটি",
    hello: "হ্যালো, আমি",
    roleLine: "ফুল-স্ট্যাক ডেভেলপার ও AI/ML ইঞ্জিনিয়ার · CSE শিক্ষার্থী — ঢাকা, বাংলাদেশ",
    heroTitleA: "আমি React ও FastAPI দিয়ে ",
    heroTitleB: "ফুল-স্ট্যাক অ্যাপ",
    heroTitleC: " বানাই।",
    alsoExploring: "পাশাপাশি শিখছি",
    heroPara:
      "ঢাকার প্রেসিডেন্সি ইউনিভার্সিটিতে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং পড়ছি, আর শিখছি বানাতে বানাতে: ওপেন-সোর্স AI ডাউনলোড ম্যানেজার DOVIRA, ML-ভিত্তিক Codeforces প্র্যাকটিস প্ল্যানার Rung, আর JWT-সুরক্ষিত REST API — ডেটাবেস থেকে ডিপ্লয়মেন্ট, পুরোটাই নিজে।",
    viewProjects: "আমার প্রজেক্টগুলো দেখুন",
    workTogether: "চলুন একসাথে কাজ করি",
    visitingAs: "আমি এসেছি একজন",
    modeRecruiterNote: "আপনার জন্য প্রমাণ আর সার্টিফিকেট সামনে রাখা হয়েছে।",
    modeClientNote: "আপনার জন্য লাইভ প্রোডাক্ট আর ডেমো সামনে রাখা হয়েছে।",
    modeStudentNote: "আপনার জন্য যাত্রা, স্কিল আর অনুশীলন সামনে রাখা হয়েছে।",
    aboutTag: "০১ — পটভূমি ও দর্শন",
    aboutTitleA: "পটভূমি ও",
    aboutTitleB: "দর্শন।",
    aboutIntro:
      "আমি কোথা থেকে এসেছি, সফটওয়্যার বানানো নিয়ে কীভাবে ভাবি — আর কেন আমার শুরু করা প্রতিটি প্রজেক্ট শেষ হয়ে অনলাইনে যায়।",
    contactTag: "০৭ — যোগাযোগ",
    contactTitleA: "এমন ইন্টার্ন খুঁজছেন",
    contactTitleB: "যে সত্যিই কাজ শেষ করে?",
    contactPara:
      "আমি ইন্টার্নশিপ অথবা প্রজেক্টে সহযোগিতার সুযোগ খুঁজছি। মেসেজ পাঠান, ইমেইলে উত্তর দেব — অথবা GitHub ও LinkedIn-এ খুঁজে নিন।",
    copyEmail: "ইমেইল কপি করুন",
    projectsTag: "০২ — নির্বাচিত প্রজেক্ট", projectsTitle: "যা যা বানিয়ে প্রকাশ করেছি।",
    activityTag: "০৩ — GitHub কার্যকলাপ", activityTitle: "প্রতি সপ্তাহে নতুন কিছু।",
    skillsTag: "০৪ — স্কিল", skillsTitle: "উপরের প্রজেক্টগুলোর পেছনের টুলবক্স।",
    credentialsTag: "০৫ — সার্টিফিকেট ও অনুশীলন", credentialsTitle: "সার্টিফাইড ভিত্তি, প্রতিদিনের অনুশীলন।",
    journeyTag: "০৬ — যাত্রা", nowTitle: "এখন", resumeSoon: "রেজুমে PDF — শীঘ্রই আসছে",
    askAi: "AI-কে জিজ্ঞেস করুন",
    assistantPlaceholder: "প্রজেক্ট, স্কিল নিয়ে জিজ্ঞেস করুন…",
    assistantGreeting:
      "হাই, আমি খালিদের পোর্টফোলিও অ্যাসিস্ট্যান্ট। তার প্রজেক্ট, স্কিল বা যোগাযোগের উপায় নিয়ে জিজ্ঞেস করুন — লিখে, অথবা মাইকে চাপ দিয়ে কথা বলে।",
  },
} as const;
