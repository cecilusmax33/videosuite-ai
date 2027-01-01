<p align="center"><img src="https://raw.githubusercontent.com/cecilusmax33/cecilusmax33/main/assets/logos/videosuite-ai-logo.png" alt="videosuite-ai logo" width="220"></p>

# VideoSuite AI — AI-Powered Video Creator Platform

The modern AI-powered platform for video creators. Get AI assistance with Premiere Pro, DaVinci Resolve, script coverage, filmmaker meetups, and document analysis.

## Features

- **AI agents** — Script Coverage Generator, Adobe Premiere Pro Pal, DaVinci Resolve 17 Guide Bot, Filmmaker Meetup Info-bot, and a document / PDF analysis agent, each with its own system prompt and capabilities (`src/lib/agents.ts`)
- **Agent chat** — dashboard, per-agent chat pages, and a `/api/chat` route, with conversations and messages stored in Postgres
- **Documents** — a document library (metadata in Postgres, helpers in `src/lib/documents.ts`)
- **Members portal** — app shell under `src/app/(app)` with dashboard, agents, documents, and portal pages
- **Data model** — users, conversations, messages, documents, and projects (`src/db/schema.ts`)

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4, Framer Motion, Lucide icons, react-markdown
- Postgres + [Drizzle ORM](https://orm.drizzle.team)

## Getting started

### Prerequisites

- Node.js 20+
- A Postgres database

### Setup

```bash
npm install
cp .env.example .env
# Edit .env and set DATABASE_URL
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string, e.g. `postgresql://postgres:postgres@127.0.0.1:5432/app_db` |
| `NODE_ENV` | No | Set to `production` in production |

> `drizzle.config.json` contains a local-development database URL placeholder (`postgres:postgres@127.0.0.1`) for Drizzle Kit. Override it with your own local credentials and never commit a real production URL.

## Scripts

```bash
npm run dev        # start the dev server
npm run build      # production build
npm run start      # run the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Project structure

```
src/
  app/
    (app)/      # authenticated-style shell: dashboard, agents/[agentId], documents, portal
    api/        # chat and health routes
    page.tsx    # public landing page
  db/           # Drizzle schema and client
  lib/          # agents and documents helpers
```

## Visual overview

### Project layout

```mermaid
flowchart TD
    U["User - browser"] --> APP["Next.js app"]
    APP --> AGENTS["Specialist AI agents"]
    APP --> CHAT["Agent chat"]
    APP --> DOCS["Documents"]
    APP --> PORTAL["Client portal"]
    AGENTS --> DB[("Postgres")]
    CHAT --> DB
    DOCS --> DB
    PORTAL --> DB
```

### Mindmap

```mermaid
mindmap
  root((VideoSuite AI))
    Creation platform
      Specialist agents
      Agent chat
    Documents
      Project documents
    Client portal
      Client-facing access
    Stack
      Next.js and React
      Postgres
      TypeScript
```

### Screenshots and artwork

No UI screenshots are stored in this repository yet. The project logo above is the brand artwork in use. Capture list for a future gallery: the agent workspace, agent chat, and the client portal - screenshots are binary files, so they are added by direct upload to a `docs/screenshots/` folder. Build note: this app builds clean with only a DATABASE_URL configured.


## Notes

- No lockfile was included in the original export — the first `npm install` will generate `package-lock.json`; commit that file.
- Never commit `.env` or real credentials. Use `.env.example` as the template.
- Related project: ReelMind Studio (`cecilusmax33/reelmind-studio`) is a separate, larger build on the same theme — this repo is its own codebase, not a copy.

## Recent changes

### 2027-01-01 — PostCSS security patch (8.5.10 → 8.5.35)
- Bumped `postcss` from 8.5.10 to 8.5.35 in `devDependencies` and regenerated `package-lock.json`, closing Dependabot PR #3. PostCSS is a direct dev dependency (Tailwind CSS 4 pipeline), so this is a straight version bump — no overrides pin needed. Verified with a clean `npm ci` (485 packages, top-level postcss resolves to 8.5.35). Note: `package-lock.json` is now committed and tracked, so the note above about the missing lockfile no longer applies.
- Status: build-time CSS tooling only — the live site is unaffected. The app still builds clean with only a `DATABASE_URL` configured. Next: keep dependencies current ahead of launch traffic (VideoSuite AI launched on Product Hunt Dec 15, 2026).
