"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ConversationActionsProps {
  id: string;
  status: string;
}

export default function ConversationActions({
  id,
  status,
}: ConversationActionsProps) {
  const router = useRouter();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCancel() {
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/conversations/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to cancel conversation.");
      }
      router.push("/");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to cancel conversation."
      );
      setDeleting(false);
      setConfirmCancel(false);
    }
  }

  const canEdit = status === "scheduled" || status === "ready";
  const isMissed = status === "missed";

  return (
    <div className="space-y-[var(--space-4)]">
      {error && (
        <div className="rounded-[var(--radius-md)] bg-[rgba(194,114,114,0.1)] border border-[color:var(--color-status-missed)] px-[var(--space-4)] py-[var(--space-3)] text-[length:var(--text-sm)] text-[color:var(--color-status-missed)]">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-[var(--space-3)]">
        {canEdit && (
          <Link
            href={`/new?edit=${id}`}
            className="rounded-[var(--radius-md)] bg-[var(--color-bg-elevated)] hover:bg-[var(--color-bg-hover)] text-[color:var(--color-text-primary)] px-[var(--space-6)] py-[var(--space-3)] text-[length:var(--text-sm)] transition-colors"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            Edit
          </Link>
        )}

        {canEdit && !confirmCancel && (
          <button
            onClick={() => setConfirmCancel(true)}
            className="rounded-[var(--radius-md)] border border-[color:var(--color-status-missed)] text-[color:var(--color-status-missed)] hover:bg-[rgba(194,114,114,0.1)] px-[var(--space-6)] py-[var(--space-3)] text-[length:var(--text-sm)] transition-colors"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            Cancel Conversation
          </button>
        )}

        {canEdit && confirmCancel && (
          <div className="flex items-center gap-[var(--space-3)]">
            <span className="text-[length:var(--text-sm)] text-[color:var(--color-text-muted)]">
              Are you sure?
            </span>
            <button
              onClick={handleCancel}
              disabled={deleting}
              className="rounded-[var(--radius-md)] bg-[var(--color-status-missed)] text-[color:var(--color-bg-primary)] px-[var(--space-4)] py-[var(--space-2)] text-[length:var(--text-sm)] transition-colors disabled:opacity-50"
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              {deleting ? "Cancelling..." : "Yes, cancel"}
            </button>
            <button
              onClick={() => setConfirmCancel(false)}
              className="rounded-[var(--radius-md)] bg-[var(--color-bg-elevated)] text-[color:var(--color-text-secondary)] px-[var(--space-4)] py-[var(--space-2)] text-[length:var(--text-sm)] transition-colors"
              style={{ transitionDuration: "var(--duration-fast)" }}
            >
              No
            </button>
          </div>
        )}

        {isMissed && (
          <Link
            href={`/new?reschedule=${id}`}
            className="rounded-[var(--radius-md)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[color:var(--color-bg-primary)] px-[var(--space-6)] py-[var(--space-3)] text-[length:var(--text-sm)] font-medium transition-colors"
            style={{ transitionDuration: "var(--duration-fast)" }}
          >
            Reschedule
          </Link>
        )}

        <Link
          href="/"
          className="rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] hover:bg-[var(--color-bg-elevated)] text-[color:var(--color-text-secondary)] px-[var(--space-6)] py-[var(--space-3)] text-[length:var(--text-sm)] transition-colors"
          style={{ transitionDuration: "var(--duration-fast)" }}
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
