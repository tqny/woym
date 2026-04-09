# Architecture — WOYM

> Technical realization of the spec. Updated after eng review.

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Next.js 14+ (App Router) | Full-stack in one project. API routes for backend logic, React for UI. |
| **Language** | TypeScript | Type safety across the full stack, especially for data model and API contracts. |
| **Database** | Turso / LibSQL via Prisma | SQLite-compatible edge database. Works on Vercel (serverless). Free tier covers single-user. Same DX as SQLite. |
| **ORM** | Prisma (with libsql adapter) | Typed queries, easy migrations, works with Turso. |
| **Styling** | Tailwind CSS | Fast, consistent, minimal custom CSS. Design tokens wired via CSS custom properties into tailwind.config.ts. |
| **Voice** | OpenAI Realtime API (WebRTC) | Full STT → LLM → TTS pipeline. Low latency. Custom system prompts. WebRTC for browser. |
| **Web Research** | Tavily API | Purpose-built for AI agent research. Structured, concise results. Good topic coverage. |
| **Notifications** | Browser Notifications API | Alert the user when a call is approaching. |
| **Deployment** | Vercel | Natural fit for Next.js. Supports cron jobs if needed later. Free tier sufficient. |

## Module Structure

### 1. Scheduler Service (`lib/scheduler.ts`)
- Status lifecycle management (scheduled → preparing → ready → in_progress → completed → missed)
- Timing logic for the `/check` endpoint — decides what the client should do right now
- Owns the conversation lifecycle — single source of truth for status
- Handles late-open scenarios (triggers prep on-demand if past T-5min)

### 2. Topic Preparation Service (`lib/topic-prep.ts`)
- Stateless research worker
- Given a topic + notes, searches via Tavily (2-3 queries), synthesizes results into a concise brief
- Stores PreparedBrief in database
- Best-effort: if prep fails, call proceeds without research (logs error)
- Doesn't know about scheduling or voice

### 3. Session Service (`lib/session.ts`)
- Combines prompt building + session tracking (merged from Orchestrator + Session Runtime)
- Builds the system prompt (style-specific behavior + topic brief + behavior rules)
- Selects voice parameters
- Creates ephemeral OpenAI session token
- Tracks LiveSession record (create on connect, update on disconnect)

### 4. Voice Transport Layer (`lib/transport/`)
- Handles audio I/O only
- `BrowserTransport`: manages WebRTC connection to OpenAI Realtime API
- Future `PhoneTransport`: would manage Twilio integration (v2)
- Both receive the same session config from the session service
- **Lazy-loaded**: WebRTC code loads via dynamic import only when user accepts a call

**Transport interface (conceptual):**
```typescript
interface VoiceTransport {
  initialize(config: SessionConfig): Promise<void>
  connect(): Promise<void>
  disconnect(): Promise<void>
  onStatusChange(callback: (status: ConnectionStatus) => void): void
}
```

### 5. Prompt Templates (`lib/prompts.ts`)
- Single file with all 5 conversation style prompts + base template
- Exported functions that accept topic brief and return complete system prompt
- Styles: natural_segue, direct, coach, brainstorm, challenger

## Component Tree

```
ROOT LAYOUT (app/layout.tsx)
│
├── CallProvider (React Context — cross-cutting call state)
│   │
│   ├── TopNav ["WOYM" | Dashboard | About]
│   │
│   ├── CallOverlay (portal, renders when call active)
│   │   ├── IncomingCallNotification (accept / dismiss)
│   │   └── LiveCallScreen (breathing animation, end call)
│   │       └── BreathingIndicator
│   │
│   └── ROUTES (page content)
│       ├── / (Dashboard)
│       │   ├── ConversationCard[] (upcoming list)
│       │   └── EmptyState
│       │
│       ├── /new (Schedule Form)
│       │   ├── TopicInput
│       │   ├── DateTimePicker
│       │   ├── StyleSelector (with preview text)
│       │   └── DeliveryBadge (read-only "Browser Call")
│       │
│       ├── /conversations/[id] (Detail)
│       │   ├── StatusBadge
│       │   ├── ConversationInfo
│       │   └── Actions (edit, cancel, manual trigger)
│       │
│       └── /about (About This Project)
```

