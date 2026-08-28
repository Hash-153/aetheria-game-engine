/**
 * BallSocketJoint3D.ts & HingeJoint3D.ts
 * Spherical 3-DOF and Revolute 1-DOF joint constraints for skeletal mechanics.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { RigidBody3D } from '../RigidBody3D';
import { Constraint3D } from './Constraint3D';

export class BallSocketJoint3D extends Constraint3D {
  public localAnchorA: Vector3;
  public localAnchorB: Vector3;
  private bias: Vector3 = new Vector3();

  constructor(bodyA: RigidBody3D, bodyB: RigidBody3D, anchorA: Vector3, anchorB: Vector3) {
    super(bodyA, bodyB);
    this.localAnchorA = anchorA.clone();
    this.localAnchorB = anchorB.clone();
  }

  public preSolve(deltaTime: number): void {
    const worldA = this.bodyA.position.clone().add(this.localAnchorA.clone().applyQuaternion(this.bodyA.rotation));
    const worldB = this.bodyB.position.clone().add(this.localAnchorB.clone().applyQuaternion(this.bodyB.rotation));

    // Position error: C = worldB - worldA
    const error = Vector3.subtract(worldB, worldA);
    this.bias = error.scale(this.baumgarte / deltaTime);
  }

  public solve(): void {
    const rA = this.localAnchorA.clone().applyQuaternion(this.bodyA.rotation);
    const rB = this.localAnchorB.clone().applyQuaternion(this.bodyB.rotation);

    const vA = this.bodyA.linearVelocity.clone().add(this.bodyA.angularVelocity.clone().cross(rA));
    const vB = this.bodyB.linearVelocity.clone().add(this.bodyB.angularVelocity.clone().cross(rB));

    // Relative velocity at anchor
    const relVel = Vector3.subtract(vB, vA);
    const impulse = relVel.add(this.bias).scale(-0.5);

    this.bodyA.applyImpulse(rA, impulse.clone().negate());
    this.bodyB.applyImpulse(rB, impulse);
  }
}

export class HingeJoint3D extends Constraint3D {
  public localAxisA: Vector3;
  public localAxisB: Vector3;
  public minAngle: number = -Math.PI * 0.5;
  public maxAngle: number = Math.PI * 0.5;

  constructor(bodyA: RigidBody3D, bodyB: RigidBody3D, axisA: Vector3, axisB: Vector3) {
    super(bodyA, bodyB);
    this.localAxisA = axisA.clone().normalize();
    this.localAxisB = axisB.clone().normalize();
  }

  public preSolve(deltaTime: number): void {}

  public solve(): void {
    const worldAxisA = this.localAxisA.clone().applyQuaternion(this.bodyA.rotation);
    const worldAxisB = this.localAxisB.clone().applyQuaternion(this.bodyB.rotation);

    // Keep rotation axes aligned
    const errorAxis = worldAxisA.clone().cross(worldAxisB);
    const angularImpulse = errorAxis.scale(0.3);

    this.bodyA.angularVelocity.addScaledVector(angularImpulse, -this.bodyA.invMass);
    this.bodyB.angularVelocity.addScaledVector(angularImpulse, this.bodyB.invMass);
  }
}
