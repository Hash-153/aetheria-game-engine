/**
 * TerrainSculptTool.ts
 * 3D Terrain Heightmap Sculpting Brush (Raise, Lower, Smooth, Flatten).
 */

import { Vector2 } from '../../core/math/Vector2';

export enum SculptMode {
  RAISE,
  LOWER,
  SMOOTH,
  FLATTEN
}

export class TerrainSculptTool {
  public mode: SculptMode = SculptMode.RAISE;
  public radius: number = 5;
  public strength: number = 0.5;
  public targetHeight: number = 10.0;

  public apply(heightmap: number[][], centerGrid: Vector2): void {
    const height = heightmap.length;
    const width = heightmap[0].length;
    const r = this.radius;

    const minX = Math.max(0, Math.floor(centerGrid.x - r));
    const maxX = Math.min(width - 1, Math.ceil(centerGrid.x + r));
    const minY = Math.max(0, Math.floor(centerGrid.y - r));
    const maxY = Math.min(height - 1, Math.ceil(centerGrid.y + r));

    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const dist = Math.sqrt((x - centerGrid.x) ** 2 + (y - centerGrid.y) ** 2);
        if (dist > r) continue;

        // Cosine smooth falloff
        const falloff = 0.5 * (1 + Math.cos((dist / r) * Math.PI));
        const delta = this.strength * falloff;

        switch (this.mode) {
          case SculptMode.RAISE:
            heightmap[y][x] += delta;
            break;
          case SculptMode.LOWER:
            heightmap[y][x] = Math.max(0, heightmap[y][x] - delta);
            break;
          case SculptMode.FLATTEN:
            heightmap[y][x] += (this.targetHeight - heightmap[y][x]) * delta;
            break;
          case SculptMode.SMOOTH: {
            let avg = 0;
            let count = 0;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const nx = x + dx, ny = y + dy;
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  avg += heightmap[ny][nx];
                  count++;
                }
              }
            }
            avg /= count;
            heightmap[y][x] += (avg - heightmap[y][x]) * delta;
            break;
          }
        }
      }
    }
  }
}
