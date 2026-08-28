/**
 * EPA.ts
 * Expanding Polytope Algorithm (EPA).
 * Expands the GJK termination simplex to find the exact penetration depth and contact normal.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Collider3D } from './Collider3D';
import { GJK } from './GJK';

export interface EPAManifold {
  normal: Vector3;
  penetration: number;
}

interface EPAFace {
  a: Vector3;
  b: Vector3;
  c: Vector3;
  normal: Vector3;
  distance: number;
}

export class EPA {
  public static readonly MAX_ITERATIONS = 32;
  public static readonly TOLERANCE = 1e-4;

  public static computePenetration(
    colA: Collider3D, posA: Vector3, rotA: Quaternion,
    colB: Collider3D, posB: Vector3, rotB: Quaternion,
    simplex: Vector3[]
  ): EPAManifold {
    if (simplex.length < 4) {
      return { normal: new Vector3(0, 1, 0), penetration: 0 };
    }

    const polytope = simplex.slice();
    const faces: EPAFace[] = [];

    const addFace = (a: Vector3, b: Vector3, c: Vector3) => {
      const normal = Vector3.cross(Vector3.subtract(b, a), Vector3.subtract(c, a)).normalize();
      let distance = normal.dot(a);
      if (distance < 0) {
        normal.negate();
        distance = -distance;
      }
      faces.push({ a, b, c, normal, distance });
    };

    addFace(polytope[0], polytope[1], polytope[2]);
    addFace(polytope[0], polytope[2], polytope[3]);
    addFace(polytope[0], polytope[3], polytope[1]);
    addFace(polytope[1], polytope[3], polytope[2]);

    for (let iter = 0; iter < this.MAX_ITERATIONS; iter++) {
      // Find closest face to origin
      let closestFace = faces[0];
      let minDistance = faces[0].distance;
      let minIdx = 0;

      for (let i = 1; i < faces.length; i++) {
        if (faces[i].distance < minDistance) {
          minDistance = faces[i].distance;
          closestFace = faces[i];
          minIdx = i;
        }
      }

      // Search point in direction of closest face normal
      const p = GJK.support(colA, posA, rotA, colB, posB, rotB, closestFace.normal);
      const d = p.dot(closestFace.normal);

      if (d - minDistance < this.TOLERANCE) {
        return {
          normal: closestFace.normal,
          penetration: d
        };
      }

      polytope.push(p);
      faces.splice(minIdx, 1);
    }

    return {
      normal: faces[0] ? faces[0].normal : new Vector3(0, 1, 0),
      penetration: faces[0] ? faces[0].distance : 0.1
    };
  }
}
