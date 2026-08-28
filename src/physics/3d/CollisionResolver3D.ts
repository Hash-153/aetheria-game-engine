/**
 * CollisionResolver3D.ts
 * 3D Impulse solver for resolving rigid body collisions and penetration separation.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RigidBody3D } from './RigidBody3D';

export class CollisionResolver3D {
  public static resolve(
    bodyA: RigidBody3D,
    bodyB: RigidBody3D,
    normal: Vector3,
    penetration: number,
    restitution: number = 0.2
  ): void {
    const rv = Vector3.subtract(bodyB.linearVelocity, bodyA.linearVelocity);
    const velAlongNormal = rv.dot(normal);

    // If bodies are separating, do not apply impulse
    if (velAlongNormal > 0) return;

    const invMassSum = bodyA.invMass + bodyB.invMass;
    if (invMassSum === 0) return;

    const j = -(1 + restitution) * velAlongNormal / invMassSum;
    const impulse = normal.clone().scale(j);

    bodyA.linearVelocity.subtract(impulse.clone().scale(bodyA.invMass));
    bodyB.linearVelocity.add(impulse.clone().scale(bodyB.invMass));

    // Positional separation
    const percent = 0.4;
    const slop = 0.01;
    const correction = normal.clone().scale(Math.max(penetration - slop, 0) / invMassSum * percent);

    bodyA.position.subtract(correction.clone().scale(bodyA.invMass));
    bodyB.position.add(correction.clone().scale(bodyB.invMass));
  }
}
