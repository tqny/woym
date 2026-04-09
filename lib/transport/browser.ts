// TODO: Replace with real OpenAI Realtime WebRTC
import type { VoiceTransport, SessionConfig, ConnectionStatus } from "./types";

/**
 * Mock browser transport that simulates WebRTC call states on timers.
 * Implements the same VoiceTransport interface the real integration will use.
 */
export class BrowserTransport implements VoiceTransport {
  private status: ConnectionStatus = "idle";
  private statusCallback: ((status: ConnectionStatus) => void) | null = null;
  private connectTimer: ReturnType<typeof setTimeout> | null = null;
  private config: SessionConfig | null = null;

  async initialize(config: SessionConfig): Promise<void> {
    this.config = config;
    this.setStatus("idle");
  }

  async connect(): Promise<void> {
    this.setStatus("connecting");

    // Simulate WebRTC connection delay (1.5s)
    await new Promise<void>((resolve, reject) => {
      this.connectTimer = setTimeout(() => {
        this.connectTimer = null;
        this.setStatus("active");
        resolve();
      }, 1500);
    });
  }

  async disconnect(): Promise<void> {
    if (this.connectTimer) {
      clearTimeout(this.connectTimer);
      this.connectTimer = null;
    }
    this.setStatus("ended");
    this.config = null;
  }

  onStatusChange(callback: (status: ConnectionStatus) => void): void {
    this.statusCallback = callback;
  }

  getStatus(): ConnectionStatus {
    return this.status;
  }

  private setStatus(status: ConnectionStatus): void {
    this.status = status;
    this.statusCallback?.(status);
  }
}
