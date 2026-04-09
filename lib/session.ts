// TODO: Replace with real OpenAI session token

import { prisma } from "@/lib/db";
import { buildSystemPrompt } from "@/lib/prompts";
import type { ScheduledConversation, PreparedBrief } from "@prisma/client";

export interface SessionConfig {
  model: string;
  voice: string;
  systemPrompt: string;
  temperature: number;
}

export interface SessionResult {
  token: string;
  config: SessionConfig;
  sessionId: string;
}

type ConversationWithBrief = ScheduledConversation & {
  preparedBrief: PreparedBrief | null;
};

export async function buildSession(
  conversation: ConversationWithBrief
): Promise<SessionResult> {
  const systemPrompt = buildSystemPrompt(
    conversation.conversationStyle,
    conversation.topic,
    conversation.preparedBrief?.synthesizedBrief
  );

  // Create LiveSession record
  const liveSession = await prisma.liveSession.create({
    data: {
      conversationId: conversation.id,
      status: "connecting",
    },
  });

  // Update conversation status to in_progress
  await prisma.scheduledConversation.update({
    where: { id: conversation.id },
    data: { status: "in_progress" },
  });

  // TODO: Replace with real OpenAI ephemeral session token
  const mockToken = `mock-session-token-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    token: mockToken,
    config: {
      model: "gpt-4o-realtime-preview",
      voice: "alloy",
      systemPrompt,
      temperature: 0.8,
    },
    sessionId: liveSession.id,
  };
}

export async function endSession(sessionId: string): Promise<void> {
  const session = await prisma.liveSession.update({
    where: { id: sessionId },
    data: {
      status: "ended",
      endedAt: new Date(),
    },
  });

  await prisma.scheduledConversation.update({
    where: { id: session.conversationId },
    data: { status: "completed" },
  });
}
