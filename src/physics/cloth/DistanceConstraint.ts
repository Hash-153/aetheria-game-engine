/**
 * DistanceConstraint.ts
 * PBD Edge Distance Constraint projecting particles back to rest length.
 */

import { Vector3 } from '../../core/math/Vector3';
import { ClothParticle } from './ClothParticle';

export class DistanceConstraint {
  public p1: ClothParticle;
  public p2: ClothParticle;
  public restLength: number;
  public stiffness: number;

  constructor(p1: ClothParticle, p2: ClothParticle, stiffness: number = 1.0) {
    this.p1 = p1;
    this.p2 = p2;
    this.restLength = p1.position.distanceTo(p2.position);
    this.stiffness = stiffness;
  }

  public solve(): void {
    const w1 = this.p1.invMass;
    const w2 = this.p2.invMass;
    const totalW = w1 + w2;
    if (totalW === 0) return; // Both pinned

    const delta = Vector3.subtract(this.p1.position, this.p2.position);
    const currentLen = delta.length();
    if (currentLen === 0) return;

    const diff = (currentLen - this.restLength) / currentLen;
    const correction = delta.scale(diff * this.stiffness);

    if (w1 > 0) {
      this.p1.position.addScaledVector(correction, -w1 / totalW);
    }
    if (w2 > 0) {
      this.p2.position.addScaledVector(correction, w2 / totalW);
    }
  }
}
