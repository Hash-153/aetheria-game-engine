/**
 * AnimationBlender.ts
 * Multi-Layered Skeletal Animation Blender with Additive Flinch/Aim Layering.
 */

import { Quaternion } from '../../../core/math/Quaternion';
import { Vector3 } from '../../../core/math/Vector3';

export interface BoneTransform {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
}

export class AnimationBlender {
  /** Linearly blends two skeletal poses with weight alpha [0, 1] */
  public static blendPoses(
    basePose: Map<string, BoneTransform>,
    targetPose: Map<string, BoneTransform>,
    alpha: number
  ): Map<string, BoneTransform> {
    const result = new Map<string, BoneTransform>();

    for (const [boneName, base] of basePose) {
      const target = targetPose.get(boneName);
      if (!target) {
        result.set(boneName, { ...base });
        continue;
      }

      result.set(boneName, {
        position: Vector3.lerp(base.position, target.position, alpha),
        rotation: base.rotation.clone().slerp(target.rotation, alpha),
        scale: Vector3.lerp(base.scale, target.scale, alpha)
      });
    }

    return result;
  }

  /** Applies an additive delta pose (e.g. Recoil / Hit reaction) onto a base locomotion pose */
  public static applyAdditive(
    basePose: Map<string, BoneTransform>,
    additiveDeltaPose: Map<string, BoneTransform>,
    weight: number = 1.0
  ): Map<string, BoneTransform> {
    const result = new Map<string, BoneTransform>();

    for (const [boneName, base] of basePose) {
      const delta = additiveDeltaPose.get(boneName);
      if (!delta) {
        result.set(boneName, { ...base });
        continue;
      }

      // Additive rotation: R_final = R_delta^weight * R_base
      const deltaRotWeighted = new Quaternion().identity().slerp(delta.rotation, weight);
      const finalRot = deltaRotWeighted.multiply(base.rotation);

      result.set(boneName, {
        position: base.position.clone().addScaledVector(delta.position, weight),
        rotation: finalRot,
        scale: base.scale.clone()
      });
    }

    return result;
  }
}
