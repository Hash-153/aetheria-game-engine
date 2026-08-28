/**
 * TacticalEvaluator.ts
 * Queries Influence Maps to locate safest retreat positions, flanking vectors, and ambush choke points.
 */

import { Vector2 } from '../../core/math/Vector2';
import { InfluenceMap } from './InfluenceMap';

export class TacticalEvaluator {
  /** Finds the grid position with lowest threat within a search radius */
  public static findSafestPosition(
    threatMap: InfluenceMap,
    currentPos: Vector2,
    searchRadius: number = 8
  ): Vector2 {
    const startGx = Math.floor(currentPos.x / threatMap.cellSize);
    const startGy = Math.floor(currentPos.y / threatMap.cellSize);

    let lowestThreat = Infinity;
    let bestGx = startGx;
    let bestGy = startGy;

    for (let dy = -searchRadius; dy <= searchRadius; dy++) {
      for (let dx = -searchRadius; dx <= searchRadius; dx++) {
        const gx = startGx + dx;
        const gy = startGy + dy;

        if (gx >= 0 && gx < threatMap.width && gy >= 0 && gy < threatMap.height) {
          const threat = threatMap.grid[gy * threatMap.width + gx];
          if (threat < lowestThreat) {
            lowestThreat = threat;
            bestGx = gx;
            bestGy = gy;
          }
        }
      }
    }

    return new Vector2(
      (bestGx + 0.5) * threatMap.cellSize,
      (bestGy + 0.5) * threatMap.cellSize
    );
  }
}
