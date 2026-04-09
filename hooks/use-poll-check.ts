"use client";

import { useEffect, useRef } from "react";
import { useCall } from "@/components/call-provider";
import type { CheckAction, ConversationData } from "@/components/call-provider";

const POLL_INTERVAL = 30_000; // 30 seconds

interface CheckResponse {
  action: CheckAction;
  conversation?: ConversationData;
}

/**
 * Polls GET /api/conversations/check every 30s.
 * Updates CallProvider state based on the server's timing decisions.
 */
export function usePollCheck() {
  const { handleCheckResult, accepted, connectionStatus } = useCall();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Don't poll while in an active call
    if (accepted && connectionStatus !== "ended" && connectionStatus !== "idle") {
      return;
    }

    async function poll() {
      try {
        const res = await fetch("/api/conversations/check");
        if (!res.ok) return;
        const data: CheckResponse = await res.json();
        handleCheckResult(data.action, data.conversation);
      } catch {
        // Silently ignore network errors during polling
      }
    }

    // Poll immediately on mount
    poll();

    // Then poll every 30s
    intervalRef.current = setInterval(poll, POLL_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [handleCheckResult, accepted, connectionStatus]);
}
