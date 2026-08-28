/**
 * GridPathfinder.ts
 * Master 2D pathfinding manager wrapping A*, Flow Fields, and Path Smoothing.
 */

import { Vector2 } from '../../core/math/Vector2';
import { AStar, HeuristicType } from './AStar';
import { PathSmoother } from './PathSmoother';
import { FlowField } from './FlowField';

export class GridPathfinder {
  public grid: number[][];
  public width: number;
  public height: number;

  constructor(grid: number[][]) {
    this.grid = grid;
    this.height = grid.length;
    this.width = grid[0].length;
  }

  public findPath(start: Vector2, end: Vector2, smooth: boolean = true): Vector2[] | null {
    const rawPath = AStar.findPath(
      this.grid,
      Math.floor(start.x),
      Math.floor(start.y),
      Math.floor(end.x),
      Math.floor(end.y),
      true,
      HeuristicType.OCTILE
    );

    if (!rawPath) return null;
    if (smooth) {
      return PathSmoother.smoothPath(this.grid, rawPath);
    }
    return rawPath;
  }

  public createFlowField(target: Vector2): FlowField {
    const ff = new FlowField(this.width, this.height);
    ff.generate(this.grid, Math.floor(target.x), Math.floor(target.y));
    return ff;
  }
}
