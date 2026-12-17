# Khalid Bin Masud — Portfolio

Personal portfolio of Khalid Bin Masud, live at
https://khalid-portfolio-lac.vercel.app (deployed from `main` on Vercel).

A React rebuild of the original static site. The static original is kept
intact for reference under `legacy/`; everything else is the current site:

- `src/` — the React app (Vite + React 19 + TypeScript + Tailwind CSS v4).
  All copy and numbers live in `src/data/portfolio.ts`.
- `public/images/` — project screenshots and the showreel, served from the
  site root.
- `legacy/` — the original static site, verbatim (reference only; not
  deployed).
- `vercel.json` — SPA rewrites so `/case-study-dovira` and
  `/case-study-rung` serve `index.html`.

## Content

Five shipped projects (DOVIRA, Rung, DevAtlas, Hisab AI, Swift Logistics),
a stats band (5 projects · 3 live sites · 1,179 automated tests · Phitron
CGPA 4.0), DOVIRA and Rung case studies, a GitHub activity calendar, a
showreel, skills, credentials, journey and contact sections. The test
total is the sum of the four counted suites: DOVIRA 687, Rung 284
(253 backend + 31 frontend), DevAtlas 141, Hisab AI 67.

Also included: a project filter (All / AI / Live sites / Open source), a
screenshot lightbox, a showreel play/pause button, and an interactive
terminal (help / whoami / skills / projects / contact / clear).

There is deliberately no Resume button yet — no correct resume file
exists so far, and a button that downloads a wrong or missing file would
be worse than none.

## Stack

| Piece | Version |
| --- | --- |
| Vite | ^8.3.6 |
| React / React DOM | 19.3.1 |
| TypeScript | ~7.0.2 |
| Tailwind CSS (+ @tailwindcss/vite) | 4.3.5 |
| react-router-dom | 7.18.7 |
| shadcn/ui (radix base, nova preset, CLI 4.23.1) | button, badge, card, separator (copied into `src/components/ui/`) |
| @ui-sdk/core / @ui-sdk/react | 0.1.0-beta.17 (pinned) |
| lucide-react | 1.81.0 |

## Skills used

- **ui-sdk** — project filter tabs (`Tabs`/`TabsList`/`TabsTab`/`TabsPanel`),
  mobile menu + screenshot lightbox (`Dialog` with focus trap, Escape,
  labelled title), keyboard/focus/ARIA correct. API details taken from the
  package `.d.ts` types, which the skill names as the source of truth.
- **oil-ui (light-path)** — direction "Red-hot workshop at night", kept the
  current red identity; no redesign.
- **unslop (light-slop mode)** — solid red instead of gradient
  buttons/name-box/brand-mark, static badge dots (no pulse), 3 static paper
  planes (no float loop), 2 static ambient washes (no drifting orbs),
  sparks removed, emoji in labels replaced with lucide line icons,
  sentence-case section tags.
- **ui-styling** — design-system tokens in `src/index.css` (`@theme`:
  ink/soft/faint, accent #ef3a2c, panel, display/sans/mono/hand fonts).
- **Emil animation skills** — one hero entrance stagger + reveal-on-scroll +
  typing + marquee only; transform/opacity-only, `prefers-reduced-motion`
  respected everywhere.
- **logo-design** — only a minimal favicon (`public/favicon.svg`, red square
  with a white K); existing KM brand mark kept, no reference SVGs copied.
- Stageshow was NOT used for the site itself.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # tsc + vite build (must pass with zero errors)
npm run preview  # serve the production build
```

## Author

**Khalid Bin Masud** — CSE student at Presidency University, Dhaka.

- GitHub: https://github.com/Khalid635
- LinkedIn: https://www.linkedin.com/in/khalid-bin-masud/

## AI assistant (free tier, opt-in)

The "Ask AI" button opens a portfolio assistant that answers only from the
facts in `src/data/portfolio.ts` (mirrored in `api/_lib.js` — keep both in
sync). It never auto-opens, never sends email, books anything, or quotes
prices; its actions are limited to scrolling to a section or opening a
public link.

- `api/chat.js` — Groq chat (free tier), rate-limited, length-capped.
- `api/stt.js` — Groq Whisper voice input (30s client cap, 4 MB server cap).
- `api/tts.js` — Microsoft Edge neural voice (`en-US-AriaNeural`) via
  `msedge-tts`; free, no key, no paid credits.

One-time setup for voice input + LLM answers: create a free key at
https://console.groq.com/keys, then in Vercel go to Project → Settings →
Environment Variables and add `GROQ_API_KEY`, then redeploy. Without the key
the assistant still answers in text from local portfolio data; only voice
input and free-form LLM replies stay off. See `.env.example`.
