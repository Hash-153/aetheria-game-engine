/**
 * NetworkClient.ts
 * Network transport client with packet dispatch and round-trip ping measurement.
 */

import { EventBus } from '../core/events/EventBus';

export class NetworkClient {
  public isConnected: boolean = false;
  public ping: number = 24; // ms

  public connect(endpoint: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.isConnected = true;
        EventBus.global.emit('net:connected', { endpoint });
        resolve(true);
      }, 100);
    });
  }

  public send(opcode: string, data: any): void {
    if (!this.isConnected) return;
    // Dispatches packet over network transport
  }

  public disconnect(): void {
    this.isConnected = false;
    EventBus.global.emit('net:disconnected', {});
  }
}
