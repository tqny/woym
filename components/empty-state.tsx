import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-[var(--space-16)] text-center">
      <p className="font-heading text-[length:var(--text-2xl)] text-text-muted">
        No conversations scheduled yet
      </p>
      <p className="mt-[var(--space-3)] text-[length:var(--text-sm)] text-text-muted">
        Schedule your first conversation to get started
      </p>
      <Link
        href="/new"
        className="mt-[var(--space-8)] inline-flex items-center rounded-lg bg-accent px-[var(--space-6)] py-[var(--space-3)] text-[length:var(--text-sm)] font-medium text-bg-primary transition-colors duration-[var(--duration-fast)] hover:bg-accent-hover"
      >
        New Conversation
      </Link>
    </div>
  );
}
