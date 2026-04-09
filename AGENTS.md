# AGENTS.md — WOYM

A portfolio project by Tony Mikityuk.
Part of the portfolio at https://tqny.github.io/Tony-s-Site/

---

## Current Phase

**BUILD**

Phases progress as: BRIEF → PLAN → **BUILD** → POLISH

---

## What To Do Right Now

Phases 1–7 built with stub implementations (local SQLite, mock Tavily, mock WebRTC). App runs end-to-end with `npm run dev`.

**Next steps:**

1. **Initial commit + push to GitHub remote**
2. **Replace stubs with real integrations:**
   - Turso: swap SQLite connection string + add libsql adapter in `lib/db.ts`
   - Tavily: replace mock in `lib/topic-prep.ts` with real API calls
   - OpenAI Realtime: replace mock in `lib/transport/browser.ts` with real WebRTC
   - OpenAI session: replace mock in `/api/session/route.ts` with ephemeral token generation
3. **Phase 8: Deploy** — Vercel + production Turso database
4. **Run `/review`** before creating PRs
5. **Run `/browse`** for visual QA
6. **Run `/ship`** when a feature branch is ready

---

## Key Decisions

From product review (HOLD SCOPE):
- **Call initiation:** Incoming call UX (notification + accept button)
- **Delivery mode UI:** Read-only badge ("Browser Call")
- **Database:** Turso / LibSQL (SQLite-compatible, Vercel-friendly)
- **Visual tone:** Dark editorial (Playfair Display + Inter)
- **About page:** Dedicated page via top nav
- **Delight in MVP:** Breathing animation on live call + style preview text on form
- **Delight deferred (v1.1):** Countdown animation on detail page

From eng review:
- **Polling:** Server-side timing logic via `/api/conversations/check` (client polls, server decides)
- **Session module:** Merged Orchestrator + Session Runtime → `lib/session.ts`
- **Topic prep:** Best-effort — call proceeds without research if prep fails
- **Timezone:** UTC in DB, local display via stored timezone string
- **Live call:** Full-screen overlay (portal in root layout), not a separate route
- **Design tokens:** CSS custom properties wired into tailwind.config.ts
- **Prompts:** Single `lib/prompts.ts` (no directory)
- **Call state:** React Context (`CallProvider`) in root layout
- **Voice transport:** Lazy-loaded on call accept (dynamic import)

---

## Read Order

For any thread picking up this project:

1. `AGENTS.md` (this file) — current phase, key decisions, and what to do
2. `V3-master-prompt.md` — full methodology reference
3. `docs/spec.md` — what the product is
4. `docs/architecture.md` — how it's structured
5. `docs/tasks.md` — what's done, what's next
6. `docs/design.md` — design system and direction
7. `README.md` — reviewer-facing context

---

## Source of Truth

- `docs/spec.md` — primary product truth
- `docs/tasks.md` — execution state and continuity
- `docs/architecture.md` — technical structure
- `docs/design.md` — design system and decisions
- `README.md` — reviewer-facing orientation

---

## End-of-Session Discipline

Before ending any session:

1. Update `docs/tasks.md` — mark completed tasks, note what's in progress, confirm next task.
2. Update this file's "Current Phase" if it changed.
3. If architecture or design decisions were made, update the relevant doc.
4. Note anything a new thread needs to know that isn't captured in docs.

---

## Thread Switching

When context gets heavy (30+ substantial exchanges), recommend a fresh thread. The new thread reads this file first, then follows the read order above. Docs-as-memory keeps continuity intact.

---

## Portfolio Context

This project is part of Tony Mikityuk's portfolio. It should be:

- Portfolio-grade: polished, presentable, credible
- Scoped honestly: clear MVP, clear non-goals
- Modular: clean boundaries, reusable primitives
- Documented: repo docs are durable, chat is temporary
- Reviewer-ready: includes an in-product "About This Project" surface

Target audience for the portfolio: hiring managers evaluating a program manager / customer success professional with growing AI/agentic engineering skills.

---

## Repo Workflow

- Git repo from day 1
- GitHub remote from day 1
- Feature branches for meaningful work
- PRs before merge to main
- No direct-to-main unless trivial
