import { prisma } from "@/lib/db";
import { TopNav } from "@/components/top-nav";
import { ConversationCard } from "@/components/conversation-card";
import { EmptyState } from "@/components/empty-state";
import Link from "next/link";

export default async function DashboardPage() {
  const conversations = await prisma.scheduledConversation.findMany({
    orderBy: { scheduledAt: "asc" },
  });

  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-[800px] px-[var(--space-6)] py-[var(--space-8)]">
        {conversations.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h1 className="font-heading text-[length:var(--text-3xl)] text-text-primary">
                Upcoming Conversations
              </h1>
              <Link
                href="/new"
                className="inline-flex items-center rounded-lg bg-accent px-[var(--space-4)] py-[var(--space-2)] text-[length:var(--text-sm)] font-medium text-bg-primary transition-colors duration-[var(--duration-fast)] hover:bg-accent-hover"
              >
                New Conversation
              </Link>
            </div>
            <div className="mt-[var(--space-6)] flex flex-col gap-[var(--space-4)]">
              {conversations.map((c) => (
                <ConversationCard
                  key={c.id}
                  id={c.id}
                  topic={c.topic}
                  scheduledAt={c.scheduledAt}
                  timezone={c.timezone}
                  conversationStyle={c.conversationStyle}
                  status={c.status}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
