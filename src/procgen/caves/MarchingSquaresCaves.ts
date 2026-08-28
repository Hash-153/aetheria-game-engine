/**
 * MarchingSquaresCaves.ts & CaveSpelunkingHazards.ts
 * 2D Marching Squares Organic Cave Generator and Subterranean Environmental Hazards.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface CaveLineSegment {
  from: Vector2;
  to: Vector2;
}

export class MarchingSquaresCaves {
  /** Generates smooth polygonal cave wall outline segments from a 2D scalar density grid */
  public static contourGrid(grid: number[][], isolevel: number = 0.5): CaveLineSegment[] {
    const segments: CaveLineSegment[] = [];
    const height = grid.length;
    const width = grid[0].length;

    for (let y = 0; y < height - 1; y++) {
      for (let x = 0; x < width - 1; x++) {
        const v0 = grid[y][x] >= isolevel ? 1 : 0;
        const v1 = grid[y][x + 1] >= isolevel ? 1 : 0;
        const v2 = grid[y + 1][x + 1] >= isolevel ? 1 : 0;
        const v3 = grid[y + 1][x] >= isolevel ? 1 : 0;

        const cellIndex = (v0 << 3) | (v1 << 2) | (v2 << 1) | v3;
        if (cellIndex === 0 || cellIndex === 15) continue; // Completely empty or completely solid

        const top = new Vector2(x + 0.5, y);
        const right = new Vector2(x + 1, y + 0.5);
        const bottom = new Vector2(x + 0.5, y + 1);
        const left = new Vector2(x, y + 0.5);

        switch (cellIndex) {
          case 1: segments.push({ from: left, to: bottom }); break;
          case 2: segments.push({ from: bottom, to: right }); break;
          case 3: segments.push({ from: left, to: right }); break;
          case 4: segments.push({ from: top, to: right }); break;
          case 5: segments.push({ from: left, to: top }, { from: bottom, to: right }); break;
          case 6: segments.push({ from: top, to: bottom }); break;
          case 7: segments.push({ from: left, to: top }); break;
          case 8: segments.push({ from: left, to: top }); break;
          case 9: segments.push({ from: top, to: bottom }); break;
          case 10: segments.push({ from: top, to: right }, { from: left, to: bottom }); break;
          case 11: segments.push({ from: top, to: right }); break;
          case 12: segments.push({ from: left, to: right }); break;
          case 13: segments.push({ from: bottom, to: right }); break;
          case 14: segments.push({ from: left, to: bottom }); break;
        }
      }
    }

    return segments;
  }
}

export class CaveSpelunkingHazards {
  public static readonly HAZARDS = [
    { type: 'hazard_falling_stalactite', damage: 45, triggerRadius: 25 },
    { type: 'hazard_sulfur_gas_pocket', damagePerSec: 15, radius: 60 },
    { type: 'hazard_slippery_ice_sheet', frictionMultiplier: 0.1, radius: 80 }
  ];
}
