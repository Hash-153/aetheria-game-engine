/**
 * StimulusDispatcher.ts
 * Global environmental perception dispatcher broadcasting sounds and sight stimuli to AI listeners.
 */

import { Vector3 } from '../../core/math/Vector3';
import { SenseType } from './SensoryMemory';

export interface PerceptionListener {
  id: number;
  position: Vector3;
  onStimulus(sourceId: number, type: SenseType, pos: Vector3, strength: number): void;
}

export class StimulusDispatcher {
  private static listeners: PerceptionListener[] = [];

  public static register(listener: PerceptionListener): void {
    this.listeners.push(listener);
  }

  public static unregister(listenerId: number): void {
    this.listeners = this.listeners.filter(l => l.id !== listenerId);
  }

  public static emitNoise(sourceId: number, position: Vector3, loudness: number = 1.0, maxDistance: number = 30.0): void {
    for (const l of this.listeners) {
      if (l.id === sourceId) continue;
      const d = l.position.distanceTo(position);
      if (d <= maxDistance) {
        const falloff = 1.0 - d / maxDistance;
        l.onStimulus(sourceId, SenseType.HEARING, position, loudness * falloff);
      }
    }
  }
}
