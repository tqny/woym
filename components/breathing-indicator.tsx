"use client";

import type { ConnectionStatus } from "@/lib/transport/types";

interface BreathingIndicatorProps {
  connectionStatus: ConnectionStatus;
}

const keyframes = `
@keyframes breathing-outer {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.15); opacity: 0.6; }
}
@keyframes breathing-middle {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.1); opacity: 0.7; }
}
@keyframes pulse-slow {
  0%, 100% { opacity: 0.2; transform: scale(0.95); }
  50% { opacity: 0.5; transform: scale(1.05); }
}
@keyframes ring-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slide-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

/**
 * Animated breathing/pulse indicator for the live call screen.
 * Responds to connection state:
 * - connecting: slow pulse
 * - active: breathing animation (scales gently)
 * - ended/failed: static, faded
 */
export function BreathingIndicator({ connectionStatus }: BreathingIndicatorProps) {
  const isActive = connectionStatus === "active";
  const isConnecting = connectionStatus === "connecting";
  const isEnded = connectionStatus === "ended" || connectionStatus === "failed";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: keyframes }} />
      <div className="relative flex items-center justify-center">
        {/* Outer glow rings */}
        <div
          className="absolute rounded-full"
          style={{
            width: "280px",
            height: "280px",
            background:
              "radial-gradient(circle, var(--color-accent-muted) 0%, transparent 70%)",
            animation: isActive
              ? "breathing-outer 4s ease-in-out infinite"
              : isConnecting
              ? "pulse-slow 2.5s ease-in-out infinite"
              : "none",
            opacity: isActive || isConnecting ? undefined : 0,
            transition: "opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, var(--color-accent-muted) 0%, transparent 70%)",
            animation: isActive
              ? "breathing-middle 4s ease-in-out infinite 0.5s"
              : isConnecting
              ? "pulse-slow 2.5s ease-in-out infinite 0.3s"
              : "none",
            opacity: isActive || isConnecting ? undefined : 0,
            transition: "opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />

        {/* Core circle */}
        <div
          className="relative rounded-full flex items-center justify-center"
          style={{
            width: "120px",
            height: "120px",
            background: isActive
              ? "var(--color-accent)"
              : "var(--color-bg-elevated)",
            boxShadow: isActive
              ? "0 0 60px var(--color-accent-muted)"
              : "0 4px 12px rgba(0, 0, 0, 0.4)",
            opacity: isEnded ? 0.4 : 1,
            transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {isConnecting && (
            <div className="flex gap-1">
              <span
                className="block w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: "var(--color-text-secondary)",
                  animationDelay: "0ms",
                }}
              />
              <span
                className="block w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: "var(--color-text-secondary)",
                  animationDelay: "150ms",
                }}
              />
              <span
                className="block w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: "var(--color-text-secondary)",
                  animationDelay: "300ms",
                }}
              />
            </div>
          )}

          {isActive && (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-bg-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          )}

          {isEnded && (
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-text-muted)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          )}
        </div>
      </div>
    </>
  );
}
