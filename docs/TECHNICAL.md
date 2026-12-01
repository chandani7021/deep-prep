# Deep Prep: technical overview

This document describes what Deep Prep is, why it is built the way it is, and how each part works. Every number below comes from the code in this repository (December 2026). Diagrams are written in [Mermaid](https://mermaid.js.org/) and render on GitHub; in VS Code, install a Mermaid preview extension to see them.

---

## 1. What it is

Deep Prep is a single-page web app for preparing for software engineering interviews. You choose a role, how many days you have and how many hours a week you can study; the app builds a week-by-week plan, gives you a concrete task list every day, tracks progress, helps you practise answering out loud, and tells you honestly whether you are ready.

| Fact | Value |
|---|---|
| Type | Static single-page app (no backend) |
| Areas of study | 12 (DSA, System design, Language, LLD & machine coding, SQL, Frontend, Mobile, AI/ML, DevOps, Product thinking, Fundamentals, Getting hired) |
| Curriculum modules | 173 across the 12 areas, one subject each (DSA: one per pattern, 19 + an opt-in stretch module) |
| Checkable topics | 483, each tracked on its own; a module is done when all its topics are ticked or you mark it done |
| Content hours (all areas) | 572 h (DSA 96 core, AI/ML 87, System design 75, DevOps 63, Frontend 46, Fundamentals 38, LLD 34, Mobile 33, Language 32, Product 25, Getting hired 23, SQL 20) |
| LeetCode problems | 139 in 19 patterns (26 Easy, 97 Medium, 16 Hard; 133 also on NeetCode 150) |
| System design | 20 building blocks, 16 practice designs |
| Library | 92 curated resources in 14 categories |
| Role presets | 7 (backend, frontend, full-stack, mobile, ML/AI, DevOps/SRE, generalist) |
| Plan length | 14 to 365 days (presets 30, 45, 60, 90, 120, 180), or no deadline (own pace) |
| Learning styles | Several areas each week, or one area at a time in a recommended order; fixed days or own pace; calm or full view |
| Readiness benchmarks | 17 |
| Practice round types | 8 (explain a solution, coding, system design, behavioral, LLD, SQL, frontend, product sense) |
| Badges / depth levels | 31 badges, 10 levels (Shoreline → Challenger Deep at 18,000 m) |
| Source size | 34 files, 6,813 lines in `src/` |

---

## 2. Why it is built this way

| Decision | Why |
|---|---|
| **No backend, no accounts** | Nothing to host, pay for or keep alive. The app is static files on GitHub Pages, so it keeps working for years with zero maintenance. |
| **Progress in `localStorage` + optional GitHub Gist** | Works offline and instantly. The owner wanted progress kept off the laptop for 6+ months without depending on any one AI vendor; a private gist in their own GitHub account is durable, free and readable without the app. |
| **Content as plain JavaScript data** | The curriculum (`src/data/*`) is the product. Keeping it as data makes it easy to review, correct and extend without touching UI code. |
| **Plan generated, not hard-coded** | A fixed 90-day plan does not fit everyone. The scheduler spreads any set of areas across any length and tells you when it does not fit. |
| **Honest load check and readiness tests** | Ticking boxes is not readiness. The app measures content hours against your available time and asks you to run concrete, timed benchmarks. |
| **AI optional, bring your own key** | Offline feedback works for everyone. AI feedback is opt-in, uses the user's own key (free Groq or Gemini tiers, or paid Anthropic), and keys never leave the browser except to the chosen provider. |
| **Gamification (XP in metres, badges, streaks)** | Long preparation is a motivation problem. Small, frequent rewards keep the habit going. |

---

## 3. Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI[React pages and components]
    Store[StoreProvider<br/>src/store.jsx]
    Data[(Curriculum and content<br/>src/data/*)]
    LS[(localStorage)]
    UI <--> Store
    UI --> Data
    Store --> Data
    Store <--> LS
  end

  Store <-->|"GET / PATCH gist (debounced 4 s)"| Gist[(GitHub Gist<br/>deep-prep-progress.json)]
  UI -->|"only on request, user's own key"| Groq[Groq API]
  UI -->|"only on request"| Gemini[Gemini API]
  UI -->|"only on request"| Anthropic[Anthropic API]
  UI -.->|"speech audio (Chrome)"| Speech[Browser speech service]
  Pages[GitHub Pages] -->|"static files"| Browser
```

There is no server of ours. GitHub Pages serves the built files; everything else happens in the browser. The only outbound calls are to the user's gist (if backup is on), to the AI provider the user picked (only when they ask for AI feedback or start an AI interview), and to the browser's speech-to-text service while the microphone is on.

### Tech stack

| Layer | Choice | Version | Why |
|---|---|---|---|
| UI | React | 18.3.1 | Component model, wide familiarity |
| Build | Vite + `@vitejs/plugin-react` | 5.4.11 / 4.3.4 | Fast dev server, static build with relative `base: './'` so it works under any GitHub Pages path |
| Icons | lucide-react | 0.460.0 | Small, consistent icon set |
| Celebration | canvas-confetti | 1.9.3 | Rewards on completions (disabled when the OS asks for reduced motion) |
| Anthropic client | `@anthropic-ai/sdk` | 1.12.0 | Official SDK, loaded lazily only when Anthropic is used |
| Schema | zod | 4.6.7 | Validated structured feedback from Claude (lazy-loaded) |
| Groq / Gemini | `fetch` (no SDK) | — | Both APIs allow browser calls (CORS verified); avoids extra bundle weight |
| Speech | Web Speech API | — | Built into Chrome, Edge and Safari; no dependency |
| Hosting | GitHub Pages via Actions | — | `.github/workflows/deploy.yml` builds on every push to `main` |

### Build output

| Chunk | Size | Gzipped | When it loads |
|---|---|---|---|
| Main app (`index-*.js`) | 469 KB | 151 KB | Always |
| Styles | 22 KB | 5.5 KB | Always |
| Anthropic SDK + zod chunks | ~770 KB | ~187 KB | Only when Anthropic is the selected provider |

---

## 4. Code map

```
src/
├── main.jsx                 entry: <StoreProvider><App/>
├── App.jsx                  shell, sidebar, hash routing, nav filtered to your areas
├── store.jsx                state, persistence, gist sync, XP, streaks, badges, spaced repetition
├── sync.js                  GitHub Gist API (connect, pull, push)
├── styles.css               design tokens and all styles
├── data/
│   ├── curriculum.js        12 areas, 91 modules, plan scheduler, load check
│   ├── areas-extra.js       Language, LLD, SQL, Frontend, Mobile, Getting hired; languages; role presets
│   ├── content.js           daily task builder, 92 resources, SD topics/designs, AI/fund topics, badges' inputs
│   ├── problems.js          19 patterns, 139 LeetCode problems
│   ├── readiness.js         17 benchmarks and data-driven signals
│   └── practice.js          question banks, interview phases, follow-ups, offline answer analysis
├── lib/
│   ├── ai.js                Groq / Gemini / Anthropic: feedback and interviewer
│   └── speech.js            useSpeech() hook over the Web Speech API
├── components/              TaskDetail, Modules, PlanLoad, EditableLink, TopicGrid, Focus timer, ui
└── pages/                   Today, Roadmap, Practice, Readiness, DSA, SystemDesign, Area (6 areas),
                             AIML, DevOps, Product, Fundamentals, Library, Mocks, Achievements, Settings
```

### Pages and how they connect

```mermaid
flowchart TD
  Today --> TaskDetail[Task details<br/>problems, module, steps]
  Today --> Leftovers[Unfinished from earlier]
  Today --> Practice
  Roadmap --> Setup[Plan setup<br/>role, days, hours, language, areas]
  Setup --> Load[Load check]
  Roadmap --> Weeks[Week-by-week modules]
  Practice --> Explain[Explain a solution]
  Practice --> Mock[Mock interview]
  Practice --> AI[AI interviewer]
  Mock --> Mocks[Mock interviews log]
  AI --> Mocks
  Mocks --> Readiness
  Readiness --> Load
  Areas[Area pages<br/>DSA, SD, Language, LLD, SQL, Frontend,<br/>Mobile, AI/ML, DevOps, Product, Fundamentals, Getting hired] --> Library
  Settings --> Backup[GitHub Gist backup]
  Settings --> Keys[AI provider keys]
```

---

## 5. State and persistence

All progress is one JSON object held in React state by `StoreProvider` (`src/store.jsx`). Components change it only through `act(mutator, { xp, reason })`, which clones the state, applies the change, adds XP to today's activity and shows a toast.

### State shape (main fields)

| Field | Holds |
|---|---|
| `profile` | name, start date, plan days, areas (`tracks`), role, weekly hours, language, stretch DSA flag, problems per day |
| `xp`, `xpLog`, `activity` | total depth, last 200 XP events, XP per day (drives the heatmap and streak) |
| `days[date]` | ticked tasks, custom tasks, carried-over tasks, moved/skipped leftovers, reflection |
| `problems[slug]` | status (`todo`/`review`/`solved`/`mastered`), review interval, due date, notes |
| `weeks[n]` | weekly goals ticked per area, weekly review text |
| `sdProblems`, `sdTopics`, `aiTopics`, `fundTopics`, `opsTopics`, `productTopics`, `areaTopics` | checklists per area |
| `project`, `opsProject` | AI and DevOps project milestones |
| `resources`, `customResources`, `linkOverrides` | library progress, your own resources, your replacements for broken links |
| `mocks`, `practice`, `readiness`, `stories` | interview logs, practice sessions, benchmark status, STAR stories |
| `badges`, `freezes`, `frozen` | earned badges, streak freezes |

### Browser storage keys

| Key | Contents | Synced to gist? |
|---|---|---|
| `deep-prep:v1` | the whole progress object | yes |
| `deep-prep:v1:savedAt` | time of the last local change | (sent with the progress) |
| `deep-prep:gist` | GitHub token and gist id | no |
| `deep-prep:ai` | AI provider choice, keys, models | no |

### Saving and syncing

```mermaid
sequenceDiagram
  participant U as You
  participant S as StoreProvider
  participant L as localStorage
  participant G as GitHub Gist
  U->>S: tick a task (act)
  S->>L: save progress + savedAt = now
  Note over S: wait 4 s for more changes
  S->>G: PATCH deep-prep-progress.json {state, savedAt}
  Note over U,G: Later, on another device or when the tab regains focus
  S->>G: GET gist
  alt gist savedAt is newer
    G-->>S: adopt the online copy
  else local is newer
    S->>G: PATCH local copy
  end
```

Rules in `src/store.jsx`:

- **Newest wins**, by `savedAt` timestamp.
- **First connection safety:** if a browser that already has progress connects to an existing backup, it asks which copy to keep instead of overwriting.
- **Never overwrite blind:** a save is only sent after the gist has been read once in this session.
- **Save on leave:** the pending save is flushed when the tab is hidden.
- The gist file uses the same format as the Settings export, so a backup can be downloaded from GitHub and imported anywhere.

---

## 6. How the plan is built

### Inputs

```mermaid
flowchart LR
  Role[Role preset] --> Areas
  Areas[Areas in plan] --> Sched[buildPlan]
  Days[Plan length<br/>14–365 days] --> Sched
  Stretch[Stretch DSA on/off] --> Sched
  Sched --> Weeks[Weeks with modules per area]
  Sched --> Phases[1–3 phases with goals]
  Sched --> First[firstWeek map:<br/>module, pattern, design, milestone → week]
  Weeks --> Today
  First --> DSA[DSA order]
  First --> SD[Design of the week]
  First --> Projects[Milestone weeks]
```

### Scheduling algorithm (`buildPlan` in `src/data/curriculum.js`)

1. `totalWeeks = ceil(days / 7)`. If there are 6 or more weeks, the last one becomes a **review week**.
2. For each area with `M` modules over `W` content weeks, week `w` gets modules with index from `floor((w−1)·M/W)` to `max(start+1, floor(w·M/W))`.
   - **Short plan** (`W < M`): several modules share a week.
   - **Long plan** (`W > M`): a module spans several weeks and is labelled "part 2 of 3".
3. The first week each module appears in is recorded, together with the DSA patterns, system designs and project milestones it contains. That is how "today's problems" and "the design for this Saturday" follow the plan.
4. Weeks are grouped into up to 3 phases (Foundations, Depth, Interview mode); each phase lists the first and last module per area.

Example: DSA's 12 core modules, as `buildPlan` actually schedules them.

| Week | 30-day plan (5 weeks, packed) | 180-day plan (26 weeks, stretched) |
|---|---|---|
| 1 | Arrays, hashing & two pointers + Sliding window & stacks | Arrays, hashing & two pointers (part 1 of 3) |
| 2 | Binary search & linked lists + Prefix sums & first timed sessions | Arrays, hashing & two pointers (2/3) |
| 3 | Trees + Tries + Heaps & top-K | Arrays, hashing & two pointers (3/3) |
| 4 | Backtracking + Graphs & union-find | Sliding window & stacks (1/2) |
| 5 | 1-D DP + 2-D DP & greedy + Intervals, bits & weighted graphs | Sliding window & stacks (2/2) |
| … | | … continues to week 25; week 26 is the review week |

### Load check (`planLoad`)

The app compares the content of your chosen areas with your time:

- DSA gets **35%** of your weekly hours (the daily problems). The other areas share the remaining **65%** in proportion to their content hours.
- `weeks needed = max(DSA hours / (weekly × 0.35), other hours / (weekly × 0.65))`
- `fits` if needed days ≤ 1.05 × plan days, `tight` up to 1.3×, otherwise `overloaded`. The app offers a one-click fix ("Use N days", including a review week).

Recommended lengths for each role preset (computed by `planLoad`):

| Role | Content | At 12 h/week | At 22 h/week | At 30 h/week |
|---|---|---|---|---|
| Frontend | 235 h | 168 days | 98 days | 77 days |
| Mobile | 256 h | 168 days | 98 days | 77 days |
| Full-stack | 292 h | 189 days | 105 days | 84 days |
| Generalist / new grad | 298 h | 189 days | 112 days | 84 days |
| Backend | 318 h | 210 days | 119 days | 91 days |
| DevOps / SRE | 327 h | 217 days | 126 days | 91 days |
| ML / AI | 333 h | 224 days | 126 days | 98 days |

### Learning styles: for people who feel overwhelmed

Most people preparing for interviews feel overwhelmed by how much there is to learn. The app answers that with three independent choices (stored in `profile.order`, `profile.pace`, `profile.calm`), and a **guided start** (`src/pages/Start.jsx`) that asks four plain questions and defaults to the least overwhelming setup:

| Choice | Options | Effect |
|---|---|---|
| Areas at a time (`order`, `focus`) | **1**, 2 or 3 at a time (`sequence` with `focus` = 1–3) · All (`mixed`) | A path runs in `focus` lanes side by side (`lanesFor` gives each area to the lane with the least work, keeping order). In calendar mode each area gets a block of weeks within its lane; in own pace the first `focus` unfinished areas are active. Changing it updates the running plan in place: progress, done modules and start date are kept. On My path, **Work on this now** pulls an upcoming area in, and **Pause** sends an active one back to next in line. Finished areas get a 15-minute "Keep DSA fresh" review and Sunday re-solves. |
| Deadline (`pace`) | **My own pace** (`self`) · Fixed number of days (`calendar`) | Own pace: you move to the next module only when you mark the current one done (`state.moduleDone`); nothing is late. Calendar: dates decide the week. |
| View (`calm`) | **Calm** · Full | Calm hides the activity log, "Next up" and review panels on Today, and shows only Today, My path, Practice, the current area, Library and Settings in the sidebar ("More pages…" reveals the rest). |

```mermaid
flowchart LR
  Q1[What are you preparing for?<br/>7 roles or 'not sure'] --> Q2[How much to take on?<br/>one area · 2–3 areas · everything]
  Q2 --> Q3[Deadline?<br/>own pace · fixed days]
  Q3 --> Q4[Hours per week<br/>5 to 30]
  Q4 --> Plan[Your path + first step<br/>calm view on]
```

**Recommended order** (`RECOMMENDED_ORDER`, reorderable): coding first (DSA, asked almost everywhere), then building blocks (Language, LLD, SQL), then specialty (Frontend, Mobile, AI/ML, DevOps) and System design, and finally Product thinking, Fundamentals/behavioral and Getting hired. Each role preset has its own path; for example backend is DSA → Language → LLD → SQL → System design → Fundamentals → Getting hired, and frontend starts with Language (JavaScript) → Frontend → DSA.

In calendar mode with one area at a time, `buildPlan(days, tracks, stretch, sequence = true)` gives each area a contiguous block of weeks in proportion to its content (for 90 days with DSA, System design and LLD: weeks 1–5, 6–9 and 10–12, then a review week). In own-pace mode `positionFor` computes the current module per area from `moduleDone`, and exposes the same helpers (`active`, `current`, `weekOf`, `status`) so every page works the same in both modes.

**When something feels hard:** every current module has a "This feels hard" button with concrete steps: take more time (in calendar mode, add a week to the plan or switch to own pace with one click), shrink today to one topic, go back to a gentler resource, explain what you do understand out loud, and rest.

### One subject per module, every topic tracked

Modules never mix subjects: DSA has one module per pattern, and modules that used to combine subjects (for example "Caching & CDNs" or "Classic LLD problems") are split in `src/data/splits.js` into separate modules, each with its own topics, practice, links and share of the hours. Every topic has an id and its own checkbox (on Today, My path and the area pages), stored in `areaTopics` / `opsTopics` / `productTopics`. A module counts as done when all its topics are ticked or when you press "mark whole module done", which ticks the remaining topics and remembers which ones, so undo only unticks those. Progress on the old combined modules is carried over by `SPLIT_MODULES`.

---

## 7. How a day works

### Daily tasks (`tasksForDay` in `src/data/content.js`)

| Day | Tasks |
|---|---|
| Monday–Friday | DSA problems (60 min) + 2 study blocks + explain one solution out loud (5 min). **DSA only:** learn the pattern (30) + problems (60) + explain (5). **One other area only:** study (≈60) + hands-on practice (45) + explain today's topic (5), plus "Keep DSA fresh" (15) if DSA is already done. **Path finished:** one practice interview a day. |
| Saturday | Timed DSA (3 problems, 90 min) + a design round (system, frontend or mobile, 90 min) + a build (machine coding, a UI component, AI project or DevOps lab, 120 min) |
| Sunday | Re-solve reviews (60) + weekly review (60) + catch-up (60) + stay current (20) |

Weekday study blocks are shared across your non-DSA areas **in proportion to their content hours** (largest-remainder rounding, every area at least one slot a week when there is room), then interleaved so the same area is spread through the week. Minutes scale with your weekly hours (22 h/week is the base schedule).

### Task details

Tapping a task opens specific instructions built from your plan and progress (`src/components/TaskDetail.jsx`): today's actual LeetCode problems with the pattern's "when to use" and key idea, this week's module with the next unticked topics, the design to do on Saturday, your next project milestone, due reviews, and step-by-step instructions. Today's problems are stable for the whole day: solved ones stay listed as "Done today".

### Unfinished tasks

Unfinished tasks from the last 3 days appear in "Unfinished from earlier" with **Move to today** or **Skip**. Nothing is moved automatically, to avoid a snowballing backlog. DSA problems are never carried because unsolved problems are always first in today's list anyway; daily habits (explain out loud, stay current) are not carried.

### Spaced repetition for problems

```mermaid
stateDiagram-v2
  [*] --> todo
  todo --> review: Needed help (due in 3 days)
  todo --> solved: Solved alone (due in 7 days)
  review --> solved: Got it (interval × 2)
  solved --> solved: Got it (interval × 2, max 60)
  solved --> review: Struggled (back to 3 days)
  review --> review: Struggled (3 days)
  solved --> mastered: Got it and interval ≥ 28 days
  mastered --> [*]
```

### XP, levels, streaks

| Action | XP (metres) |
|---|---|
| Daily task | 10–60 by task (+50 for completing every task in a day) |
| Easy / Medium / Hard problem | 10 / 20 / 35 |
| Spaced review | 10 (5 if you struggled) |
| System design session | 50 |
| Weekly goal / full week | 25 / +75 bonus |
| Mock interview logged (real interview) | 60 (120) |
| Practice session / AI mock | 15 / 60 |
| Readiness benchmark marked Ready | 40 |
| Finish a book or course | +100 |
| Ship the AI or DevOps project | +200 |

A day counts towards the streak when it has any XP. Every 7-day run earns a streak freeze (maximum 2), which can repair one missed day.

---

## 8. Interview practice

### Offline feedback (no AI, no account)

`analyzeAnswer` in `src/data/practice.js` scores a spoken or typed answer:

- **Content checks per round type:** for "explain a solution": restated the problem, brute force, named the approach, example walkthrough, complexity, edge cases. System design, behavioral and other rounds have their own checklists. Each miss comes with a concrete tip.
- **Delivery:** words per minute (flags under 95 or over 185), filler words per minute (flags over 6), length against the target.
- **Score** = share of content checks hit, minus 7 points per delivery problem.

It checks structure and delivery only; it cannot tell whether the solution is correct. That is what the optional AI feedback is for.

### AI feedback and AI interviewer

```mermaid
sequenceDiagram
  participant U as You
  participant P as Practice page
  participant A as lib/ai.js
  participant X as Provider (Groq, Gemini or Anthropic)
  U->>P: speak or type an answer
  P->>P: offline analysis (instant)
  U->>P: Get AI feedback
  P->>A: getAiFeedback(kind, question, transcript)
  A->>X: request with the user's key
  X-->>A: JSON feedback
  A-->>P: normalised scorecard (overall, per-criterion scores, strengths, fixes, better answer, follow-ups)
```

| Provider | Default model | Feedback request | Interviewer | Notes |
|---|---|---|---|---|
| Groq (default, free tier) | `openai/gpt-oss-120b` | `response_format: json_schema`, strict; `reasoning_effort: medium` | streamed (SSE), `reasoning_effort: low` | Instructions placed in the user message, as Groq recommends for reasoning models |
| Google Gemini (free tier) | `gemini-flash-latest` | `generateContent` with `responseMimeType: application/json` | non-streamed | Free-tier prompts may be used by Google to improve its products |
| Anthropic (paid) | `claude-opus-5-5` | SDK `beta.messages.parse` with a zod schema, effort `medium` | SDK stream, effort `low` | Server-side fallback enabled (`server-side-fallback-2026-07-01`, `fallbacks: "default"`) so a declined request is retried on another model |

Responses from any provider are normalised (scores clamped to 1–5, missing fields filled) before rendering. Errors are translated into actionable messages, for example "Groq free-tier limit reached for now… switch provider".

### Speech to text

`useSpeech()` wraps the browser's Web Speech API (continuous, with interim results, restarting after pauses). It works in Chrome, Edge and Safari; Firefox users type instead. In Chrome the audio is sent to Google's speech service for transcription.

---

## 9. Readiness

The Readiness page shows the 17 benchmarks relevant to your areas, each a concrete timed test (for example "3 of 4 unseen mediums in 25 minutes", "a new system design in 45 minutes", "machine coding in 90 minutes"). You mark each Not yet / Close / Ready; a check is due again after 14 days. Some benchmarks show signals from your data, such as "2 of your last 3 mocks rated 4★+", which suggests Ready. The "Interview ready" badge needs every benchmark in your plan marked Ready.

---

## 10. Security and privacy

| Topic | How it is handled |
|---|---|
| Where data lives | Your browser, and optionally your own private GitHub gist. There is no Deep Prep server. |
| GitHub token | Needs only the `gist` scope; stored in `localStorage` under `deep-prep:gist`, never inside the progress object. |
| AI keys | Stored in `localStorage` under `deep-prep:ai`, never inside the progress object, so never exported or synced. A key is visible to anyone with access to that browser profile. |
| What is sent to AI providers | Only the question and your answer or interview transcript, and only when you request AI feedback or run an AI interview. |
| Links you edit | Only `http(s)` links with a real domain are accepted (rejects `javascript:` and malformed input). |
| Content rendering | React escapes all text; no user content is injected as HTML. |

---

## 11. Build, run, deploy

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static files in dist/
```

Deploy: push to `main` on GitHub with **Settings → Pages → Source: GitHub Actions**; `.github/workflows/deploy.yml` runs `npm ci`, `npm run build` and publishes `dist/`. The site is served at `https://<user>.github.io/<repo>/`.

---

## 12. How it was verified

There is no automated test suite in the repository yet. During development each change was checked with:

- **Production builds** after every change (`npm run build`).
- **Scripted headless-browser runs** (Playwright with Chromium) covering: rendering every page at desktop and 390 px phone width with no console errors or horizontal scroll; task details on a weekday, Saturday and Sunday (with a fixed clock); leftover carry-over; plan setup and role presets; the readiness flow; editable links; gist sync against a mocked GitHub API (first upload, a second device pulling, conflicts, wrong token); AI feedback and the AI interviewer against mocked Groq, Gemini and Anthropic endpoints (request bodies, streaming, 429 handling).
- **Scheduler checks** for every plan length from 14 to 365 days and every role preset: every module scheduled, no empty weeks.
- **Type check** of the Anthropic SDK calls against SDK 1.12.0's own type definitions.
- **Link checks** of all resource URLs (HTTP status and redirects), last run in November 2026.

What has not been verified: calls to the real Groq, Gemini and Anthropic services and a real GitHub gist (only mocked), and speech-to-text on a real microphone.

---

## 13. Known limitations

- Plan reshuffles change which module sits in each week; weekly ticks are stored by week number, so they can end up next to different modules after a change.
- The readiness check is self-assessed; mocks with strangers are the stronger signal.
- Offline feedback is keyword-based and can miss or over-credit content.
- Free AI tiers have daily limits that change without notice; Gemini's free tier is especially low.
- Unfinished tasks are only offered from the last 3 days.
- Resource links rot over time; each link has a ✎ button so the user can replace it.

---

## 14. Extending

| To add | Edit |
|---|---|
| A module to an existing area | the area's array in `src/data/curriculum.js` or `src/data/areas-extra.js` (`id`, `title`, `hours`, `outcome`, `topics`, `practice`, `links`) |
| A whole new area | `EXTRA_AREAS`, `EXTRA_CURRICULUM`, `EXTRA_REVIEW` and `EXTRA_INTROS` in `areas-extra.js`; a colour in `TRACKS` (`content.js`) and `styles.css`; a study block in `STUDY_BLOCKS`; a page entry in `App.jsx` |
| A role preset | `ROLES` in `areas-extra.js` |
| A problem | the pattern's `problems` list in `src/data/problems.js` (`[slug, title, difficulty, inNeetCode150]`) |
| A resource | `RESOURCES` in `src/data/content.js` |
| A readiness benchmark | `BENCHMARKS` in `src/data/readiness.js` |
| A practice question or follow-up | `BANK`, `PHASES`, `FOLLOW_UPS` in `src/data/practice.js` |
| Another AI provider | a feedback and an interviewer function in `src/lib/ai.js`, plus an entry in `PROVIDERS` |
