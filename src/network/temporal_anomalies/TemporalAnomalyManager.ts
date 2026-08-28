/**
 * TemporalAnomalyManager.ts
 * Realm-Wide Localized Time-Dilation Anomalies, Speed Multipliers, and Temporal Rifts.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface TemporalBubbleZone {
  zoneId: string;
  center: Vector3;
  radiusMeters: number;
  timeDilationScale: number; // 2.0 = fast forward, 0.5 = slow motion
  durationSecondsRemaining: number;
}

export class TemporalAnomalyManager {
  public bubbles = new Map<string, TemporalBubbleZone>();

  public spawnAnomaly(id: string, pos: Vector3, radius: number = 25.0, scale: number = 2.0, duration: number = 300): TemporalBubbleZone {
    const bubble: TemporalBubbleZone = {
      zoneId: id,
      center: pos.clone(),
      radiusMeters: radius,
      timeDilationScale: scale,
      durationSecondsRemaining: duration
    };

    this.bubbles.set(id, bubble);
    return bubble;
  }

  public getTimeScaleAtPosition(pos: Vector3): number {
    for (const b of this.bubbles.values()) {
      const dist = Math.sqrt(Math.pow(pos.x - b.center.x, 2) + Math.pow(pos.z - b.center.z, 2));
      if (dist <= b.radiusMeters) {
        return b.timeDilationScale;
      }
    }
    return 1.0; // Normal 1x time
  }

  public tickAnomalies(deltaTimeSec: number): void {
    for (const [id, b] of this.bubbles.entries()) {
      b.durationSecondsRemaining -= deltaTimeSec;
      if (b.durationSecondsRemaining <= 0) {
        this.bubbles.delete(id);
      }
    }
  }
}
