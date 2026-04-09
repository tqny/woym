"use client";

import { BreathingIndicator } from "@/components/breathing-indicator";
import type { ConnectionStatus } from "@/lib/transport/types";

interface LiveCallScreenProps {
  topic: string;
  connectionStatus: ConnectionStatus;
  callDuration: number;
  onEndCall: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Full-screen live call view.
 * Dark, immersive, minimal chrome. Centered breathing indicator.
 * Shows connection status, call duration, and end call button.
 */
export function LiveCallScreen({
  topic,
  connectionStatus,
  callDuration,
  onEndCall,
}: LiveCallScreenProps) {
  const isActive = connectionStatus === "active";
  const isConnecting = connectionStatus === "connecting";
  const isEnded = connectionStatus === "ended";
  const isFailed = connectionStatus === "failed";

  const statusLabel =
    isConnecting
      ? "Connecting…"
      : isActive
      ? "In Progress"
      : isEnded
      ? "Call Ended"
      : isFailed
      ? "Connection Failed"
      : "";

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between py-12 px-6"
      style={{
        backgroundColor: "var(--color-bg-primary)",
        animation: "fade-in 300ms ease-out forwards",
      }}
    >
      {/* Top: topic and status */}
      <div className="text-center space-y-2 max-w-md">
        <h1
          className="text-3xl md:text-4xl"
          style={{
            color: "var(--color-text-primary)",
            fontFamily: "var(--font-heading)",
          }}
        >
          {topic}
        </h1>
        <p
          className="text-sm uppercase tracking-wider"
          style={{
            color: isActive
              ? "var(--color-accent)"
              : isFailed
              ? "var(--color-status-missed)"
              : "var(--color-text-muted)",
            fontFamily: "var(--font-body)",
          }}
        >
          {statusLabel}
        </p>
      </div>

      {/* Center: breathing indicator */}
      <div className="flex-1 flex items-center justify-center">
        <BreathingIndicator connectionStatus={connectionStatus} />
      </div>

      {/* Bottom: duration + end call */}
      <div className="flex flex-col items-center gap-6">
        {(isActive || isEnded) && (
          <p
            className="text-lg tabular-nums"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "var(--font-body)",
            }}
          >
            {formatDuration(callDuration)}
          </p>
        )}

        {!isEnded && (
          <button
            onClick={onEndCall}
            className="w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "var(--color-status-missed)",
              color: "var(--color-text-primary)",
            }}
            aria-label="End call"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="none"
            >
              {/* Phone hang up icon */}
              <path d="M23.71 16.67C20.66 13.78 16.54 12 12 12S3.34 13.78.29 16.67c-.18.18-.29.43-.29.71s.11.53.29.71l2.48 2.48c.18.18.43.29.71.29.27 0 .52-.11.71-.29l2.79-2.79c.18-.18.29-.43.29-.71V14.5c1.6-.55 3.33-.85 5.02-.85s3.42.3 5.02.85v2.57c0 .28.11.53.29.71l2.79 2.79c.18.18.43.29.71.29.27 0 .52-.11.71-.29l2.48-2.48c.18-.18.29-.43.29-.71s-.11-.53-.29-.71z" />
            </svg>
          </button>
        )}

        {isFailed && (
          <p
            className="text-sm text-center max-w-xs"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "var(--font-body)",
            }}
          >
            Unable to connect. Please check your microphone permissions and try again.
          </p>
        )}
      </div>
    </div>
  );
}
