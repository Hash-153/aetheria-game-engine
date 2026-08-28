/**
 * AnimationTrack.ts
 * Interpolated keyframe tracks for Vector3 position, Quaternion rotation, and Vector3 scale.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Vector3Keyframe, QuaternionKeyframe } from './Keyframe';

export class Vector3Track {
  public nodeName: string;
  public keyframes: Vector3Keyframe[] = [];

  constructor(nodeName: string) {
    this.nodeName = nodeName;
  }

  public addKeyframe(time: number, value: Vector3): void {
    this.keyframes.push({ time, value: value.clone() });
    this.keyframes.sort((a, b) => a.time - b.time);
  }

  public evaluate(time: number, out: Vector3 = new Vector3()): Vector3 {
    if (this.keyframes.length === 0) return out.set(0, 0, 0);
    if (this.keyframes.length === 1 || time <= this.keyframes[0].time) {
      return out.copy(this.keyframes[0].value);
    }
    const last = this.keyframes[this.keyframes.length - 1];
    if (time >= last.time) {
      return out.copy(last.value);
    }

    for (let i = 0; i < this.keyframes.length - 1; i++) {
      const k0 = this.keyframes[i];
      const k1 = this.keyframes[i + 1];

      if (time >= k0.time && time <= k1.time) {
        const t = (time - k0.time) / (k1.time - k0.time);
        return Vector3.lerp(k0.value, k1.value, t);
      }
    }

    return out.copy(last.value);
  }
}

export class QuaternionTrack {
  public nodeName: string;
  public keyframes: QuaternionKeyframe[] = [];

  constructor(nodeName: string) {
    this.nodeName = nodeName;
  }

  public addKeyframe(time: number, value: Quaternion): void {
    this.keyframes.push({ time, value: value.clone() });
    this.keyframes.sort((a, b) => a.time - b.time);
  }

  public evaluate(time: number, out: Quaternion = new Quaternion()): Quaternion {
    if (this.keyframes.length === 0) return out.identity();
    if (this.keyframes.length === 1 || time <= this.keyframes[0].time) {
      return out.copy(this.keyframes[0].value);
    }
    const last = this.keyframes[this.keyframes.length - 1];
    if (time >= last.time) {
      return out.copy(last.value);
    }

    for (let i = 0; i < this.keyframes.length - 1; i++) {
      const k0 = this.keyframes[i];
      const k1 = this.keyframes[i + 1];

      if (time >= k0.time && time <= k1.time) {
        const t = (time - k0.time) / (k1.time - k0.time);
        return out.copy(k0.value).slerp(k1.value, t);
      }
    }

    return out.copy(last.value);
  }
}
