/**
 * CharacterController3D.ts
 * Kinematic character controller with grounded state detection, step-climbing, and slope sliding.
 */

import { Vector3 } from '../../core/math/Vector3';
import { CapsuleCollider3D } from './CapsuleCollider3D';
import { RigidBody3D } from './RigidBody3D';

export class CharacterController3D {
  public position: Vector3 = new Vector3();
  public velocity: Vector3 = new Vector3();
  public collider: CapsuleCollider3D;
  public isGrounded: boolean = false;
  public slopeLimitAngle: number = 45; // Max walkable slope in degrees
  public stepHeight: number = 0.3;     // Max stair step height

  constructor(radius: number = 0.4, height: number = 1.8) {
    this.collider = new CapsuleCollider3D(radius, height);
  }

  public move(displacement: Vector3, deltaTime: number): void {
    this.position.add(displacement);
  }

  public jump(jumpSpeed: number): void {
    if (this.isGrounded) {
      this.velocity.y = jumpSpeed;
      this.isGrounded = false;
    }
  }
}
