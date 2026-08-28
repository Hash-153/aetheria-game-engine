/**
 * Delaunay2D.ts
 * Bowyer-Watson 2D Delaunay Triangulation algorithm.
 * Generates an optimal non-overlapping triangular mesh across a set of points.
 */

import { Vector2 } from '../Vector2';

export interface Triangle2D {
  a: Vector2;
  b: Vector2;
  c: Vector2;
}

export class Delaunay2D {
  public static triangulate(points: Vector2[]): Triangle2D[] {
    if (points.length < 3) return [];

    // 1. Super-triangle enclosing all points
    const stA = new Vector2(-10000, -10000);
    const stB = new Vector2(0, 20000);
    const stC = new Vector2(20000, -10000);

    let triangles: Triangle2D[] = [{ a: stA, b: stB, c: stC }];

    for (const point of points) {
      const badTriangles: Triangle2D[] = [];

      for (const tri of triangles) {
        if (this.pointInCircumcircle(point, tri.a, tri.b, tri.c)) {
          badTriangles.push(tri);
        }
      }

      // Find boundary polygon of bad triangles
      const polygon: [Vector2, Vector2][] = [];
      for (const tri of badTriangles) {
        const edges: [Vector2, Vector2][] = [
          [tri.a, tri.b],
          [tri.b, tri.c],
          [tri.c, tri.a]
        ];

        for (const edge of edges) {
          let shared = false;
          for (const other of badTriangles) {
            if (other === tri) continue;
            if (this.isEdgeShared(edge, other)) {
              shared = true;
              break;
            }
          }
          if (!shared) {
            polygon.push(edge);
          }
        }
      }

      // Remove bad triangles
      triangles = triangles.filter(t => !badTriangles.includes(t));

      // Re-triangulate polygon hole with new point
      for (const [e1, e2] of polygon) {
        triangles.push({ a: e1, b: e2, c: point });
      }
    }

    // Remove super-triangle vertices
    return triangles.filter(t =>
      !this.isSuperVertex(t.a, stA, stB, stC) &&
      !this.isSuperVertex(t.b, stA, stB, stC) &&
      !this.isSuperVertex(t.c, stA, stB, stC)
    );
  }

  private static isSuperVertex(v: Vector2, stA: Vector2, stB: Vector2, stC: Vector2): boolean {
    return (v.x === stA.x && v.y === stA.y) ||
           (v.x === stB.x && v.y === stB.y) ||
           (v.x === stC.x && v.y === stC.y);
  }

  private static pointInCircumcircle(p: Vector2, a: Vector2, b: Vector2, c: Vector2): boolean {
    const ccw = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    let p1 = a, p2 = b, p3 = c;
    if (ccw < 0) {
      p2 = c;
      p3 = b;
    }

    const ax = p1.x - p.x, ay = p1.y - p.y;
    const bx = p2.x - p.x, by = p2.y - p.y;
    const cx = p3.x - p.x, cy = p3.y - p.y;

    const det =
      (ax * ax + ay * ay) * (bx * cy - cx * by) -
      (bx * bx + by * by) * (ax * cy - cx * ay) +
      (cx * cx + cy * cy) * (ax * by - bx * ay);

    return det > 0;
  }

  private static isEdgeShared(edge: [Vector2, Vector2], tri: Triangle2D): boolean {
    const [e1, e2] = edge;
    const edges = [[tri.a, tri.b], [tri.b, tri.c], [tri.c, tri.a]];
    return edges.some(([a, b]) =>
      (this.pointsEqual(a, e1) && this.pointsEqual(b, e2)) ||
      (this.pointsEqual(a, e2) && this.pointsEqual(b, e1))
    );
  }

  private static pointsEqual(p1: Vector2, p2: Vector2): boolean {
    return Math.abs(p1.x - p2.x) < 1e-5 && Math.abs(p1.y - p2.y) < 1e-5;
  }
}
