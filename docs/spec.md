# Spec — WOYM

> Primary product truth. All other docs derive from this.

## Product

WOYM (What's On Your Mind) is a single-user web app for scheduling future voice conversations with an AI agent on any topic. The user picks a topic, date/time, and conversation style. Before the call, the system researches the topic using live web data. At the scheduled time, the app presents an "incoming call" experience and the user connects for a real-time voice conversation with an AI that is informed, current, and adapted to the chosen style.

The key value is that the call feels intentional, timely, and conversational — not like opening a chatbot manually.

## Target User

Tony (single user). No multi-user architecture, no teams, no billing, no auth complexity.

## Success Criteria

- User can schedule a one-time conversation for a future date and time
- User can choose a topic and conversation style
- The system prepares fresh topic context before the call via web research
- At the scheduled time, the app presents an incoming call UX and the user connects
- The conversation feels natural and informed
- The UI is clean, simple, and pleasant to use
- Architecture cleanly separates transport from conversation logic for future phone support

## MVP Scope

### Must-haves

- Dashboard with upcoming scheduled conversations
- Schedule form: topic (required), optional topic notes/framing, date, time, conversation style selector with preview text, delivery mode as read-only badge ("Browser Call")
- Conversation detail page: topic, scheduled date/time, style, status, edit and cancel actions
- Status lifecycle: scheduled → preparing → ready → in progress → completed → missed
- Topic preparation via Tavily web research (automated, ~5 minutes before call)
- Incoming call UX at T-0 (notification + accept button)
- Live browser-based voice conversation via OpenAI Realtime API (WebRTC)
- Live call screen with breathing/pulse animation responding to speaking/listening state, connection status, end call button
- 5 conversation styles with distinct system prompts
- Browser notifications for upcoming calls
- About This Project page (dedicated page, top nav)

### Nice to have (v1.1)

- Past conversations list on dashboard
- Duration selector (informational only)
- Richer topic framing field
- Dark mode toggle (already dark by default)
- Conversation quality feedback after call
- "Call again" on a topic from detail page
- Toast notifications
- Graceful AI wrap-up at estimated duration
- Countdown/anticipation animation on detail page as call approaches

## Non-Goals

- No recurring schedules (v2)
- No phone call transport / PSTN (v2 — architecture supports it via transport abstraction)
- No call recording (v2)
- No transcripts or summaries (v2)
- No action item generation (v2)
- No cross-call memory or personalization (v2)
- No rescheduling via text/SMS (v2)
- No multi-user support, auth, or billing (not planned)
- No settings panel (v1.1 — no configurable settings needed yet)
- No note-taking UI

## Assumptions and Constraints

1. OpenAI Realtime API provides acceptable voice quality and latency for natural conversation
2. Tavily API can produce useful topic context across diverse subjects (from "AI industry" to "horses")
3. The user will have the browser open (or at least reachable via notification) near the scheduled call time — browser-based voice requires an active tab
4. A single conversation style is selected per call, not mixed mid-conversation
5. For v1 (browser-only), client-side polling is sufficient to trigger topic prep and call initiation — no server-side cron needed since the user must have the app open for browser voice anyway
6. Missed calls: if the user isn't available at the scheduled time, status moves to "missed" after a grace window (~10 minutes); user can manually trigger the conversation later from the detail page

## Conversation Styles

1. **Natural Segue** — The AI speaks naturally and gradually brings the preselected topic into conversation without revealing it was scheduled. Casual, socially natural. The hardest style to execute well and the most differentiated feature.
2. **Direct Scheduled Discussion** — The AI is straightforward about the purpose. "Hey, I wanted to talk with you about the current state of the AI industry."
3. **Coach / Interviewer** — The AI guides the discussion with thoughtful questions.
4. **Brainstorm Partner** — The AI collaborates and explores ideas with the user.
5. **Challenger / Debate Mode** — The AI pushes back, questions assumptions, and sharpens thinking.

### Behavior requirements (all styles)

- Conversational and natural, not robotic
- Realism matters more than formal structure
- Adapt to the flow of the conversation
- Use pre-call topic research to be informed, current, and interesting

## Data / State Model

### ScheduledConversation
- id
- topic (required)
- topic_notes (optional)
- scheduled_at (datetime)
- timezone
- conversation_style (enum: natural_segue | direct | coach | brainstorm | challenger)
- delivery_mode (enum: browser — extensible for phone in v2)
- status (enum: scheduled | preparing | ready | in_progress | completed | missed)
- created_at
- updated_at

### PreparedBrief
- id
- conversation_id (FK)
- source_queries (list of search queries used)
- synthesized_brief (the concise briefing for the AI)
- created_at

### LiveSession
- id
- conversation_id (FK)
- started_at
- ended_at
- status (enum: connecting | active | ended | failed)

## Auth / Access

None for MVP. Single-user app. API keys are environment variables.
