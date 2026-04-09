# WOYM

> Portfolio project by Tony Mikityuk
> Part of: [tqny.github.io/Tony-s-Site](https://tqny.github.io/Tony-s-Site/)

---

## What is this?

WOYM (What's On Your Mind) is a personal web app for scheduling future voice conversations with an AI agent on any topic. Pick a topic, choose a conversation style, set a time — and the system researches the topic and calls you for a real-time voice conversation when it's time.

## Why it exists

Most AI interactions are reactive — you open a chatbot when you need something. WOYM flips this: you schedule a conversation in advance, the system prepares by researching your topic, and it initiates the call at the right time. The result is a conversation that feels intentional, timely, and informed — not like opening a chat window.

This project demonstrates real-time AI voice integration, system orchestration (scheduling → research → prompt engineering → voice delivery), and product thinking around a novel interaction pattern.

## What's in v1

- Schedule one-time voice conversations on any topic
- 5 conversation styles: Natural Segue, Direct Discussion, Coach, Brainstorm Partner, Challenger
- Automated topic preparation via live web research before each call
- Browser-based real-time voice conversation (OpenAI Realtime API + WebRTC)
- Incoming call UX at the scheduled time
- Clean, dark editorial UI

## What's intentionally not in v1

- Phone calls (architecture supports it — transport layer is abstracted)
- Recurring schedules
- Call recording, transcripts, or summaries
- Memory across conversations
- Multi-user support

## Architecture

```
Next.js (App Router) + TypeScript
├── Frontend: Dashboard, Schedule Form, Detail, Live Call, About
├── API Routes: CRUD, Topic Prep, Session Token Generation
├── Prisma + Turso (SQLite-compatible edge DB)
└── External: OpenAI Realtime API (voice), Tavily (web research)
```

Key design decision: the voice transport layer is abstracted behind a clean interface, so the same conversation engine can power browser WebRTC calls (v1) and outbound phone calls (v2) without changing conversation logic.

## Stack

Next.js 14+ · TypeScript · Tailwind CSS · Prisma · Turso · OpenAI Realtime API · Tavily · Vercel

## How to run

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add: OPENAI_API_KEY, TAVILY_API_KEY, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN

# Set up database
npx prisma db push

# Run dev server
npm run dev
```

## What this project demonstrates

- **Real-time AI integration** — WebRTC voice sessions with OpenAI Realtime API
- **System orchestration** — scheduling, automated web research, prompt construction, voice delivery as a coordinated pipeline
- **Prompt engineering** — 5 distinct conversation styles with carefully crafted system prompts, especially the "Natural Segue" mode
- **Architecture judgment** — transport abstraction, clean module boundaries, extensibility without overbuilding
- **Product thinking** — a novel interaction pattern (scheduled AI conversations) that solves a real UX problem (intentionality vs. reactive chat)
- **Design taste** — dark editorial aesthetic, calm scheduling experience, immersive live call screen

---

Built with AI-assisted development workflows using Claude Code.
