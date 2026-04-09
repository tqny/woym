import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { checkConversationAction } from "@/lib/scheduler";
import { prepareBrief } from "@/lib/topic-prep";

export async function GET() {
  // Find all active conversations (not completed/missed)
  const conversations = await prisma.scheduledConversation.findMany({
    where: {
      status: { in: ["scheduled", "preparing", "ready"] },
    },
    include: { preparedBrief: true },
    orderBy: { scheduledAt: "asc" },
  });

  let highestAction: "none" | "preparing" | "incoming_call" = "none";
  let actionConversation = null;

  for (const conversation of conversations) {
    const action = checkConversationAction(conversation);

    if (action === "missed") {
      // Update status to missed
      await prisma.scheduledConversation.update({
        where: { id: conversation.id },
        data: { status: "missed" },
      });
      continue;
    }

    if (action === "preparing") {
      // Trigger topic prep if not already done
      if (!conversation.preparedBrief) {
        try {
          await prisma.scheduledConversation.update({
            where: { id: conversation.id },
            data: { status: "preparing" },
          });

          const briefData = await prepareBrief(
            conversation.topic,
            conversation.topicNotes
          );

          await prisma.preparedBrief.create({
            data: {
              conversationId: conversation.id,
              sourceQueries: JSON.stringify(briefData.sourceQueries),
              synthesizedBrief: briefData.synthesizedBrief,
            },
          });

          await prisma.scheduledConversation.update({
            where: { id: conversation.id },
            data: { status: "ready" },
          });
        } catch {
          // Best-effort: if prep fails, set status to ready anyway
          await prisma.scheduledConversation.update({
            where: { id: conversation.id },
            data: { status: "ready" },
          });
        }
      } else {
        // Brief already exists, just update status
        if (conversation.status === "scheduled") {
          await prisma.scheduledConversation.update({
            where: { id: conversation.id },
            data: { status: "ready" },
          });
        }
      }

      if (highestAction === "none") {
        highestAction = "preparing";
        // Re-fetch to get updated data
        actionConversation = await prisma.scheduledConversation.findUnique({
          where: { id: conversation.id },
          include: { preparedBrief: true, liveSession: true },
        });
      }
    }

    if (action === "incoming_call") {
      highestAction = "incoming_call";
      actionConversation = await prisma.scheduledConversation.findUnique({
        where: { id: conversation.id },
        include: { preparedBrief: true, liveSession: true },
      });
    }
  }

  // Re-check: a conversation that was "preparing" during this request may now be "ready"
  // and qualify as incoming_call if enough time passed
  if (highestAction === "preparing" && actionConversation) {
    const freshAction = checkConversationAction(actionConversation);
    if (freshAction === "incoming_call") {
      highestAction = "incoming_call";
    }
  }

  return NextResponse.json({
    action: highestAction,
    conversation: actionConversation,
  });
}
