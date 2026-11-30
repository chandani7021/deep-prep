# Deep Prep 🌊

An interview prep tracker for DSA, system design, AI/ML, DevOps, product thinking and CS fundamentals. You choose the plan length (14–365 days) and the areas.
Every bit of work takes you deeper: XP is measured in metres, levels go from the Shoreline to Challenger Deep.

## What's inside

- **Guided start**: four plain questions (role or “not sure”, how much to take on, deadline or own pace, hours per week) that set up a simple plan with one clear first step. Learn one area at a time (e.g. DSA only, or DSA → System design → LLD), at your own pace, in a calm view.
- **Today**: day X of your plan, daily tasks (weekday / Saturday / Sunday schedules), next problems picked for you, review queue, 90-day dive log, reflection.
- **Roadmap**: plan setup with role presets (backend, frontend, full-stack, mobile, ML/AI, DevOps/SRE, generalist), hours per week, interview language, a load check that says whether the plan fits (and the length that would), start date, areas, phases, and a week-by-week plan where each area's module has topics, practice and the best resources.
- **Practice**: explain a solution out loud (speech-to-text, 2-minute timer), mock rounds for every interview type with phases and interviewer follow-ups, instant offline feedback, and optional AI feedback / a live AI interviewer using your own key: Groq or Google Gemini (free tiers) or Anthropic Claude. Keys stay in the browser and are never synced.
- **Readiness**: concrete benchmarks to run every 2 weeks (unseen mediums in 25 min, a new design in 45 min, machine coding in 90 min, mock pass rate…), with signals from your data.
- **Gap areas**: Language mastery (Python, Java, JS/TS, Go, C++, Kotlin, Swift), LLD & machine coding, SQL, Frontend, Mobile, and Getting hired (resume, referrals, interview formats, debugging and AI-assisted rounds, negotiation). The sidebar shows only the areas in your plan.
- **DevOps & delivery**: CI/CD, Docker, deployment strategies, Kubernetes, IaC/GitOps, database migrations and operations, observability, supply-chain security, plus a ship-it project.
- **DSA**: 19 patterns, ~150 LeetCode problems (NeetCode 150 ones tagged `NC`), spaced repetition (3 → 6 → 12 → 24 days → mastered), notes per problem, add your own problems.
- **System design**: interview framework, 20 building blocks, 16 practice designs (including AI/ML systems) with session counts and confidence ratings.
- **AI/ML**: classic ML → deep learning → LLM engineering → ML system design, plus RAG project milestones.
- **Product thinking**: users and jobs to be done, discovery, metrics, experiments, prioritization and product sense, with habits to apply weekly.
- **Fundamentals**: networking, OS, databases, code design, STAR story templates, and the developer-craft books that make fundamentals strong.
- **Library**: books, courses and videos, including developer craft books (Pragmatic Programmer, Refactoring, CS:APP…), a weekly “stay current” list (Tech Radar, newsletters), product books, and trending tech: AI agents & MCP, Kubernetes, Terraform, Go, Rust, Kafka, OpenTelemetry) with progress counters and "where I left off" notes.
- **Mock interviews**: log sessions with ratings and takeaways.
- **Achievements**: 30 badges, depth levels, streak freezes, focus timer rewards.

Progress is cached in your browser (localStorage) and can be backed up online to a **private GitHub Gist** in your own account:
Settings → Online backup → paste a GitHub token with only the `gist` scope. Paste the same token on other devices and
the backup is found automatically; the newest copy wins. The gist file (`deep-prep-progress.json`) has the same format
as an exported backup, so you can download it and import it anywhere. You can also export a backup file from Settings.

For architecture, data model, algorithms and design decisions, see **[docs/TECHNICAL.md](docs/TECHNICAL.md)**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel (easiest)

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Deep Prep tracker"
   git branch -M main
   git remote add origin https://github.com/<you>/deep-prep.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, import the repo, keep the defaults (Framework: Vite, build `npm run build`, output `dist`), click **Deploy**.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Push the repo to GitHub (steps above).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push again (or run the workflow from the Actions tab). Your site will be at `https://<you>.github.io/<repo>/`.

## Customising

- Modules per area and how they are spread over your plan: `src/data/curriculum.js`
- Daily tasks, resources, topics, levels: `src/data/content.js`
- DSA patterns and problems: `src/data/problems.js`
- Colours and fonts: the variables at the top of `src/styles.css`
