/**
 * NavalFleetEncounter.ts & KrakenBossMechanics.ts
 * High-Seas Pirate Encounters and Multi-Tentacle Kraken Boss Battle Mechanics.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { Vector2 } from '../../../core/math/Vector2';

export interface KrakenTentacle {
  id: number;
  position: Vector3;
  health: number;
  maxHealth: number;
  isSubmerged: boolean;
  attackCooldown: number;
}

export class KrakenBossMechanics {
  public tentacles: KrakenTentacle[] = [];
  public whirlpoolCenter: Vector2;
  public whirlpoolRadius: number = 80.0;
  public whirlpoolStrength: number = 15.0;

  constructor(center: Vector2) {
    this.whirlpoolCenter = center.clone();
    this.spawnTentacles();
  }

  private spawnTentacles(): void {
    const tentacleCount = 8;
    for (let i = 0; i < tentacleCount; i++) {
      const angle = (i / tentacleCount) * 2 * Math.PI;
      const x = this.whirlpoolCenter.x + Math.cos(angle) * 40.0;
      const z = this.whirlpoolCenter.y + Math.sin(angle) * 40.0;

      this.tentacles.push({
        id: i,
        position: new Vector3(x, 0, z),
        health: 450,
        maxHealth: 450,
        isSubmerged: false,
        attackCooldown: Math.random() * 3.0
      });
    }
  }

  /** Computes inward suction force applied to ships inside the whirlpool */
  public computeWhirlpoolPull(shipPos: Vector2): Vector2 {
    const toCenter = Vector2.subtract(this.whirlpoolCenter, shipPos);
    const dist = toCenter.length();

    if (dist > this.whirlpoolRadius || dist === 0) {
      return new Vector2();
    }

    const falloff = 1.0 - dist / this.whirlpoolRadius;
    return toCenter.normalize().scale(this.whirlpoolStrength * falloff);
  }
}
