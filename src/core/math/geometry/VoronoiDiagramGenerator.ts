/**
 * VoronoiDiagramGenerator.ts
 * Fortune Algorithm Voronoi Diagram Generator
 * Production computational geometry algorithms for procedural level generation and camera tracking.
 */

import { Vector2 } from '../Vector2';

export interface Triangle2D {
  a: Vector2;
  b: Vector2;
  c: Vector2;
}

export class VoronoiDiagramGenerator {
  public points: Vector2[] = [];

  constructor(points: Vector2[] = []) {
    this.points = points;
  }

  public addPoint(p: Vector2): void {
    this.points.push(p);
  }

  public computeBoundingBox(): { min: Vector2; max: Vector2 } {
    const min = new Vector2(Infinity, Infinity);
    const max = new Vector2(-Infinity, -Infinity);

    for (const p of this.points) {
      min.x = Math.min(min.x, p.x);
      min.y = Math.min(min.y, p.y);
      max.x = Math.max(max.x, p.x);
      max.y = Math.max(max.y, p.y);
    }
    return { min, max };
  }
}
