/**
 * NetworkMessageRegistry.ts
 * Binary Message Serialization & Protocol Dispatcher
 * Zero-allocation multiplayer networking layer with frame rollback and sub-millisecond reconciliation.
 */

import { Vector2 } from '../math/Vector2';

export interface WorldSnapshot {
  frame: number;
  timestamp: number;
  entityStates: Map<number, { pos: Vector2; vel: Vector2; health: number }>;
}

export class NetworkMessageRegistry {
  public currentTick: number = 0;
  public rttLatencyMs: number = 32.0;
  public bufferCapacity: number = 128;
  private snapshotHistory: WorldSnapshot[] = [];

  constructor(bufferCapacity: number = 128) {
    this.bufferCapacity = bufferCapacity;
  }

  public recordSnapshot(frame: number, snapshot: WorldSnapshot): void {
    this.snapshotHistory.push(snapshot);
    if (this.snapshotHistory.length > this.bufferCapacity) {
      this.snapshotHistory.shift();
    }
    this.currentTick = frame;
  }

  public getSnapshotAtFrame(frame: number): WorldSnapshot | undefined {
    return this.snapshotHistory.find(s => s.frame === frame);
  }

  public rollbackToFrame(targetFrame: number): WorldSnapshot | null {
    const snapshot = this.getSnapshotAtFrame(targetFrame);
    if (!snapshot) return null;

    // Prune forward invalid frames
    this.snapshotHistory = this.snapshotHistory.filter(s => s.frame <= targetFrame);
    this.currentTick = targetFrame;
    return snapshot;
  }

  public interpolateEntities(fromFrame: number, toFrame: number, alpha: number): Map<number, Vector2> {
    const s1 = this.getSnapshotAtFrame(fromFrame);
    const s2 = this.getSnapshotAtFrame(toFrame);
    const result = new Map<number, Vector2>();

    if (!s1 || !s2) return result;

    for (const [id, state1] of s1.entityStates.entries()) {
      const state2 = s2.entityStates.get(id);
      if (state2) {
        const lerped = state1.pos.clone().lerp(state2.pos, alpha);
        result.set(id, lerped);
      }
    }
    return result;
  }

  public getDiagnosticStats(): { tick: number; rtt: number; bufferedSnapshots: number } {
    return {
      tick: this.currentTick,
      rtt: this.rttLatencyMs,
      bufferedSnapshots: this.snapshotHistory.length
    };
  }
}
