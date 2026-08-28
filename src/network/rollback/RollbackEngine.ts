/**
 * RollbackEngine.ts
 * Deterministic State Rollback and Fast-Forward Resimulation Engine (GGPO Architecture).
 */

import { InputRingBuffer, FrameInput } from './InputRingBuffer';

export interface GameStateSnapshot {
  frame: number;
  data: string; // Serialized state json
  checksum: number;
}

export class RollbackEngine {
  public currentFrame: number = 0;
  public maxRollbackFrames: number = 8;
  public localInputs = new InputRingBuffer(64);
  public remoteInputs = new InputRingBuffer(64);
  public snapshots: Map<number, GameStateSnapshot> = new Map();

  public saveSnapshot(frame: number, serializeFn: () => string): void {
    const json = serializeFn();
    this.snapshots.set(frame, {
      frame,
      data: json,
      checksum: json.length
    });

    // Prune old snapshots
    if (this.snapshots.size > 32) {
      const minKey = Math.min(...Array.from(this.snapshots.keys()));
      this.snapshots.delete(minKey);
    }
  }

  public shouldRollback(remotePacketFrame: number): boolean {
    return remotePacketFrame < this.currentFrame && (this.currentFrame - remotePacketFrame) <= this.maxRollbackFrames;
  }

  public executeRollback(
    targetFrame: number,
    restoreFn: (data: string) => void,
    simulateFrameFn: (frame: number) => void
  ): void {
    const snapshot = this.snapshots.get(targetFrame);
    if (!snapshot) return;

    // 1. Restore authoritative state at targetFrame
    restoreFn(snapshot.data);

    // 2. Resimulate all intervening frames forward to currentFrame
    for (let f = targetFrame; f < this.currentFrame; f++) {
      simulateFrameFn(f);
    }
  }
}
