import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { prepareBrief } from "@/lib/topic-prep";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { conversation_id } = body;

    if (!conversation_id) {
      return NextResponse.json(
        { error: "conversation_id is required" },
        { status: 400 }
      );
    }

    const conversation = await prisma.scheduledConversation.findUnique({
      where: { id: conversation_id },
      include: { preparedBrief: true },
    });

    if (!conversation) {
      return NextResponse.json(
        { error: "Conversation not found" },
        { status: 404 }
      );
    }

    // If brief already exists, return it
    if (conversation.preparedBrief) {
      return NextResponse.json(conversation.preparedBrief);
    }

    // Update status to preparing
    await prisma.scheduledConversation.update({
      where: { id: conversation_id },
      data: { status: "preparing" },
    });

    const briefData = await prepareBrief(
      conversation.topic,
      conversation.topicNotes
    );

    const brief = await prisma.preparedBrief.create({
      data: {
        conversationId: conversation_id,
        sourceQueries: JSON.stringify(briefData.sourceQueries),
        synthesizedBrief: briefData.synthesizedBrief,
      },
    });

    // Update status to ready
    await prisma.scheduledConversation.update({
      where: { id: conversation_id },
      data: { status: "ready" },
    });

    return NextResponse.json(brief);
  } catch {
    return NextResponse.json(
      { error: "Failed to prepare brief" },
      { status: 500 }
    );
  }
}