## Data Flow

```
User creates conversation
        │
        ▼
  POST /api/conversations → Prisma → Turso
  [status: scheduled, scheduled_at: UTC, timezone: string]
        │
        │  ← Client polls GET /api/conversations/check every 30s
        │     Server compares now() vs scheduled_at (all UTC)
        │     Returns: { action: "none" | "preparing" | "incoming_call",
        │                conversation?: ConversationWithBrief }
        ▼
  T-5min (or on late open): Server returns { action: "preparing" }
        │
        ├── /check triggers POST /api/prepare internally
        ├── Tavily search (2-3 queries based on topic + notes)
        ├── Synthesize results into concise briefing
        ├── Store PreparedBrief
        ├── Status → "preparing" → "ready"
        │   (if prep fails → status → "ready" anyway, no brief attached)
        ▼
  T-0: /check returns { action: "incoming_call", conversation: {...} }
        │
        ├── CallOverlay renders IncomingCallNotification
        ├── User accepts → POST /api/session
        │     └── lib/session.ts builds prompt + creates OpenAI token
        ├── Dynamic import: lib/transport/browser.ts
        ├── CallOverlay switches to LiveCallScreen
        ├── WebRTC connects to OpenAI Realtime
        └── Status → "in_progress", LiveSession created
        │
        ▼
  User ends call (or disconnect)
        │
        ├── WebRTC closed
        ├── Status → "completed"
        └── LiveSession.ended_at updated

  T+10min (grace window): if status still "ready"
        └── Status → "missed" (set by /check endpoint on next poll)
```

## Architecture Diagram

```
┌─────────────────────────────────────────────────────┐
│                  NEXT.JS APP                        │
│                                                     │
│  FRONTEND                    API ROUTES             │
│  ┌──────────────┐           ┌───────────────────┐   │
│  │ Dashboard    │◄─────────►│ /conversations    │   │
│  │ Form         │           │   (CRUD)          │   │
│  │ Detail       │           ├───────────────────┤   │
│  │              │  polls    │ /conversations/   │   │
│  │ [CallOverlay]│◄─────────►│   check           │   │
│  │  (portal)    │           │   (timing logic)  │   │
│  └──────┬───────┘           ├───────────────────┤   │
│         │                   │ /prepare          │   │
│         │ WebRTC            │   (topic prep)    │   │
│         │ (lazy-loaded)     ├───────────────────┤   │
│         │                   │ /session          │   │
│         │                   │   (token gen)     │   │
│         │                   └────────┬──────────┘   │
│         │                            │              │
└─────────┼────────────────────────────┼──────────────┘
          │                            │
          ▼                            ▼
    ┌───────────┐       ┌────────┐  ┌───────┐
    │  OpenAI   │       │ Tavily │  │ Turso │
    │  Realtime │       │  API   │  │  DB   │
    │  (voice)  │       └────────┘  └───────┘
    └───────────┘
```

## Scheduling Mechanism (v1)

**Client-side polling** with **server-side timing logic**:
- Frontend polls `GET /api/conversations/check` every ~30 seconds when the app is open
- Server compares current UTC time against scheduled_at for all upcoming conversations
- Server returns an action: `none`, `preparing`, or `incoming_call`
- Client renders accordingly — no timing logic in the frontend

This works because browser voice requires the app to be open anyway. The server owns all timing decisions, avoiding client clock drift issues.

**Late-open handling:** If the user opens the app after T-5min but before T+10min, the `/check` endpoint triggers prep on-demand and/or immediately returns `incoming_call` if prep already completed or is skipped.

**Missed call:** If `/check` is polled after T+10min and status is still "ready", server sets status to "missed."

