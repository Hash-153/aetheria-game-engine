/**
 * SensoryMemory.ts
 * AI Sensory Perception Memory Buffer with stimulus decay, confidence scoring, and last known position.
 */

import { Vector3 } from '../../core/math/Vector3';

export enum SenseType {
  SIGHT,
  HEARING,
  DAMAGE
}

export interface StimulusRecord {
  sourceEntityId: number;
  senseType: SenseType;
  position: Vector3;
  strength: number; // [0, 1]
  age: number;      // Seconds since detected
  confidence: number;
}

export class SensoryMemory {
  public memoryDuration: number = 8.0; // Keep in memory for 8 seconds
  public records = new Map<number, StimulusRecord>();

  public recordStimulus(sourceId: number, type: SenseType, position: Vector3, strength: number): void {
    this.records.set(sourceId, {
      sourceEntityId: sourceId,
      senseType: type,
      position: position.clone(),
      strength,
      age: 0,
      confidence: strength
    });
  }

  public update(deltaTime: number): void {
    for (const [id, rec] of this.records) {
      rec.age += deltaTime;
      rec.confidence = Math.max(0, rec.strength * (1.0 - rec.age / this.memoryDuration));

      if (rec.age >= this.memoryDuration) {
        this.records.delete(id);
      }
    }
  }

  public getRecord(sourceId: number): StimulusRecord | undefined {
    return this.records.get(sourceId);
  }
}
