import { TopNav } from "@/components/top-nav";

export default function AboutPage() {
  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-[800px] px-[var(--space-6)] py-[var(--space-12)]">
        <h1 className="font-heading text-[length:var(--text-4xl)] text-[color:var(--color-text-primary)] mb-[var(--space-8)]">
          About This Project
        </h1>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            What is WOYM?
          </h2>
          <p className="text-[length:var(--text-lg)] text-[color:var(--color-text-secondary)] leading-relaxed mb-[var(--space-4)]">
            WOYM (What&apos;s On Your Mind) is a single-user web app for
            scheduling future voice conversations with an AI agent on any topic.
            You pick a topic, a date and time, and a conversation style. Before
            the call, the system researches your topic using live web data. At
            the scheduled time, you receive an incoming call experience and
            connect for a real-time voice conversation with an AI that is
            informed, current, and adapted to your chosen style.
          </p>
          <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed">
            The key value is that the call feels intentional, timely, and
            conversational &mdash; not like opening a chatbot manually.
          </p>
        </section>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            How It Works
          </h2>
          <ol className="space-y-[var(--space-4)] text-[color:var(--color-text-secondary)]">
            <li className="flex gap-[var(--space-3)]">
              <span className="text-[color:var(--color-accent)] font-heading text-[length:var(--text-xl)] shrink-0">
                1.
              </span>
              <div>
                <strong className="text-[color:var(--color-text-primary)]">
                  Schedule
                </strong>{" "}
                &mdash; Pick a topic, set a date and time, and choose one of
                five conversation styles.
              </div>
            </li>
            <li className="flex gap-[var(--space-3)]">
              <span className="text-[color:var(--color-accent)] font-heading text-[length:var(--text-xl)] shrink-0">
                2.
              </span>
              <div>
                <strong className="text-[color:var(--color-text-primary)]">
                  Research
                </strong>{" "}
                &mdash; About 5 minutes before the call, the system researches
                your topic with live web data to build a concise briefing.
              </div>
            </li>
            <li className="flex gap-[var(--space-3)]">
              <span className="text-[color:var(--color-accent)] font-heading text-[length:var(--text-xl)] shrink-0">
                3.
              </span>
              <div>
                <strong className="text-[color:var(--color-text-primary)]">
                  Incoming Call
                </strong>{" "}
                &mdash; At the scheduled time, you get an incoming call
                notification. Accept to connect.
              </div>
            </li>
            <li className="flex gap-[var(--space-3)]">
              <span className="text-[color:var(--color-accent)] font-heading text-[length:var(--text-xl)] shrink-0">
                4.
              </span>
              <div>
                <strong className="text-[color:var(--color-text-primary)]">
                  Conversation
                </strong>{" "}
                &mdash; A real-time voice conversation with an AI that is
                informed, current, and adapted to your chosen style.
              </div>
            </li>
          </ol>
        </section>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            The Concept
          </h2>
          <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed mb-[var(--space-4)]">
            Most AI tools are reactive &mdash; you open them when you need
            something. WOYM flips this: you schedule an intentional conversation
            for the future, and the AI comes to you, prepared and on time.
          </p>
          <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed">
            It&apos;s the difference between texting a chatbot and getting a
            phone call from someone who&apos;s done their homework on a topic
            you care about.
          </p>
        </section>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            V1 Scope
          </h2>
          <ul className="space-y-[var(--space-2)] text-[color:var(--color-text-secondary)]">
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Browser-based voice calls via WebRTC
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Single user &mdash; no auth, no teams, no billing
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Five distinct conversation styles (Natural Segue, Direct, Coach,
              Brainstorm, Challenger)
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Live web research via Tavily API for topic preparation
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Real-time voice via OpenAI Realtime API
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Transport abstraction ready for future phone support
            </li>
          </ul>
        </section>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            Architecture Highlights
          </h2>
          <div className="grid gap-[var(--space-4)]">
            {[
              {
                title: "Next.js App Router",
                desc: "Full-stack in one project. API routes for backend logic, React for UI.",
              },
              {
                title: "WebRTC Voice",
                desc: "Real-time STT + LLM + TTS pipeline via OpenAI Realtime API. Low latency, custom system prompts.",
              },
              {
                title: "Web Research Preparation",
                desc: "Tavily API searches produce concise topic briefings before each call.",
              },
              {
                title: "Transport Abstraction",
                desc: "VoiceTransport interface separates conversation logic from audio delivery. Browser today, phone tomorrow.",
              },
              {
                title: "Server-Side Timing",
                desc: "Polling endpoint with server-side logic avoids client clock drift. The server decides what happens next.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] p-[var(--space-4)]"
              >
                <h3 className="font-heading text-[length:var(--text-base)] text-[color:var(--color-text-primary)] mb-[var(--space-1)]">
                  {item.title}
                </h3>
                <p className="text-[length:var(--text-sm)] text-[color:var(--color-text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-[var(--space-12)]">
          <h2 className="font-heading text-[length:var(--text-2xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
            What It Demonstrates
          </h2>
          <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed mb-[var(--space-4)]">
            This project demonstrates full-stack product development: from
            product spec through architecture to implementation. It integrates
            real-time audio, AI-powered web research, a scheduling engine, and a
            polished dark editorial UI &mdash; all in a cohesive, single-user
            experience.
          </p>
          <ul className="space-y-[var(--space-2)] text-[color:var(--color-text-secondary)]">
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Product thinking: clear scope, honest non-goals, user-centered
              design
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              API integration: OpenAI Realtime (voice), Tavily (research), Turso
              (database)
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Real-time audio: WebRTC connection management, transport
              abstraction
            </li>
            <li className="flex items-start gap-[var(--space-2)]">
              <span className="text-[color:var(--color-accent)] mt-1.5 shrink-0">
                &bull;
              </span>
              Architecture: clean module boundaries, swap points, graceful
              degradation
            </li>
          </ul>
        </section>

        <section className="border-t border-[color:var(--color-border)] pt-[var(--space-8)]">
          <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed">
            Built by{" "}
            <span className="text-[color:var(--color-text-primary)] font-medium">
              Tony Mikityuk
            </span>{" "}
            as part of his{" "}
            <a
              href="https://tqny.github.io/Tony-s-Site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--color-accent)] hover:text-[color:var(--color-accent-hover)] underline underline-offset-4 transition-colors"
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              portfolio
            </a>
            .
          </p>
        </section>
      </main>
    </>
  );
}
