/**
 * SightSense.ts & HearingSense.ts
 * Field-of-View 3D Vision Cone and Acoustic Sound Intensity Perception evaluators.
 */

import { Vector3 } from '../../core/math/Vector3';

export class SightSense {
  public fovAngle: number = 110 * (Math.PI / 180); // In radians
  public viewDistance: number = 25.0;
  public peripheralDistance: number = 8.0;

  public canSee(
    eyePos: Vector3,
    lookDirection: Vector3,
    targetPos: Vector3,
    hasLineOfSightFn: (from: Vector3, to: Vector3) => boolean
  ): boolean {
    const toTarget = Vector3.subtract(targetPos, eyePos);
    const dist = toTarget.length();

    if (dist > this.viewDistance || dist === 0) return false;

    // Check peripheral 360-degree awareness
    if (dist <= this.peripheralDistance) {
      return hasLineOfSightFn(eyePos, targetPos);
    }

    // Check FOV cone angle
    toTarget.normalize();
    const forward = lookDirection.clone().normalize();
    const dot = forward.dot(toTarget);
    const minDot = Math.cos(this.fovAngle * 0.5);

    if (dot < minDot) return false;

    // Line of sight raycast test
    return hasLineOfSightFn(eyePos, targetPos);
  }
}

export class HearingSense {
  public hearingThreshold: number = 0.05;

  public canHear(listenerPos: Vector3, soundPos: Vector3, soundLoudness: number): boolean {
    const dist = listenerPos.distanceTo(soundPos);
    if (dist === 0) return true;

    // Inverse square distance attenuation: I = L / (d^2)
    const intensity = soundLoudness / (1.0 + dist * dist * 0.02);
    return intensity >= this.hearingThreshold;
  }
}
