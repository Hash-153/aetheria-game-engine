/**
 * SweptCapsuleOBB.ts
 * Swept Capsule vs Oriented Bounding Box (OBB) Continuous Intersection Test.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { CapsuleCollider3D } from '../CapsuleCollider3D';
import { BoxCollider3D } from '../BoxCollider3D';
import { Quaternion } from '../../../core/math/Quaternion';

export class SweptCapsuleOBB {
  public static testSweptCapsuleOBB(
    capsule: CapsuleCollider3D,
    capStart: Vector3,
    capEnd: Vector3,
    box: BoxCollider3D,
    boxPos: Vector3,
    boxRot: Quaternion
  ): { hit: boolean; toi: number; hitPoint: Vector3; hitNormal: Vector3 } {
    // Transform capsule segment into local OBB coordinate space
    const invRot = boxRot.clone().invert();
    const localCapStart = Vector3.subtract(capStart, boxPos).applyQuaternion(invRot);
    const localCapEnd = Vector3.subtract(capEnd, boxPos).applyQuaternion(invRot);

    // Inflate box by capsule radius (Minkowski Sum with sphere)
    const expandedHalfExtents = box.halfExtents.clone().addScalar(capsule.radius);

    // Raycast segment localCapStart -> localCapEnd against AABB [-halfExtents, +halfExtents]
    const dir = Vector3.subtract(localCapEnd, localCapStart);
    const rayLen = dir.length();
    if (rayLen === 0) {
      return { hit: false, toi: 0, hitPoint: new Vector3(), hitNormal: new Vector3() };
    }
    dir.normalize();

    let tmin = 0.0;
    let tmax = rayLen;
    let normal = new Vector3();

    const axes = ['x', 'y', 'z'] as const;
    for (const axis of axes) {
      const minVal = -expandedHalfExtents[axis];
      const maxVal = expandedHalfExtents[axis];
      const originVal = localCapStart[axis];
      const dirVal = dir[axis];

      if (Math.abs(dirVal) < 1e-8) {
        if (originVal < minVal || originVal > maxVal) {
          return { hit: false, toi: 0, hitPoint: new Vector3(), hitNormal: new Vector3() };
        }
      } else {
        let t1 = (minVal - originVal) / dirVal;
        let t2 = (maxVal - originVal) / dirVal;
        let axisNormal = new Vector3();
        axisNormal[axis] = -1;

        if (t1 > t2) {
          const temp = t1; t1 = t2; t2 = temp;
          axisNormal[axis] = 1;
        }

        if (t1 > tmin) {
          tmin = t1;
          normal = axisNormal;
        }
        tmax = Math.min(tmax, t2);

        if (tmin > tmax) {
          return { hit: false, toi: 0, hitPoint: new Vector3(), hitNormal: new Vector3() };
        }
      }
    }

    const toi = tmin / rayLen;
    const hitLocal = localCapStart.clone().addScaledVector(dir, tmin);
    const hitWorld = hitLocal.applyQuaternion(boxRot).add(boxPos);
    const hitWorldNormal = normal.applyQuaternion(boxRot).normalize();

    return {
      hit: tmin >= 0 && tmin <= rayLen,
      toi,
      hitPoint: hitWorld,
      hitNormal: hitWorldNormal
    };
  }
}
