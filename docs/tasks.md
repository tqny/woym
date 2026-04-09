# Tasks — WOYM

> Execution breakdown. Keep this current — it's the primary continuity document.

<!-- Status markers: [ ] pending, [→] in progress, [x] done -->

## Current Phase

BUILD — Phases 1–7 complete (stub implementations). Next: real API integrations + deploy.

## Planning Tasks

- [x] Complete project brief
- [x] Run /plan-product-review (HOLD SCOPE)
- [x] Draft spec.md
- [x] Draft architecture.md
- [x] Draft design.md (Pass 1 — structure and direction)
- [x] Draft tasks.md
- [x] Draft README.md
- [x] Run /plan-eng-review — architecture locked with diagrams, edge cases, build-readiness

## Key Decisions

From product review:
- Call initiation: Incoming call UX (notification + accept button, not auto-start)
- Delivery mode UI: Read-only badge ("Browser Call"), not a dropdown
- Database: Turso / LibSQL (SQLite-compatible, Vercel-friendly)
- Visual tone: Dark editorial (Playfair Display + Inter, dark surfaces)
- About page: Dedicated page via top nav
- Delight in MVP: Breathing animation on live call screen + style preview text on form
- Delight deferred: Countdown/anticipation animation on detail page (v1.1)

From eng review:
- Merged Orchestrator + Session Runtime → single `lib/session.ts`
- Server-side timing logic via `/api/conversations/check` endpoint (client just polls + renders)
- Topic prep is best-effort — call proceeds without research if prep fails or was never triggered
- UTC storage + local display for all scheduled times
- Live call is a full-screen overlay (portal in root layout), not a separate route
- CSS custom properties wired into tailwind.config.ts for design tokens
- Single `lib/prompts.ts` for all 5 style prompts (no prompts/ directory)
- React Context (`CallProvider`) for cross-cutting call state
- WebRTC transport lazy-loaded on call accept (dynamic import)
- Explicit error handling for: form submission failure, invalid conversation ID (404), microphone permission denied

## Build Tasks

### Phase 1: Foundation
- [x] Project scaffold (Next.js 14+, TypeScript, Tailwind)
- [x] Prisma setup with local SQLite (stub for Turso — swap is connection string change)
- [x] Database schema: ScheduledConversation, PreparedBrief, LiveSession
- [x] `lib/db.ts` — Prisma client singleton
- [x] Git repo initialized
- [ ] GitHub remote
- [ ] Vercel project linked
- [x] Definition of done: `npx prisma db push` succeeds, dev server starts clean

### Phase 2: Core UI Shell
- [x] CSS custom properties in globals.css (from design.md token system)
- [x] Wire tokens into tailwind.config.ts (theme.extend referencing CSS vars)
- [x] App shell: root layout with dark theme, Playfair Display + Inter fonts, `<CallProvider>`
- [x] TopNav component ("WOYM" + Dashboard + About links)
- [x] Dashboard page: fetch + render upcoming conversations, empty state, "New Conversation" button
- [x] ConversationCard component (topic, time in local tz, style badge, status badge)
- [x] StatusBadge component (color-coded per status)
- [x] EmptyState component
- [x] Schedule form page: topic input, topic notes (optional), date/time picker, StyleSelector with preview text, DeliveryBadge
- [x] StyleSelector component (5 styles with short preview text for each)
- [x] Form error state: show error message on submission failure
- [x] Conversation detail page: status, scheduled info (local tz), edit + cancel actions
- [x] Detail 404 state: graceful handling when conversation ID doesn't exist
- [x] Responsive pass on all views (375px, 768px, 1280px)

