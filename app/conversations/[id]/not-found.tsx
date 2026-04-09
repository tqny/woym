import Link from "next/link";
import { TopNav } from "@/components/top-nav";

export default function ConversationNotFound() {
  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-[800px] px-[var(--space-6)] py-[var(--space-16)] text-center">
        <h1 className="font-heading text-[length:var(--text-3xl)] text-[color:var(--color-text-primary)] mb-[var(--space-4)]">
          Conversation Not Found
        </h1>
        <p className="text-[length:var(--text-base)] text-[color:var(--color-text-secondary)] mb-[var(--space-8)]">
          This conversation doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/"
          className="inline-block rounded-[var(--radius-md)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[color:var(--color-bg-primary)] font-medium py-[var(--space-3)] px-[var(--space-6)] text-[length:var(--text-sm)] transition-colors"
          style={{ transitionDuration: "var(--duration-fast)" }}
        >
          Back to Dashboard
        </Link>
      </main>
    </>
  );
}
