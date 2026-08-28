/**
 * KrakenBossMechanics.ts
 * Multi-phase Naval Kraken boss mechanics, 8-tentacle spawns, and inward vortex pull physics.
 */

import { Vector2 } from '../../../core/math/Vector2';

export interface KrakenTentacle {
  id: number;
  position: Vector2;
  health: number;
  isSubmerged: boolean;
}

export class KrakenBossMechanics {
  public center: Vector2;
  public health: number = 20000;
  public tentacles: KrakenTentacle[] = [];
  public whirlpoolRadius: number = 60.0;
  public whirlpoolSuctionStrength: number = 15.0;

  constructor(center: Vector2) {
    this.center = center;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      this.tentacles.push({
        id: i,
        position: new Vector2(center.x + Math.cos(angle) * 35.0, center.y + Math.sin(angle) * 35.0),
        health: 2500,
        isSubmerged: false
      });
    }
  }

  public computeWhirlpoolPull(shipPos: Vector2): Vector2 {
    const diff = new Vector2(this.center.x - shipPos.x, this.center.y - shipPos.y);
    const dist = Math.sqrt(diff.x * diff.x + diff.y * diff.y);
    if (dist > this.whirlpoolRadius || dist === 0) return new Vector2(0, 0);

    const norm = new Vector2(diff.x / dist, diff.y / dist);
    const force = (1.0 - dist / this.whirlpoolRadius) * this.whirlpoolSuctionStrength;
    return new Vector2(norm.x * force, norm.y * force);
  }
}
