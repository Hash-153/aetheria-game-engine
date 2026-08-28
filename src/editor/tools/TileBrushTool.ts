/**
 * TileBrushTool.ts
 * Interactive Tile Painting and Flood Fill tool for the Level Editor.
 */

import { Vector2 } from '../../core/math/Vector2';

export class TileBrushTool {
  public selectedTileId: number = 1;
  public brushRadius: number = 1;

  public paint(grid: number[][], worldPos: Vector2, tileSize: number = 32): void {
    const gx = Math.floor(worldPos.x / tileSize);
    const gy = Math.floor(worldPos.y / tileSize);

    const height = grid.length;
    const width = grid[0].length;

    for (let dy = -this.brushRadius + 1; dy < this.brushRadius; dy++) {
      for (let dx = -this.brushRadius + 1; dx < this.brushRadius; dx++) {
        const nx = gx + dx;
        const ny = gy + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          grid[ny][nx] = this.selectedTileId;
        }
      }
    }
  }

  public floodFill(grid: number[][], worldPos: Vector2, tileSize: number = 32): void {
    const gx = Math.floor(worldPos.x / tileSize);
    const gy = Math.floor(worldPos.y / tileSize);

    const height = grid.length;
    const width = grid[0].length;

    if (gx < 0 || gx >= width || gy < 0 || gy >= height) return;
    const targetTile = grid[gy][gx];
    if (targetTile === this.selectedTileId) return;

    const queue: [number, number][] = [[gx, gy]];
    grid[gy][gx] = this.selectedTileId;

    while (queue.length > 0) {
      const [cx, cy] = queue.shift()!;
      const neighbors = [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]];

      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          if (grid[ny][nx] === targetTile) {
            grid[ny][nx] = this.selectedTileId;
            queue.push([nx, ny]);
          }
        }
      }
    }
  }
}
