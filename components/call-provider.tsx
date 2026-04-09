"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import type { ConnectionStatus, VoiceTransport } from "@/lib/transport/types";

export type CheckAction = "none" | "preparing" | "incoming_call";

export interface ConversationData {
  id: string;
  topic: string;
  topicNotes: string | null;
  scheduledAt: string;
  timezone: string;
  conversationStyle: string;
  status: string;
  preparedBrief?: {
    synthesizedBrief: string;
  } | null;
}

interface CallState {
  /** The current action from the /check endpoint */
  action: CheckAction;
  /** The conversation associated with the current action */
  conversation: ConversationData | null;
  /** Whether the user has accepted the incoming call */
  accepted: boolean;
  /** WebRTC connection status */
  connectionStatus: ConnectionStatus;
  /** Call duration in seconds (while active) */
  callDuration: number;
}

interface CallContextValue extends CallState {
  /** Update state from /check polling result */
  handleCheckResult: (action: CheckAction, conversation?: ConversationData) => void;
  /** Accept the incoming call */
  acceptCall: () => Promise<void>;
  /** Dismiss the incoming call notification */
  dismissCall: () => void;
  /** End the active call */
  endCall: () => Promise<void>;
}

const CallContext = createContext<CallContextValue | null>(null);

export function useCall(): CallContextValue {
  const ctx = useContext(CallContext);
  if (!ctx) {
    throw new Error("useCall must be used within a CallProvider");
  }
  return ctx;
}

export function CallProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CallState>({
    action: "none",
    conversation: null,
    accepted: false,
    connectionStatus: "idle",
    callDuration: 0,
  });

  const transportRef = useRef<VoiceTransport | null>(null);
  const durationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startDurationTimer = useCallback(() => {
    if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
    setState((prev) => ({ ...prev, callDuration: 0 }));
    durationIntervalRef.current = setInterval(() => {
      setState((prev) => ({ ...prev, callDuration: prev.callDuration + 1 }));
    }, 1000);
  }, []);

  const stopDurationTimer = useCallback(() => {
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
  }, []);

  const handleCheckResult = useCallback(
    (action: CheckAction, conversation?: ConversationData) => {
      setState((prev) => {
        // Don't override an active call with polling results
        if (prev.accepted && prev.connectionStatus !== "ended") {
          return prev;
        }
        return {
          ...prev,
          action,
          conversation: conversation ?? prev.conversation,
        };
      });

      // Request browser notification for incoming call
      if (action === "incoming_call" && typeof window !== "undefined") {
        requestNotification(conversation?.topic ?? "Upcoming conversation");
      }
    },
    []
  );

  const acceptCall = useCallback(async () => {
    if (!state.conversation) return;

    setState((prev) => ({
      ...prev,
      accepted: true,
      connectionStatus: "connecting",
    }));

    try {
      // Fetch session token from API
      const res = await fetch("/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation_id: state.conversation.id }),
      });

      if (!res.ok) {
        throw new Error("Failed to create session");
      }

      const sessionData = await res.json();

      // Dynamic import of transport (lazy-loaded)
      const { BrowserTransport } = await import("@/lib/transport/browser");
      const transport = new BrowserTransport();
      transportRef.current = transport;

      transport.onStatusChange((status) => {
        setState((prev) => ({ ...prev, connectionStatus: status }));
        if (status === "active") {
          startDurationTimer();
        }
        if (status === "ended" || status === "failed") {
          stopDurationTimer();
        }
      });

      await transport.initialize({
        token: sessionData.token,
        model: sessionData.config.model,
        voice: sessionData.config.voice,
        systemPrompt: sessionData.config.systemPrompt,
        conversationId: state.conversation.id,
      });

      await transport.connect();
    } catch (error) {
      console.error("Failed to connect call:", error);
      setState((prev) => ({ ...prev, connectionStatus: "failed" }));
      stopDurationTimer();
    }
  }, [state.conversation, startDurationTimer, stopDurationTimer]);

  const dismissCall = useCallback(() => {
    setState((prev) => ({
      ...prev,
      action: "none",
      conversation: null,
      accepted: false,
      connectionStatus: "idle",
    }));
  }, []);

  const endCall = useCallback(async () => {
    stopDurationTimer();

    if (transportRef.current) {
      await transportRef.current.disconnect();
      transportRef.current = null;
    }

    // Update conversation status to completed
    if (state.conversation) {
      try {
        await fetch(`/api/conversations/${state.conversation.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "completed" }),
        });
      } catch (error) {
        console.error("Failed to update conversation status:", error);
      }
    }

    setState((prev) => ({
      ...prev,
      connectionStatus: "ended",
    }));

    // Reset state after brief delay so UI can show "call ended"
    setTimeout(() => {
      setState({
        action: "none",
        conversation: null,
        accepted: false,
        connectionStatus: "idle",
        callDuration: 0,
      });
    }, 3000);
  }, [state.conversation, stopDurationTimer]);

  return (
    <CallContext.Provider
      value={{
        ...state,
        handleCheckResult,
        acceptCall,
        dismissCall,
        endCall,
      }}
    >
      {children}
    </CallContext.Provider>
  );
}

function requestNotification(topic: string) {
  if (typeof window === "undefined") return;
  if (!("Notification" in window)) return;

  if (Notification.permission === "granted") {
    new Notification("WOYM — Incoming Call", {
      body: `Your conversation about "${topic}" is ready.`,
    });
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        new Notification("WOYM — Incoming Call", {
          body: `Your conversation about "${topic}" is ready.`,
        });
      }
    });
  }
}
