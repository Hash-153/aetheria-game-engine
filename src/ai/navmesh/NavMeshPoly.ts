/**
 * NavMeshPoly.ts & FunnelAlgorithm.ts
 * Convex Navigation Mesh Polygons and Simple String Pulling (SSFA) Portal Funnel.
 */

import { Vector2 } from '../../core/math/Vector2';

export interface NavPortal {
  left: Vector2;
  right: Vector2;
}

export class NavMeshPoly {
  public id: number;
  public vertices: Vector2[];
  public neighbors: number[] = [];
  public costMultiplier: number = 1.0; // 1 = Normal, 2 = Mud, 5 = Deep Water

  constructor(id: number, vertices: Vector2[]) {
    this.id = id;
    this.vertices = vertices;
  }

  public getCenter(): Vector2 {
    let cx = 0;
    let cy = 0;
    for (const v of this.vertices) {
      cx += v.x;
      cy += v.y;
    }
    return new Vector2(cx / this.vertices.length, cy / this.vertices.length);
  }
}

export class FunnelAlgorithm {
  /**
   * Simple String Pulling algorithm (Funnel)
   * Turns a sequence of polygon edge portals into a smoothed straight waypoint path.
   */
  public static stringPull(portals: NavPortal[]): Vector2[] {
    if (portals.length === 0) return [];

    const path: Vector2[] = [portals[0].left.clone()];
    let apex = portals[0].left.clone();
    let left = portals[0].left.clone();
    let right = portals[0].right.clone();

    let apexIndex = 0;
    let leftIndex = 0;
    let rightIndex = 0;

    for (let i = 1; i < portals.length; i++) {
      const pLeft = portals[i].left;
      const pRight = portals[i].right;

      // Update right side
      if (this.triangleArea2(apex, right, pRight) <= 0) {
        if (apex.equals(right) || this.triangleArea2(apex, left, pRight) > 0) {
          right = pRight.clone();
          rightIndex = i;
        } else {
          // Tighten from left
          path.push(left.clone());
          apex = left.clone();
          apexIndex = leftIndex;

          left = apex.clone();
          right = apex.clone();
          leftIndex = apexIndex;
          rightIndex = apexIndex;

          i = apexIndex;
          continue;
        }
      }

      // Update left side
      if (this.triangleArea2(apex, left, pLeft) >= 0) {
        if (apex.equals(left) || this.triangleArea2(apex, right, pLeft) < 0) {
          left = pLeft.clone();
          leftIndex = i;
        } else {
          path.push(right.clone());
          apex = right.clone();
          apexIndex = rightIndex;

          left = apex.clone();
          right = apex.clone();
          leftIndex = apexIndex;
          rightIndex = apexIndex;

          i = apexIndex;
          continue;
        }
      }
    }

    path.push(portals[portals.length - 1].right.clone());
    return path;
  }

  private static triangleArea2(a: Vector2, b: Vector2, c: Vector2): number {
    return (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
  }
}
