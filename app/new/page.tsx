"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/top-nav";
import StyleSelector, {
  type ConversationStyle,
} from "@/components/style-selector";

export default function NewConversationPage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [topicNotes, setTopicNotes] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [conversationStyle, setConversationStyle] =
    useState<ConversationStyle>("direct");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!topic.trim()) {
      setError("Topic is required.");
      return;
    }
    if (!scheduledAt) {
      setError("Please select a date and time.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim(),
          topic_notes: topicNotes.trim() || null,
          scheduled_at: new Date(scheduledAt).toISOString(),
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          conversation_style: conversationStyle,
          delivery_mode: "browser",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to schedule conversation.");
      }

      const data = await res.json();
      router.push(`/conversations/${data.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to schedule conversation."
      );
      setSubmitting(false);
    }
  }

  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-[800px] px-[var(--space-6)] py-[var(--space-12)]">
        <h1 className="font-heading text-[length:var(--text-4xl)] text-[color:var(--color-text-primary)] mb-[var(--space-8)]">
          Schedule a Conversation
        </h1>

        <form onSubmit={handleSubmit} className="space-y-[var(--space-8)]">
          {/* Topic */}
          <div>
            <label
              htmlFor="topic"
              className="block font-heading text-[length:var(--text-lg)] text-[color:var(--color-text-primary)] mb-[var(--space-2)]"
            >
              Topic
            </label>
            <input
              id="topic"
              type="text"
              required
              placeholder="What do you want to talk about?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] px-[var(--space-4)] py-[var(--space-3)] text-[length:var(--text-lg)] text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none focus:border-[color:var(--color-accent)] transition-colors"
              style={{ transitionDuration: "var(--duration-fast)" }}
            />
          </div>

          {/* Topic Notes */}
          <div>
            <label
              htmlFor="topic-notes"
              className="block font-heading text-[length:var(--text-lg)] text-[color:var(--color-text-primary)] mb-[var(--space-2)]"
            >
              Notes{" "}
              <span className="text-[color:var(--color-text-muted)] text-[length:var(--text-sm)] font-body">
                (optional)
              </span>
            </label>
            <textarea
              id="topic-notes"
              rows={3}
              placeholder="Any specific angles, questions, or framing you'd like?"
              value={topicNotes}
              onChange={(e) => setTopicNotes(e.target.value)}
              className="w-full rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] px-[var(--space-4)] py-[var(--space-3)] text-[length:var(--text-base)] text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none focus:border-[color:var(--color-accent)] transition-colors resize-y"
              style={{ transitionDuration: "var(--duration-fast)" }}
            />
          </div>

          {/* Date/Time */}
          <div>
            <label
              htmlFor="scheduled-at"
              className="block font-heading text-[length:var(--text-lg)] text-[color:var(--color-text-primary)] mb-[var(--space-2)]"
            >
              Date &amp; Time
            </label>
            <input
              id="scheduled-at"
              type="datetime-local"
              required
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] px-[var(--space-4)] py-[var(--space-3)] text-[length:var(--text-base)] text-[color:var(--color-text-primary)] focus:outline-none focus:border-[color:var(--color-accent)] transition-colors [color-scheme:dark]"
              style={{ transitionDuration: "var(--duration-fast)" }}
            />
          </div>

          {/* Conversation Style */}
          <StyleSelector
            value={conversationStyle}
            onChange={setConversationStyle}
          />

          {/* Delivery Mode Badge */}
          <div>
            <span className="text-[length:var(--text-sm)] text-[color:var(--color-text-muted)] uppercase tracking-wider">
              Delivery
            </span>
            <div className="mt-[var(--space-2)] inline-flex items-center gap-[var(--space-2)] rounded-[var(--radius-full)] bg-[var(--color-bg-elevated)] px-[var(--space-4)] py-[var(--space-2)] text-[length:var(--text-sm)] text-[color:var(--color-text-secondary)]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              Browser Call
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-[var(--radius-md)] bg-[rgba(194,114,114,0.1)] border border-[color:var(--color-status-missed)] px-[var(--space-4)] py-[var(--space-3)] text-[length:var(--text-sm)] text-[color:var(--color-status-missed)]">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-[var(--radius-md)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[color:var(--color-bg-primary)] font-medium py-[var(--space-3)] px-[var(--space-6)] text-[length:var(--text-base)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            {submitting ? "Scheduling..." : "Schedule Conversation"}
          </button>
        </form>
      </main>
    </>
  );
}
