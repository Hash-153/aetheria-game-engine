/**
 * ClothParticle.ts
 * Position-Based Dynamics (PBD) vertex node with Verlet position memory.
 */

import { Vector3 } from '../../core/math/Vector3';

export class ClothParticle {
  public position: Vector3 = new Vector3();
  public previousPosition: Vector3 = new Vector3();
  public originalPosition: Vector3 = new Vector3();
  public acceleration: Vector3 = new Vector3();
  public normal: Vector3 = new Vector3(0, 0, 1);

  public mass: number = 1.0;
  public invMass: number = 1.0;
  public isPinned: boolean = false;

  constructor(x: number, y: number, z: number, mass: number = 1.0, isPinned: boolean = false) {
    this.position.set(x, y, z);
    this.previousPosition.set(x, y, z);
    this.originalPosition.set(x, y, z);
    this.mass = mass;
    this.invMass = isPinned ? 0 : 1.0 / mass;
    this.isPinned = isPinned;
  }
}
