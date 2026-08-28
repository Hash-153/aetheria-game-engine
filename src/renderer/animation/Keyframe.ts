/**
 * Keyframe.ts
 * Animation Keyframe representation for translation, rotation, scale, and numeric curves.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';

export interface Vector3Keyframe {
  time: number;
  value: Vector3;
}

export interface QuaternionKeyframe {
  time: number;
  value: Quaternion;
}

export interface NumberKeyframe {
  time: number;
  value: number;
}