Server-side scheduling (cron) becomes necessary in v2 when phone transport is added.

## Timezone Handling

- `scheduled_at` stored as **UTC** in the database
- `timezone` column stores the user's timezone string (e.g., `"America/New_York"`)
- Server compares times in UTC
- Frontend converts UTC → local time for display using the stored timezone

## State Management

- **Server state:** Prisma + Turso (conversations, briefs, sessions)
- **Call state:** React Context (`CallProvider`) in root layout, exposed via `useCall()` hook
  - Tracks: incoming call data, accepted status, WebRTC connection status, active/ended state
- **Polling:** Custom `usePollCheck()` hook, calls `/check` every 30s, updates CallProvider
- **Form state:** Local React state (no global store needed)
- **Route state:** Next.js App Router (URL-driven)

## File / Folder Layout

```
woym/
├── app/
│   ├── layout.tsx                 (root layout, dark theme, fonts, CallProvider)
│   ├── page.tsx                   (dashboard)
│   ├── new/
│   │   └── page.tsx               (schedule form)
│   ├── conversations/
│   │   └── [id]/
│   │       └── page.tsx           (detail page)
│   ├── about/
│   │   └── page.tsx               (About This Project)
│   └── api/
│       ├── conversations/
│       │   ├── route.ts           (GET list, POST create)
│       │   ├── [id]/
│       │   │   └── route.ts       (GET one, PUT, DELETE)
│       │   └── check/
│       │       └── route.ts       (GET — polling, all timing logic)
│       ├── prepare/
│       │   └── route.ts           (POST — topic prep via Tavily)
│       └── session/
│           └── route.ts           (POST — build prompt, create OpenAI token)
├── lib/
│   ├── db.ts                      (Prisma client singleton)
│   ├── scheduler.ts               (status lifecycle helpers)
│   ├── topic-prep.ts              (Tavily search + synthesis)
│   ├── session.ts                 (prompt builder + session tracking)
│   ├── prompts.ts                 (all 5 style prompts + base template)
│   └── transport/
│       ├── types.ts               (VoiceTransport interface)
│       └── browser.ts             (WebRTC implementation, lazy-loaded)
├── components/
│   ├── conversation-card.tsx
│   ├── style-selector.tsx
│   ├── call-overlay.tsx           (incoming + live call container)
│   ├── incoming-call.tsx
│   ├── live-call-screen.tsx
│   ├── breathing-indicator.tsx
│   ├── status-badge.tsx
│   └── empty-state.tsx
├── hooks/
│   └── use-poll-check.ts          (polling hook for /check endpoint)
├── prisma/
│   └── schema.prisma
├── docs/
├── public/
├── .env.local
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## External Dependencies

| Dependency | Purpose | Cost |
|-----------|---------|------|
| OpenAI Realtime API | Voice conversation (STT + LLM + TTS) | Per-minute pricing (~$0.06-0.24/min depending on model) |
| Tavily API | Web research for topic preparation | Free tier: 1000 searches/month |
| Turso | Database (SQLite-compatible edge DB) | Free tier: 500 databases, 9GB storage |
| Vercel | Hosting and deployment | Free tier sufficient for single user |

## Boundaries and Swap Points

| Boundary | What it separates | Swap scenario |
|----------|------------------|---------------|
| **VoiceTransport interface** | Conversation logic ↔ audio delivery | Browser WebRTC → Twilio phone calls (v2) |
| **Topic prep service** | Research provider ↔ brief synthesis | Tavily → Perplexity, SerpAPI, or other search provider |
| **Prompt templates** | Style behavior ↔ session logic | Add new styles, tune existing ones without touching session service |
| **Prisma + Turso** | App logic ↔ persistence | Turso → Postgres, PlanetScale, or any Prisma-supported DB |
| **API routes** | Frontend ↔ backend logic | Could extract to standalone API server if needed |
| **CallProvider context** | Call state ↔ UI components | Could swap to Zustand if state complexity grows |
