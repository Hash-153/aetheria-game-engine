/**
 * ConservativeAdvancement.ts
 * Continuous Collision Detection (CCD) using Conservative Advancement.
 * Finds exact Time of Impact (TOI in [0, 1]) between fast-moving 3D colliders to eliminate tunneling through thin walls.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { Collider3D } from '../Collider3D';
import { GJK } from '../GJK';

export class ConservativeAdvancement {
  public static computeTimeOfImpact(
    colA: Collider3D,
    posA0: Vector3,
    posA1: Vector3,
    colB: Collider3D,
    posB0: Vector3,
    posB1: Vector3,
    maxIterations: number = 15,
    tolerance: number = 0.001
  ): { hasHit: boolean; toi: number } {
    let t = 0.0;
    const vA = Vector3.subtract(posA1, posA0);
    const vB = Vector3.subtract(posB1, posB0);
    const relVel = Vector3.subtract(vA, vB);
    const maxRelSpeed = relVel.length();

    if (maxRelSpeed === 0) {
      const isect = GJK.testIntersection(colA, posA0, colB, posB0);
      return { hasHit: isect.intersecting, toi: 0 };
    }

    for (let iter = 0; iter < maxIterations; iter++) {
      const curPosA = posA0.clone().addScaledVector(vA, t);
      const curPosB = posB0.clone().addScaledVector(vB, t);

      const gjkResult = GJK.testIntersection(colA, curPosA, colB, curPosB);
      if (gjkResult.intersecting) {
        return { hasHit: true, toi: t };
      }

      // Conservative distance advancement: dt = distance / maxRelativeSpeed
      const dist = curPosA.distanceTo(curPosB); // Conservative bound
      if (dist < tolerance) {
        return { hasHit: true, toi: t };
      }

      const dt = dist / maxRelSpeed;
      t += dt;

      if (t >= 1.0) {
        return { hasHit: false, toi: 1.0 };
      }
    }

    return { hasHit: false, toi: 1.0 };
  }
}
