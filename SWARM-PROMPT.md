# WOYM — Build Prompt

## Context

Read these docs in order — they contain the full product spec, architecture, design system, and task breakdown:

1. `AGENTS.md` — current phase, key decisions, read order
2. `docs/spec.md` — what the product is
3. `docs/architecture.md` — how it's structured (stack, modules, file layout, data flow, component tree)
4. `docs/tasks.md` — task breakdown by phase
5. `docs/design.md` — design tokens, visual direction, layout pattern

## What to Build

Build **Phases 1–7** from `docs/tasks.md`. Do not build Phase 8 (deploy).

## One Rule: Stub All External Services

The app must run end-to-end with `npm run dev` and **zero API keys**. Stub every external dependency with a mock that returns realistic data behind the same interface the real integration will use.

| Service | Stub approach |
|---------|--------------|
| **Turso (database)** | Use local SQLite via Prisma: `provider = "sqlite"`, `url = "file:./prisma/dev.db"`. The schema is identical — Turso is SQLite-compatible. Swapping later is a connection string change. |
| **Tavily (web research)** | `lib/topic-prep.ts` returns canned briefs based on topic keywords, with a generic fallback. Same function signature the real integration will use. Mark with `// TODO: Replace with real Tavily API`. |
| **OpenAI Realtime (voice)** | `lib/transport/browser.ts` implements the `VoiceTransport` interface but simulates call states on timers (connecting → active → ended) with no real audio. The LiveCallScreen and BreathingIndicator still render and animate. Mark with `// TODO: Replace with real OpenAI Realtime WebRTC`. |
| **OpenAI session token** | `POST /api/session` returns a mock token and config. Same response shape the real endpoint will return. |

Create `.env.example` with placeholder keys for future real integrations. `.env.local` only needs `DATABASE_URL="file:./prisma/dev.db"`.

## Seed Data

Create a seed script (`prisma/seed.ts`, wired into `package.json`) that populates the database with sample conversations in mixed statuses so the UI is immediately useful:

- A conversation scheduled ~2 hours from now (status: scheduled)
- One scheduled ~30 min from now with a PreparedBrief attached (status: ready)
- One completed yesterday with PreparedBrief + LiveSession (status: completed)
- One missed last week (status: missed)
- One scheduled for tomorrow (status: scheduled)

Use varied topics and conversation styles across the samples.

## Definition of Done

- `npm run dev` starts clean, zero errors
- All routes render: `/`, `/new`, `/conversations/[id]`, `/about`
- Full CRUD flow works: create, view, edit, cancel conversations
- Polling triggers mock topic prep at T-5min and incoming call at T-0
- Accepting an incoming call shows the live call screen with breathing animation
- Ending a call transitions status to completed
- About page has full content (see spec.md for what it should cover)
- Dark editorial design using the token system from `docs/design.md` — no hardcoded colors
- Responsive at 375px, 768px, 1280px
- Zero TypeScript errors, zero console errors in normal flows
- Git repo initialized with clean initial commit

## What NOT to Do

- Do not deploy (Phase 8)
- Do not require real API keys for anything
- Do not add features beyond what's in the spec
- Do not modify files in `docs/`
- Do not add test frameworks or write tests
