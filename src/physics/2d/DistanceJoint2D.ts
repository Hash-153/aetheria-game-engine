/**
 * DistanceJoint2D.ts
 * Rigid Distance Joint constraint maintaining a fixed distance between two rigid bodies.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D } from './RigidBody2D';

export class DistanceJoint2D {
  public bodyA: RigidBody2D;
  public bodyB: RigidBody2D;
  public localAnchorA: Vector2;
  public localAnchorB: Vector2;
  public distance: number;
  public biasFactor: number = 0.2;

  constructor(
    bodyA: RigidBody2D,
    bodyB: RigidBody2D,
    localAnchorA: Vector2 = new Vector2(),
    localAnchorB: Vector2 = new Vector2(),
    distance?: number
  ) {
    this.bodyA = bodyA;
    this.bodyB = bodyB;
    this.localAnchorA = localAnchorA.clone();
    this.localAnchorB = localAnchorB.clone();

    if (distance !== undefined) {
      this.distance = distance;
    } else {
      const worldA = this.bodyA.position.clone().add(this.localAnchorA.clone().rotate(this.bodyA.rotation));
      const worldB = this.bodyB.position.clone().add(this.localAnchorB.clone().rotate(this.bodyB.rotation));
      this.distance = worldA.distanceTo(worldB);
    }
  }

  public solveVelocity(): void {
    const worldA = this.bodyA.position.clone().add(this.localAnchorA.clone().rotate(this.bodyA.rotation));
    const worldB = this.bodyB.position.clone().add(this.localAnchorB.clone().rotate(this.bodyB.rotation));

    const rA = Vector2.subtract(worldA, this.bodyA.position);
    const rB = Vector2.subtract(worldB, this.bodyB.position);

    const u = Vector2.subtract(worldB, worldA);
    const currentLength = u.length();
    if (currentLength === 0) return;

    const normal = u.divideScalar(currentLength);

    // vA + wA x rA
    const vA = Vector2.add(this.bodyA.linearVelocity, new Vector2(-this.bodyA.angularVelocity * rA.y, this.bodyA.angularVelocity * rA.x));
    // vB + wB x rB
    const vB = Vector2.add(this.bodyB.linearVelocity, new Vector2(-this.bodyB.angularVelocity * rB.y, this.bodyB.angularVelocity * rB.x));
    const rv = Vector2.subtract(vB, vA);

    const vn = rv.dot(normal);
    const error = currentLength - this.distance;
    const bias = error * this.biasFactor;

    const rnA = rA.cross(normal);
    const rnB = rB.cross(normal);
    const invMassSum = this.bodyA.invMass + this.bodyB.invMass + rnA * rnA * this.bodyA.invInertia + rnB * rnB * this.bodyB.invInertia;

    if (invMassSum > 0) {
      const j = -(vn + bias) / invMassSum;
      const impulse = normal.clone().scale(j);

      this.bodyA.linearVelocity.subtract(impulse.clone().scale(this.bodyA.invMass));
      this.bodyA.angularVelocity -= rnA * j * this.bodyA.invInertia;

      this.bodyB.linearVelocity.add(impulse.clone().scale(this.bodyB.invMass));
      this.bodyB.angularVelocity += rnB * j * this.bodyB.invInertia;
    }
  }
}
