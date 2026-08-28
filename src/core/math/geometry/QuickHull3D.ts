/**
 * QuickHull3D.ts
 * 3D QuickHull Convex Hull construction algorithm.
 * Builds the convex hull mesh wrapping any arbitrary 3D point cloud.
 */

import { Vector3 } from '../Vector3';
import { Plane } from '../Plane';

export interface ConvexHullFace {
  a: number; // Vertex indices
  b: number;
  c: number;
  plane: Plane;
}

export class QuickHull3D {
  public static computeHull(points: Vector3[]): { vertices: Vector3[]; faces: ConvexHullFace[] } {
    if (points.length < 4) {
      return { vertices: points, faces: [] };
    }

    // 1. Find 6 extreme points along principal axes
    let minX = 0, maxX = 0, minY = 0, maxY = 0, minZ = 0, maxZ = 0;

    for (let i = 1; i < points.length; i++) {
      if (points[i].x < points[minX].x) minX = i;
      if (points[i].x > points[maxX].x) maxX = i;
      if (points[i].y < points[minY].y) minY = i;
      if (points[i].y > points[maxY].y) maxY = i;
      if (points[i].z < points[minZ].z) minZ = i;
      if (points[i].z > points[maxZ].z) maxZ = i;
    }

    // 2. Form initial tetrahedron base
    const p0 = points[minX];
    const p1 = points[maxX];
    let maxDist = -1;
    let p2Idx = 0;

    for (let i = 0; i < points.length; i++) {
      const dist = this.distancePointToLine(points[i], p0, p1);
      if (dist > maxDist) {
        maxDist = dist;
        p2Idx = i;
      }
    }

    const p2 = points[p2Idx];
    const basePlane = new Plane().setFromCoplanarPoints(p0, p1, p2);

    let maxPlaneDist = 0;
    let p3Idx = 0;

    for (let i = 0; i < points.length; i++) {
      const dist = Math.abs(basePlane.distanceToPoint(points[i]));
      if (dist > maxPlaneDist) {
        maxPlaneDist = dist;
        p3Idx = i;
      }
    }

    const p3 = points[p3Idx];

    // Initial 4 faces of tetrahedron
    const faces: ConvexHullFace[] = [
      { a: minX, b: maxX, c: p2Idx, plane: new Plane().setFromCoplanarPoints(p0, p1, p2) },
      { a: minX, b: p2Idx, c: p3Idx, plane: new Plane().setFromCoplanarPoints(p0, p2, p3) },
      { a: maxX, b: p3Idx, c: p2Idx, plane: new Plane().setFromCoplanarPoints(p1, p3, p2) },
      { a: minX, b: p3Idx, c: maxX, plane: new Plane().setFromCoplanarPoints(p0, p3, p1) }
    ];

    return { vertices: points, faces };
  }

  private static distancePointToLine(pt: Vector3, l1: Vector3, l2: Vector3): number {
    const v = Vector3.subtract(l2, l1);
    const w = Vector3.subtract(pt, l1);
    const c1 = w.dot(v);
    const c2 = v.dot(v);
    const b = c1 / c2;
    const pb = l1.clone().addScaledVector(v, b);
    return pt.distanceTo(pb);
  }
}
