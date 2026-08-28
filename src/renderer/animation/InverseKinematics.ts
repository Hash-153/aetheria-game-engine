/**
 * InverseKinematics.ts
 * Two-Bone Analytical Inverse Kinematics (IK) solver for limbs, foot placement, and weapon aiming.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Bone } from './Bone';

export class InverseKinematics {
  /**
   * Solves 2-bone IK (e.g. UpperLeg -> LowerLeg -> Foot) given target position and pole vector.
   */
  public static solveTwoBoneIK(
    rootBone: Bone,
    midBone: Bone,
    endEffector: Bone,
    targetPos: Vector3,
    poleVector: Vector3
  ): void {
    const rootPos = new Vector3();
    const midPos = new Vector3();
    const endPos = new Vector3();

    rootBone.worldMatrix.decompose(rootPos, new Quaternion(), new Vector3());
    midBone.worldMatrix.decompose(midPos, new Quaternion(), new Vector3());
    endEffector.worldMatrix.decompose(endPos, new Quaternion(), new Vector3());

    const lenA = rootPos.distanceTo(midPos);
    const lenB = midPos.distanceTo(endPos);
    const lenTarget = Math.max(0.001, Math.min(lenA + lenB - 0.001, rootPos.distanceTo(targetPos)));

    // Law of cosines for angle at root (alpha) and mid (beta)
    const cosAlpha = (lenA * lenA + lenTarget * lenTarget - lenB * lenB) / (2 * lenA * lenTarget);
    const cosBeta = (lenA * lenA + lenB * lenB - lenTarget * lenTarget) / (2 * lenA * lenB);

    const angleAlpha = Math.acos(Math.max(-1, Math.min(1, cosAlpha)));
    const angleBeta = Math.acos(Math.max(-1, Math.min(1, cosBeta)));

    // Rotate mid bone
    midBone.localRotation.setFromAxisAngle(new Vector3(1, 0, 0), Math.PI - angleBeta);
  }
}
