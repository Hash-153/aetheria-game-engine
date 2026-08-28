/**
 * DungeonAmbushTrigger.ts
 * Spatial proximity ambush triggers dropping concealed monsters from ceiling vents and shadows.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface AmbushSpawn {
  monsterType: string;
  spawnOffset: Vector2;
}

export class DungeonAmbushTrigger {
  public triggerCenter: Vector2;
  public triggerRadius: number;
  public spawns: AmbushSpawn[];
  public isTriggered: boolean = false;

  constructor(center: Vector2, radius: number = 60.0, spawns: AmbushSpawn[] = []) {
    this.triggerCenter = center.clone();
    this.triggerRadius = radius;
    this.spawns = spawns;
  }

  public checkTrigger(playerPos: Vector2): AmbushSpawn[] | null {
    if (this.isTriggered) return null;

    if (this.triggerCenter.distanceTo(playerPos) <= this.triggerRadius) {
      this.isTriggered = true;
      return this.spawns;
    }

    return null;
  }
}
