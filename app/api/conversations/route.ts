import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const conversations = await prisma.scheduledConversation.findMany({
    orderBy: { scheduledAt: "asc" },
    include: { preparedBrief: true },
  });

  return NextResponse.json(conversations);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { topic, topic_notes, scheduled_at, timezone, conversation_style, delivery_mode } = body;

    if (!topic || !scheduled_at) {
      return NextResponse.json(
        { error: "topic and scheduled_at are required" },
        { status: 400 }
      );
    }

    const conversation = await prisma.scheduledConversation.create({
      data: {
        topic,
        topicNotes: topic_notes ?? null,
        scheduledAt: new Date(scheduled_at),
        timezone: timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
        conversationStyle: conversation_style ?? "direct",
        deliveryMode: delivery_mode ?? "browser",
        status: "scheduled",
      },
    });

    return NextResponse.json(conversation, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create conversation" },
      { status: 500 }
    );
  }
}
