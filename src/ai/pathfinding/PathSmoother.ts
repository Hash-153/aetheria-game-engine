/**
 * PathSmoother.ts
 * Line-of-Sight Raycast path smoothing (String-Pulling).
 * Removes unnecessary intermediate zig-zag waypoints from grid A* paths.
 */

import { Vector2 } from '../../core/math/Vector2';

export class PathSmoother {
  public static smoothPath(grid: number[][], path: Vector2[]): Vector2[] {
    if (path.length <= 2) return path;

    const smoothed: Vector2[] = [path[0]];
    let currentIdx = 0;

    while (currentIdx < path.length - 1) {
      let furthestVisibleIdx = currentIdx + 1;

      for (let i = path.length - 1; i > currentIdx + 1; i--) {
        if (this.hasLineOfSight(grid, path[currentIdx], path[i])) {
          furthestVisibleIdx = i;
          break;
        }
      }

      smoothed.push(path[furthestVisibleIdx]);
      currentIdx = furthestVisibleIdx;
    }

    return smoothed;
  }

  /** Bresenham line-of-sight raycast on grid */
  private static hasLineOfSight(grid: number[][], p1: Vector2, p2: Vector2): boolean {
    let x0 = Math.floor(p1.x);
    let y0 = Math.floor(p1.y);
    const x1 = Math.floor(p2.x);
    const y1 = Math.floor(p2.y);

    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;

    const height = grid.length;
    const width = grid[0].length;

    while (true) {
      if (x0 < 0 || x0 >= width || y0 < 0 || y0 >= height) return false;
      if (grid[y0][x0] === 1) return false;

      if (x0 === x1 && y0 === y1) break;

      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        y0 += sy;
      }
    }

    return true;
  }
}
