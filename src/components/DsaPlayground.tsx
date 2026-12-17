import { useMemo, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/**
 * DSA playground — honest version: these are runnable JavaScript ports of
 * the same algorithms Khalid practises in C++ on Codeforces, with the C++
 * source shown side by side. Compiling real C++ in the browser would need
 * a multi-MB Wasm toolchain download; this lazy chunk is a few KB instead.
 */

type Problem = {
  id: string;
  title: string;
  topic: string;
  complexity: string;
  blurb: string;
  defaultInput: string;
  inputHint: string;
  run: (input: string) => string;
  cpp: string;
};

function nums(input: string): number[] {
  return input.split(/[\s,]+/).filter(Boolean).map(Number).filter((n) => Number.isFinite(n));
}

const PROBLEMS: Problem[] = [
  {
    id: "kadane",
    title: "Maximum subarray (Kadane)",
    topic: "Arrays · DP",
    complexity: "O(n) time · O(1) space",
    blurb: "Largest sum of any contiguous subarray — the classic one-pass DP.",
    defaultInput: "-2 1 -3 4 -1 2 1 -5 4",
    inputHint: "Space-separated integers",
    run: (input) => {
      const a = nums(input);
      if (!a.length) return "Give me at least one number.";
      let best = a[0], cur = a[0], start = 0, bestL = 0, bestR = 0;
      const steps: string[] = [];
      for (let i = 1; i < a.length; i++) {
        if (cur < 0) { cur = a[i]; start = i; } else cur += a[i];
        if (cur > best) { best = cur; bestL = start; bestR = i; }
        steps.push(`i=${i} a[i]=${a[i]} cur=${cur} best=${best}`);
      }
      return `${steps.join("\n")}\n→ max subarray sum = ${best}  (indices ${bestL}..${bestR}: [${a.slice(bestL, bestR + 1).join(", ")}])`;
    },
    cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; if (!(cin >> n)) return 0;
    long long best = LLONG_MIN, cur = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << "\\n";
}`,
  },
  {
    id: "binary-search",
    title: "Binary search (first occurrence)",
    topic: "Searching",
    complexity: "O(log n) time · O(1) space",
    blurb: "Find the leftmost index of a target in a sorted array.",
    defaultInput: "1 3 3 3 5 7 9 | 3",
    inputHint: "Sorted numbers, then | target",
    run: (input) => {
      const [left, right] = input.split("|");
      const a = nums(left ?? "");
      const target = nums(right ?? "")[0];
      if (!a.length || target === undefined) return "Format: 1 3 3 5 | 3";
      let lo = 0, hi = a.length - 1, ans = -1;
      const steps: string[] = [];
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        steps.push(`lo=${lo} hi=${hi} mid=${mid} a[mid]=${a[mid]}`);
        if (a[mid] === target) { ans = mid; hi = mid - 1; }
        else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
      }
      return `${steps.join("\n")}\n→ first index of ${target} = ${ans}${ans === -1 ? " (not present)" : ""}`;
    },
    cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    cin >> target;
    int lo = 0, hi = n - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) { ans = mid; hi = mid - 1; }
        else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << ans << "\\n";
}`,
  },
  {
    id: "bfs",
    title: "BFS shortest path (grid)",
    topic: "Graphs · BFS",
    complexity: "O(rows × cols) time & space",
    blurb: "Shortest path from S to T on a grid where # is a wall.",
    defaultInput: "S . . # .\n. # . # .\n. # . . .\n. . . # T",
    inputHint: "Rows of S . # T separated by spaces",
    run: (input) => {
      const grid = input.trim().split(/\n+/).map((r) => r.trim().split(/\s+/));
      const R = grid.length, C = grid[0]?.length ?? 0;
      let s: [number, number] | null = null, t: [number, number] | null = null;
      grid.forEach((row, r) => row.forEach((c, col) => {
        if (c === "S") s = [r, col];
        if (c === "T") t = [r, col];
      }));
      if (!s || !t) return "Grid needs one S and one T.";
      const dist = Array.from({ length: R }, () => Array(C).fill(-1));
      const q: [number, number][] = [s];
      dist[s[0]][s[1]] = 0;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (q.length) {
        const [r, c] = q.shift()!;
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= R || nc >= C) continue;
          if (grid[nr][nc] === "#" || dist[nr][nc] !== -1) continue;
          dist[nr][nc] = dist[r][c] + 1;
          q.push([nr, nc]);
        }
      }
      const d = dist[t[0]][t[1]];
      const map = dist.map((row) => row.map((v) => (v === -1 ? "  #" : String(v).padStart(3))).join("")).join("\n");
      return `distance map:\n${map}\n→ shortest path S→T = ${d === -1 ? "unreachable" : `${d} steps`}`;
    },
    cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C;
    if (!(cin >> R >> C)) return 0;
    vector<string> g(R);
    for (auto &row : g) cin >> row;
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int,int>> q;
    pair<int,int> target;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (g[r][c] == 'S') { dist[r][c] = 0; q.emplace(r, c); }
            if (g[r][c] == 'T') target = {r, c};
        }
    const int dr[] = {1,-1,0,0}, dc[] = {0,0,1,-1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nc < 0 || nr >= R || nc >= C) continue;
            if (g[nr][nc] == '#' || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            q.emplace(nr, nc);
        }
    }
    cout << dist[target.first][target.second] << "\\n";
}`,
  },
];

export function DsaPlayground() {
  const [activeId, setActiveId] = useState(PROBLEMS[0].id);
  const problem = useMemo(() => PROBLEMS.find((p) => p.id === activeId) ?? PROBLEMS[0], [activeId]);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [showCpp, setShowCpp] = useState(false);
  const input = inputs[problem.id] ?? problem.defaultInput;

  const run = () => {
    try {
      setOutput(problem.run(input));
    } catch {
      setOutput("Could not parse that input — check the format hint.");
    }
  };

  return (
    <section id="dsa" className="relative overflow-x-clip py-10">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[760px]">
          <span className="sec-tag">DSA playground</span>
          <h2 className="mb-3 mt-[14px] text-[clamp(32px,4.4vw,46px)] font-extrabold">
            Run the algorithms,
            <br />
            not just read them.
          </h2>
          <p className="m-0 text-[16.5px] text-soft">
            Three problems from my Codeforces practice, runnable right here. Honest label: these run as
            JavaScript ports of the same algorithms — the C++ source I practise with is shown beside
            each one. Compiling real C++ in your browser would mean a multi-megabyte download; this
            loads in kilobytes.
          </p>
        </Reveal>

        <Reveal className="overflow-hidden rounded-3xl border border-[rgba(255,120,110,0.15)] bg-panel">
          <div className="flex flex-wrap gap-2 border-b border-[rgba(255,120,110,0.12)] bg-panel2 px-4 py-3" role="tablist" aria-label="DSA problems">
            {PROBLEMS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === activeId}
                onClick={() => { setActiveId(p.id); setOutput(""); }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-bold transition-colors duration-200 ${
                  p.id === activeId
                    ? "border-transparent bg-accent text-white"
                    : "border-[rgba(255,120,110,0.32)] bg-[rgba(255,96,84,0.06)] text-soft hover:text-white"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="grid gap-0 lg:grid-cols-2">
            <div className="px-6 py-6">
              <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-peach">
                {problem.topic} · {problem.complexity}
              </span>
              <p className="mt-2 text-[15px] text-soft">{problem.blurb}</p>
              <label className="mt-5 block">
                <span className="mb-2 block text-[13px] font-bold text-soft">Input — {problem.inputHint}</span>
                <textarea
                  value={input}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [problem.id]: e.target.value }))}
                  rows={problem.id === "bfs" ? 5 : 3}
                  spellCheck={false}
                  className="w-full rounded-2xl border border-[rgba(255,120,110,0.25)] bg-[rgba(0,0,0,0.35)] px-4 py-3 font-mono text-[14px] text-white"
                />
              </label>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={run}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-extrabold text-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Play className="size-4" aria-hidden="true" />
                  Run
                </button>
                <button
                  type="button"
                  onClick={() => { setInputs((prev) => ({ ...prev, [problem.id]: problem.defaultInput })); setOutput(""); }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,120,110,0.32)] px-5 py-2.5 text-sm font-extrabold text-soft transition-colors hover:text-white"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Reset input
                </button>
                <button
                  type="button"
                  aria-pressed={showCpp}
                  onClick={() => setShowCpp((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,120,110,0.32)] px-5 py-2.5 text-sm font-extrabold text-soft transition-colors hover:text-white"
                >
                  {showCpp ? "Hide C++ source" : "View C++ source"}
                </button>
              </div>
              <div aria-live="polite" className="mt-5 min-h-[96px] rounded-2xl border border-[rgba(255,120,110,0.15)] bg-[rgba(0,0,0,0.35)] px-4 py-3">
                {output ? (
                  <pre className="m-0 whitespace-pre-wrap font-mono text-[13.5px] leading-relaxed text-[#f0dcd8]">{output}</pre>
                ) : (
                  <span className="font-mono text-[13px] text-faint">$ output appears here — press Run</span>
                )}
              </div>
            </div>
            <div className="border-t border-[rgba(255,120,110,0.12)] bg-[rgba(0,0,0,0.25)] px-6 py-6 lg:border-l lg:border-t-0">
              <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-faint">
                {showCpp ? "C++17 source (as practised on Codeforces)" : "How it works"}
              </span>
              {showCpp ? (
                <pre className="mt-3 max-h-[460px] overflow-auto whitespace-pre font-mono text-[12.5px] leading-relaxed text-[#e8d8d3]">{problem.cpp}</pre>
              ) : (
                <p className="mt-3 text-[14.5px] leading-relaxed text-soft">
                  Edit the input, press Run, and read the step trace. Then open the C++ source — it is
                  the same logic, in the language I solve with daily. Main language: C++ · Codeforces:{" "}
                  <a href="https://codeforces.com/profile/Khalid_Bin_Masud" target="_blank" rel="noopener" className="font-bold text-peach underline-offset-4 hover:underline">
                    Khalid_Bin_Masud
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
