/**
 * SpringJoint2D.ts
 * Hooke's Law Spring Joint with damping constraint.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D } from './RigidBody2D';

export class SpringJoint2D {
  public bodyA: RigidBody2D;
  public bodyB: RigidBody2D;
  public localAnchorA: Vector2;
  public localAnchorB: Vector2;
  public restLength: number;
  public stiffness: number; // k
  public damping: number;   // c

  constructor(
    bodyA: RigidBody2D,
    bodyB: RigidBody2D,
    localAnchorA: Vector2 = new Vector2(),
    localAnchorB: Vector2 = new Vector2(),
    restLength: number = 50,
    stiffness: number = 100,
    damping: number = 5
  ) {
    this.bodyA = bodyA;
    this.bodyB = bodyB;
    this.localAnchorA = localAnchorA.clone();
    this.localAnchorB = localAnchorB.clone();
    this.restLength = restLength;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  public update(deltaTime: number): void {
    const worldA = this.bodyA.position.clone().add(this.localAnchorA.clone().rotate(this.bodyA.rotation));
    const worldB = this.bodyB.position.clone().add(this.localAnchorB.clone().rotate(this.bodyB.rotation));

    const delta = Vector2.subtract(worldB, worldA);
    const currentLength = delta.length();
    if (currentLength === 0) return;

    const normal = delta.clone().divideScalar(currentLength);
    const displacement = currentLength - this.restLength;

    // Hooke's law: F_spring = -k * x
    const springForce = normal.clone().scale(this.stiffness * displacement);

    // Damping: F_damping = -c * (v_rel . normal)
    const relativeVel = Vector2.subtract(this.bodyB.linearVelocity, this.bodyA.linearVelocity);
    const dampingForce = normal.clone().scale(this.damping * relativeVel.dot(normal));

    const totalForce = springForce.add(dampingForce);

    this.bodyA.applyForce(totalForce);
    this.bodyB.applyForce(totalForce.clone().negate());
  }
}
