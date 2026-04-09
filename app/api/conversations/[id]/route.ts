import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const conversation = await prisma.scheduledConversation.findUnique({
    where: { id },
    include: { preparedBrief: true, liveSession: true },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(conversation);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const conversation = await prisma.scheduledConversation.findUnique({
    where: { id },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const { topic, topic_notes, scheduled_at, timezone, conversation_style, status } = body;

    // Only allow full field edits for scheduled conversations
    const isFieldEdit = topic !== undefined || topic_notes !== undefined || scheduled_at !== undefined || timezone !== undefined || conversation_style !== undefined;
    if (isFieldEdit && conversation.status !== "scheduled") {
      return NextResponse.json(
        { error: "Can only edit conversations with status 'scheduled'" },
        { status: 400 }
      );
    }

    const updated = await prisma.scheduledConversation.update({
      where: { id },
      data: {
        ...(topic !== undefined && { topic }),
        ...(topic_notes !== undefined && { topicNotes: topic_notes }),
        ...(scheduled_at !== undefined && { scheduledAt: new Date(scheduled_at) }),
        ...(timezone !== undefined && { timezone }),
        ...(conversation_style !== undefined && { conversationStyle: conversation_style }),
        ...(status !== undefined && { status }),
      },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Failed to update conversation" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const conversation = await prisma.scheduledConversation.findUnique({
    where: { id },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversation not found" },
      { status: 404 }
    );
  }

  await prisma.scheduledConversation.delete({ where: { id } });

  return new NextResponse(null, { status: 204 });
}
