/**
 * BossArenaGenerator.ts & ArenaHazardController.ts
 * Procedural Dynamic Boss Arenas with crumbling floor platforms and rising magma hazard zones.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface ArenaTile {
  x: number;
  y: number;
  isCrumbling: boolean;
  isSubmerged: boolean;
  fallDelay: number;
}

export class BossArenaGenerator {
  /** Generates a circular fighting platform of specified radius */
  public static generateCircularArena(radius: number): ArenaTile[] {
    const tiles: ArenaTile[] = [];

    for (let y = -radius; y <= radius; y++) {
      for (let x = -radius; x <= radius; x++) {
        if (x * x + y * y <= radius * radius) {
          tiles.push({
            x,
            y,
            isCrumbling: false,
            isSubmerged: false,
            fallDelay: 0
          });
        }
      }
    }

    return tiles;
  }
}

export class ArenaHazardController {
  public static triggerOuterRingCollapse(tiles: ArenaTile[], maxRadius: number, innerSafeRadius: number): void {
    for (const t of tiles) {
      const distSq = t.x * t.x + t.y * t.y;
      if (distSq > innerSafeRadius * innerSafeRadius) {
        t.isCrumbling = true;
        t.fallDelay = 3.0; // Crumble after 3 seconds
      }
    }
  }

  public static updateTiles(tiles: ArenaTile[], deltaTime: number): void {
    for (const t of tiles) {
      if (t.isCrumbling && !t.isSubmerged) {
        t.fallDelay -= deltaTime;
        if (t.fallDelay <= 0) {
          t.isSubmerged = true;
        }
      }
    }
  }
}
