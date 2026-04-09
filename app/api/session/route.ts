// TODO: Replace with real OpenAI session token

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { buildSession } from "@/lib/session";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversationId = body.conversationId || body.conversation_id;

    if (!conversationId) {
      return NextResponse.json(
        { error: "conversationId is required" },
        { status: 400 }
      );
    }

    const conversation = await prisma.scheduledConversation.findUnique({
      where: { id: conversationId },
      include: { preparedBrief: true },
    });

    if (!conversation) {
      return NextResponse.json(
        { error: "Conversation not found" },
        { status: 404 }
      );
    }

    const session = await buildSession(conversation);

    return NextResponse.json(session);
  } catch {
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
