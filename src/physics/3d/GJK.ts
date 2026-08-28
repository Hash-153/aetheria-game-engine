/**
 * GJK.ts
 * Gilbert-Johnson-Keerthi (GJK) convex collision detection algorithm.
 * Uses Minkowski difference support mapping to determine if two 3D convex shapes intersect.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Collider3D } from './Collider3D';

export class GJK {
  public static readonly MAX_ITERATIONS = 32;

  /** Support function on Minkowski Difference: A - B */
  public static support(
    colA: Collider3D, posA: Vector3, rotA: Quaternion,
    colB: Collider3D, posB: Vector3, rotB: Quaternion,
    dir: Vector3
  ): Vector3 {
    const pA = colA.getSupportPoint(dir, posA, rotA);
    const pB = colB.getSupportPoint(dir.clone().negate(), posB, rotB);
    return Vector3.subtract(pA, pB);
  }

  public static testIntersection(
    colA: Collider3D, posA: Vector3, rotAOrColB: any,
    colBOrPosB?: any, posBOrRotB?: any, rotBOrSimplex?: any,
    simplexOut: Vector3[] = []
  ): any {
    let rotA: Quaternion;
    let colB: Collider3D;
    let posB: Vector3;
    let rotB: Quaternion;

    if (rotAOrColB instanceof Quaternion) {
      rotA = rotAOrColB;
      colB = colBOrPosB;
      posB = posBOrRotB;
      rotB = rotBOrSimplex || new Quaternion();
    } else {
      rotA = new Quaternion();
      colB = rotAOrColB;
      posB = colBOrPosB;
      rotB = new Quaternion();
    }

    let dir = Vector3.subtract(posB, posA);
    if (dir.lengthSquared() === 0) dir.set(0, 1, 0);

    let a = this.support(colA, posA, rotA, colB, posB, rotB, dir);
    const simplex = [a];
    dir = a.clone().negate();

    for (let iter = 0; iter < this.MAX_ITERATIONS; iter++) {
      a = this.support(colA, posA, rotA, colB, posB, rotB, dir);
      if (a.dot(dir) < 0) {
        return { intersecting: false, valueOf: () => false };
      }

      simplex.push(a);

      if (this.updateSimplex(simplex, dir)) {
        if (simplexOut) {
          simplexOut.length = 0;
          for (const pt of simplex) simplexOut.push(pt.clone());
        }
        return { intersecting: true, valueOf: () => true };
      }
    }

    return { intersecting: false, valueOf: () => false };
  }

  private static updateSimplex(simplex: Vector3[], dir: Vector3): boolean {
    switch (simplex.length) {
      case 2:
        return this.simplexLine(simplex, dir);
      case 3:
        return this.simplexTriangle(simplex, dir);
      case 4:
        return this.simplexTetrahedron(simplex, dir);
      default:
        return false;
    }
  }

  private static simplexLine(simplex: Vector3[], dir: Vector3): boolean {
    const b = simplex[0];
    const a = simplex[1];
    const ab = Vector3.subtract(b, a);
    const ao = a.clone().negate();

    if (ab.dot(ao) > 0) {
      // dir = cross(cross(ab, ao), ab)
      dir.copy(Vector3.cross(Vector3.cross(ab, ao), ab)).normalize();
    } else {
      simplex.length = 0;
      simplex.push(a);
      dir.copy(ao);
    }
    return false;
  }

  private static simplexTriangle(simplex: Vector3[], dir: Vector3): boolean {
    const c = simplex[0];
    const b = simplex[1];
    const a = simplex[2];

    const ab = Vector3.subtract(b, a);
    const ac = Vector3.subtract(c, a);
    const ao = a.clone().negate();
    const abc = Vector3.cross(ab, ac);

    if (Vector3.cross(abc, ac).dot(ao) > 0) {
      if (ac.dot(ao) > 0) {
        simplex.length = 0;
        simplex.push(c, a);
        dir.copy(Vector3.cross(Vector3.cross(ac, ao), ac)).normalize();
      } else {
        return this.simplexLine(simplex, dir);
      }
    } else {
      if (Vector3.cross(ab, abc).dot(ao) > 0) {
        return this.simplexLine(simplex, dir);
      } else {
        if (abc.dot(ao) > 0) {
          dir.copy(abc).normalize();
        } else {
          simplex.length = 0;
          simplex.push(b, c, a);
          dir.copy(abc.negate()).normalize();
        }
      }
    }
    return false;
  }

  private static simplexTetrahedron(simplex: Vector3[], dir: Vector3): boolean {
    const d = simplex[0];
    const c = simplex[1];
    const b = simplex[2];
    const a = simplex[3];

    const ab = Vector3.subtract(b, a);
    const ac = Vector3.subtract(c, a);
    const ad = Vector3.subtract(d, a);
    const ao = a.clone().negate();

    const abc = Vector3.cross(ab, ac);
    const acd = Vector3.cross(ac, ad);
    const adb = Vector3.cross(ad, ab);

    if (abc.dot(ao) > 0) {
      simplex.length = 0;
      simplex.push(c, b, a);
      return this.simplexTriangle(simplex, dir);
    }
    if (acd.dot(ao) > 0) {
      simplex.length = 0;
      simplex.push(d, c, a);
      return this.simplexTriangle(simplex, dir);
    }
    if (adb.dot(ao) > 0) {
      simplex.length = 0;
      simplex.push(b, d, a);
      return this.simplexTriangle(simplex, dir);
    }

    return true; // Origin is inside tetrahedron!
  }
}
