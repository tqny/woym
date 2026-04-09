import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";

const styleLabels: Record<string, string> = {
  natural_segue: "Natural Segue",
  direct: "Direct",
  coach: "Coach",
  brainstorm: "Brainstorm",
  challenger: "Challenger",
};

function formatScheduledTime(scheduledAt: Date, timezone: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(scheduledAt));
  } catch {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(scheduledAt));
  }
}

interface ConversationCardProps {
  id: string;
  topic: string;
  scheduledAt: Date;
  timezone: string;
  conversationStyle: string;
  status: string;
}

export function ConversationCard({
  id,
  topic,
  scheduledAt,
  timezone,
  conversationStyle,
  status,
}: ConversationCardProps) {
  return (
    <Link
      href={`/conversations/${id}`}
      className="group block rounded-lg border border-border bg-bg-surface p-[var(--space-6)] shadow-sm transition-all duration-[var(--duration-normal)] ease-[var(--easing-default)] hover:bg-bg-elevated hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-[var(--space-4)]">
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-[length:var(--text-lg)] text-text-primary truncate">
            {topic}
          </h3>
          <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-[var(--space-3)] text-[length:var(--text-sm)] text-text-secondary">
            <time>{formatScheduledTime(scheduledAt, timezone)}</time>
            <span className="text-text-muted">&middot;</span>
            <span>{styleLabels[conversationStyle] ?? conversationStyle}</span>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>
    </Link>
  );
}
