/**
 * CaravanEscortEventManager.ts
 * Realm-Wide Camel Caravan Escorts, Checkpoints, and Bandit Ambush Defense.
 */

import { Vector3 } from '../../core/math/Vector3';

export interface CaravanCheckpoint {
  checkpointIndex: number;
  position: Vector3;
  isReached: boolean;
  banditWaveCleared: boolean;
}

export class CaravanEscortEventManager {
  public eventName: string = 'The Royal Mirage Camel Caravan';
  public isCaravanActive: boolean = false;
  public caravanHealth: number = 5000;
  public checkpoints: CaravanCheckpoint[] = [];
  public currentCheckpointIndex: number = 0;

  constructor() {
    this.checkpoints.push({ checkpointIndex: 1, position: new Vector3(50, 0, 50), isReached: false, banditWaveCleared: false });
    this.checkpoints.push({ checkpointIndex: 2, position: new Vector3(120, 0, 120), isReached: false, banditWaveCleared: false });
    this.checkpoints.push({ checkpointIndex: 3, position: new Vector3(200, 0, 200), isReached: false, banditWaveCleared: false });
  }

  public startCaravan(): void {
    this.isCaravanActive = true;
    this.caravanHealth = 5000;
    this.currentCheckpointIndex = 0;
  }

  public reachNextCheckpoint(): { checkpointReached: number; isCompleted: boolean } {
    if (!this.isCaravanActive || this.currentCheckpointIndex >= this.checkpoints.length) {
      return { checkpointReached: -1, isCompleted: false };
    }

    const cp = this.checkpoints[this.currentCheckpointIndex];
    cp.isReached = true;
    cp.banditWaveCleared = true;
    this.currentCheckpointIndex++;

    const isCompleted = this.currentCheckpointIndex >= this.checkpoints.length;
    return { checkpointReached: cp.checkpointIndex, isCompleted };
  }
}