### Phase 3: Scheduling Engine
- [x] API: `POST /api/conversations` (create with UTC conversion)
- [x] API: `GET /api/conversations` (list upcoming, convert to local tz in response)
- [x] API: `GET /api/conversations/[id]` (read one)
- [x] API: `PUT /api/conversations/[id]` (update)
- [x] API: `DELETE /api/conversations/[id]` (cancel/delete)
- [x] `lib/scheduler.ts` — status lifecycle helpers
- [x] API: `GET /api/conversations/check` — server-side timing logic, returns action + conversation
- [x] `hooks/use-poll-check.ts` — polls /check every 30s, updates CallProvider
- [x] Missed call detection: /check sets status to "missed" after T+10min grace window
- [x] Late-open handling: /check triggers prep on-demand if past T-5min and status is still "scheduled"
- [x] Wire form submission to create API, redirect to detail on success
- [x] Wire dashboard to list API
- [x] Wire detail page to individual conversation API + edit/cancel actions

### Phase 4: Topic Preparation
- [x] Topic prep module (`lib/topic-prep.ts`) — **stub**: returns canned briefs, TODO for real Tavily
- [x] Query generation from topic + topic_notes (2-3 search queries)
- [x] Result synthesis into concise AI briefing
- [x] PreparedBrief storage and conversation status update (scheduled → preparing → ready)
- [x] API: `POST /api/prepare` — triggered by /check endpoint logic
- [x] Failure handling: if prep fails, status → "ready" with no brief, log error

### Phase 5: Voice Integration
- [x] `lib/session.ts` — build system prompt (style + brief + rules) + mock session token
- [x] API: `POST /api/session` — calls session.ts, returns mock token + config
- [x] `lib/transport/types.ts` — VoiceTransport interface
- [x] `lib/transport/browser.ts` — **stub**: simulates call states on timers, TODO for real WebRTC
- [x] CallOverlay component (portal in root layout): incoming notification + live call screen
- [x] IncomingCallNotification component (accept + dismiss buttons)
- [x] Dynamic import of transport/browser.ts on call accept
- [x] LiveCallScreen component (full-screen dark, connection status, end call button)
- [x] BreathingIndicator component (CSS animation)
- [x] LiveSession tracking: create on connect, update ended_at on disconnect

### Phase 6: Conversation Prompts
- [x] `lib/prompts.ts` — base template + all 5 styles
- [x] Natural Segue style
- [x] Direct Scheduled Discussion style
- [x] Coach / Interviewer style
- [x] Brainstorm Partner style
- [x] Challenger / Debate style
- [x] Topic brief injection into prompts (with graceful fallback when no brief)
- [x] Voice parameter selection (voice choice, temperature)

### Phase 7: About & Polish
- [x] About This Project page (dedicated page, top nav link)
- [x] About content: positioning, concept, v1 scope, architecture, what it demonstrates
- [x] Loading states for dashboard + detail
- [x] Error states (form, 404, API failure)
- [x] Empty states polished
- [x] Responsive pass
- [x] Console error audit

### Phase 8: Deploy
- [ ] Environment variables configured (OpenAI, Tavily, Turso tokens)
- [ ] Turso production database created
- [ ] Vercel production deployment
- [ ] Smoke test: schedule → prep triggers → incoming call → accept → voice conversation → end
- [ ] Smoke test: missed call flow (let grace window expire)
- [ ] Smoke test: late open (open app after T-5min, verify on-demand prep)
- [ ] Definition of done: full flow works in production

## Polish Tasks

<!-- Populate as build nears completion. -->
- [ ] /review before shipping
- [ ] /browse for visual QA
- [ ] Final responsive check (375px, 768px, 1280px)
- [ ] Console error audit
- [ ] Accessibility basics (focus management, contrast, keyboard nav for primary flows)

## NOT in Scope

- Phone/PSTN transport (v2 — architecture supports via transport abstraction)
- Recurring schedules (v2)
- Call recording, transcripts, summaries (v2)
- Cross-call memory or personalization (v2)
- Server-side cron scheduling (v2 — needed for phone, not browser)
- Settings panel (v1.1 — nothing to configure yet)
- Dark mode toggle (already dark by default, v1.1)
- Conversation quality feedback (v1.1)
- Duration selector (v1.1)
- Toast notification system (v1.1 — errors shown inline for now)
- Countdown animation on detail page (v1.1)
