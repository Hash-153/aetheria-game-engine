/**
 * SnapshotInterpolation.ts
 * Client-side snapshot interpolation buffer for smooth multiplayer entity replication.
 */

import { Vector2 } from '../core/math/Vector2';

export interface EntitySnapshot {
  timestamp: number;
  position: Vector2;
  rotation: number;
}

export class SnapshotInterpolation {
  private buffer: EntitySnapshot[] = [];
  public interpolationDelay: number = 100; // ms

  public pushSnapshot(snapshot: EntitySnapshot): void {
    this.buffer.push(snapshot);
    if (this.buffer.length > 30) {
      this.buffer.shift();
    }
  }

  public sample(renderTime: number): { position: Vector2; rotation: number } | null {
    const targetTime = renderTime - this.interpolationDelay;

    if (this.buffer.length < 2) {
      return this.buffer.length === 1
        ? { position: this.buffer[0].position, rotation: this.buffer[0].rotation }
        : null;
    }

    for (let i = 0; i < this.buffer.length - 1; i++) {
      const s0 = this.buffer[i];
      const s1 = this.buffer[i + 1];

      if (targetTime >= s0.timestamp && targetTime <= s1.timestamp) {
        const t = (targetTime - s0.timestamp) / (s1.timestamp - s0.timestamp);
        return {
          position: Vector2.lerp(s0.position, s1.position, t),
          rotation: s0.rotation + (s1.rotation - s0.rotation) * t
        };
      }
    }

    const latest = this.buffer[this.buffer.length - 1];
    return { position: latest.position, rotation: latest.rotation };
  }
}
