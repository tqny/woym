"use client";

import { useCall } from "@/components/call-provider";
import { usePollCheck } from "@/hooks/use-poll-check";
import { IncomingCall } from "@/components/incoming-call";
import { LiveCallScreen } from "@/components/live-call-screen";

/**
 * Call overlay portal — renders at root layout level.
 * Orchestrates incoming call notification and live call screen.
 * Always mounted; renders nothing when no call is active.
 */
export function CallOverlay() {
  // Start polling
  usePollCheck();

  const {
    action,
    conversation,
    accepted,
    connectionStatus,
    callDuration,
    acceptCall,
    dismissCall,
    endCall,
  } = useCall();

  // Show live call screen when call is accepted
  if (accepted && conversation && connectionStatus !== "idle") {
    return (
      <LiveCallScreen
        topic={conversation.topic}
        connectionStatus={connectionStatus}
        callDuration={callDuration}
        onEndCall={endCall}
      />
    );
  }

  // Show incoming call notification
  if (action === "incoming_call" && conversation && !accepted) {
    return (
      <IncomingCall
        conversation={conversation}
        onAccept={acceptCall}
        onDismiss={dismissCall}
      />
    );
  }

  // Nothing to show
  return null;
}
