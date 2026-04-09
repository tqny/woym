export type ConnectionStatus = "idle" | "connecting" | "active" | "ended" | "failed";

export interface SessionConfig {
  token: string;
  model: string;
  voice: string;
  systemPrompt: string;
  conversationId: string;
}

export interface VoiceTransport {
  initialize(config: SessionConfig): Promise<void>;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  onStatusChange(callback: (status: ConnectionStatus) => void): void;
  getStatus(): ConnectionStatus;
}
