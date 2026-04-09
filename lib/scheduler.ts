import type { ScheduledConversation } from "@prisma/client";

export type ConversationStatus =
  | "scheduled"
  | "preparing"
  | "ready"
  | "in_progress"
  | "completed"
  | "missed";

export type CheckAction = "none" | "preparing" | "incoming_call" | "missed";

const STATUS_LABELS: Record<ConversationStatus, string> = {
  scheduled: "Scheduled",
  preparing: "Preparing",
  ready: "Ready",
  in_progress: "In Progress",
  completed: "Completed",
  missed: "Missed",
};

const VALID_TRANSITIONS: Record<string, string[]> = {
  scheduled: ["preparing", "ready", "missed"],
  preparing: ["ready", "missed"],
  ready: ["in_progress", "missed"],
  in_progress: ["completed"],
  completed: [],
  missed: [],
};

const PREP_WINDOW_MS = 5 * 60 * 1000; // 5 minutes before scheduled time
const GRACE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes after scheduled time

export function getStatusLabel(status: string): string {
  return STATUS_LABELS[status as ConversationStatus] ?? status;
}

export function canTransitionTo(current: string, next: string): boolean {
  const allowed = VALID_TRANSITIONS[current];
  return allowed ? allowed.includes(next) : false;
}

export function checkConversationAction(
  conversation: Pick<ScheduledConversation, "status" | "scheduledAt">
): CheckAction {
  const now = Date.now();
  const scheduledTime = new Date(conversation.scheduledAt).getTime();

  const status = conversation.status as ConversationStatus;

  // If past grace window and still ready → missed
  if (status === "ready" && now >= scheduledTime + GRACE_WINDOW_MS) {
    return "missed";
  }

  // If ready and at/past scheduled time → incoming call
  if (status === "ready" && now >= scheduledTime) {
    return "incoming_call";
  }

  // If scheduled and within prep window (or past it) → preparing
  if (status === "scheduled" && now >= scheduledTime - PREP_WINDOW_MS) {
    return "preparing";
  }

  return "none";
}
