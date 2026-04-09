"use client";

import type { ConversationData } from "@/components/call-provider";

interface IncomingCallProps {
  conversation: ConversationData;
  onAccept: () => void;
  onDismiss: () => void;
}

const keyframes = `
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slide-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes ring-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
`;

const styleLabels: Record<string, string> = {
  natural_segue: "Natural Segue",
  direct: "Direct Discussion",
  coach: "Coach / Interviewer",
  brainstorm: "Brainstorm Partner",
  challenger: "Challenger / Debate",
};

/**
 * Incoming call notification overlay.
 * Shows topic, style, and accept/dismiss buttons.
 */
export function IncomingCall({ conversation, onAccept, onDismiss }: IncomingCallProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: keyframes }} />
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            animation: "fade-in 300ms ease-out forwards",
          }}
        />

        {/* Card */}
        <div
          className="relative z-10 flex flex-col items-center gap-8 p-10 rounded-2xl max-w-sm w-full mx-4"
          style={{
            backgroundColor: "var(--color-bg-surface)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
            animation: "slide-up 400ms ease-out forwards",
          }}
        >
          {/* Ringing indicator */}
          <div className="relative">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--color-accent-muted)",
                animation: "ring-pulse 1.5s ease-in-out infinite",
              }}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
          </div>

          {/* Call info */}
          <div className="text-center space-y-2">
            <p
              className="text-sm uppercase tracking-wider"
              style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}
            >
              Incoming Call
            </p>
            <h2
              className="text-2xl"
              style={{
                color: "var(--color-text-primary)",
                fontFamily: "var(--font-heading)",
              }}
            >
              {conversation.topic}
            </h2>
            <p
              className="text-sm"
              style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
            >
              {styleLabels[conversation.conversationStyle] ?? conversation.conversationStyle}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button
              onClick={onDismiss}
              className="w-16 h-16 rounded-full flex items-center justify-center transition-colors"
              style={{
                backgroundColor: "var(--color-bg-elevated)",
                color: "var(--color-text-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-bg-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-bg-elevated)";
              }}
              aria-label="Dismiss call"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <button
              onClick={onAccept}
              className="w-20 h-20 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-bg-primary)",
              }}
              aria-label="Accept call"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
