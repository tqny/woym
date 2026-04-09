import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { TopNav } from "@/components/top-nav";
import { StatusBadge } from "@/components/status-badge";
import ConversationActions from "./actions";

const STYLE_LABELS: Record<string, string> = {
  natural_segue: "Natural Segue",
  direct: "Direct Discussion",
  coach: "Coach / Interviewer",
  brainstorm: "Brainstorm Partner",
  challenger: "Challenger / Debate",
};

function formatLocalTime(date: Date, timezone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function formatDuration(start: Date, end: Date): string {
  const diffMs = end.getTime() - start.getTime();
  const minutes = Math.floor(diffMs / 60000);
  const seconds = Math.floor((diffMs % 60000) / 1000);
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

export default async function ConversationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const conversation = await prisma.scheduledConversation.findUnique({
    where: { id },
    include: {
      preparedBrief: true,
      liveSession: true,
    },
  });

  if (!conversation) {
    notFound();
  }

  const scheduledTime = formatLocalTime(
    conversation.scheduledAt,
    conversation.timezone
  );

  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-[800px] px-[var(--space-6)] py-[var(--space-12)]">
        {/* Header */}
        <div className="mb-[var(--space-8)]">
          <div className="flex items-center gap-[var(--space-3)] mb-[var(--space-3)]">
            <StatusBadge status={conversation.status} />
            <span className="text-[length:var(--text-sm)] text-[color:var(--color-text-muted)]">
              {STYLE_LABELS[conversation.conversationStyle] ??
                conversation.conversationStyle}
            </span>
          </div>
          <h1 className="font-heading text-[length:var(--text-4xl)] text-[color:var(--color-text-primary)] mb-[var(--space-3)]">
            {conversation.topic}
          </h1>
          <p className="text-[length:var(--text-lg)] text-[color:var(--color-text-secondary)]">
            {scheduledTime}
          </p>
        </div>

        {/* Info Cards */}
        <div className="space-y-[var(--space-4)] mb-[var(--space-8)]">
          {/* Delivery Mode */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] p-[var(--space-4)]">
            <span className="text-[length:var(--text-xs)] text-[color:var(--color-text-muted)] uppercase tracking-wider">
              Delivery
            </span>
            <div className="mt-[var(--space-1)] flex items-center gap-[var(--space-2)] text-[color:var(--color-text-secondary)]">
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
              <span className="text-[length:var(--text-sm)]">Browser Call</span>
            </div>
          </div>

          {/* Topic Notes */}
          {conversation.topicNotes && (
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] p-[var(--space-4)]">
              <span className="text-[length:var(--text-xs)] text-[color:var(--color-text-muted)] uppercase tracking-wider">
                Notes
              </span>
              <p className="mt-[var(--space-2)] text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed whitespace-pre-wrap">
                {conversation.topicNotes}
              </p>
            </div>
          )}

          {/* Prepared Brief */}
          {conversation.preparedBrief && (
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] p-[var(--space-4)]">
              <span className="text-[length:var(--text-xs)] text-[color:var(--color-text-muted)] uppercase tracking-wider">
                Research Brief
              </span>
              <p className="mt-[var(--space-2)] text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] leading-relaxed whitespace-pre-wrap">
                {conversation.preparedBrief.synthesizedBrief}
              </p>
              <div className="mt-[var(--space-3)] flex flex-wrap gap-[var(--space-2)]">
                {JSON.parse(
                  conversation.preparedBrief.sourceQueries
                ).map((query: string, i: number) => (
                  <span
                    key={i}
                    className="inline-block rounded-[var(--radius-full)] bg-[var(--color-bg-elevated)] px-[var(--space-3)] py-[var(--space-1)] text-[length:var(--text-xs)] text-[color:var(--color-text-muted)]"
                  >
                    {query}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Live Session Info */}
          {conversation.liveSession && (
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] border border-[color:var(--color-border)] p-[var(--space-4)]">
              <span className="text-[length:var(--text-xs)] text-[color:var(--color-text-muted)] uppercase tracking-wider">
                Call Session
              </span>
              <div className="mt-[var(--space-2)] space-y-[var(--space-2)] text-[length:var(--text-sm)] text-[color:var(--color-text-secondary)]">
                <div className="flex justify-between">
                  <span>Started</span>
                  <span className="text-[color:var(--color-text-primary)]">
                    {formatLocalTime(
                      conversation.liveSession.startedAt,
                      conversation.timezone
                    )}
                  </span>
                </div>
                {conversation.liveSession.endedAt && (
                  <>
                    <div className="flex justify-between">
                      <span>Ended</span>
                      <span className="text-[color:var(--color-text-primary)]">
                        {formatLocalTime(
                          conversation.liveSession.endedAt,
                          conversation.timezone
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration</span>
                      <span className="text-[color:var(--color-accent)]">
                        {formatDuration(
                          conversation.liveSession.startedAt,
                          conversation.liveSession.endedAt
                        )}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <ConversationActions
          id={conversation.id}
          status={conversation.status}
        />
      </main>
    </>
  );
}
