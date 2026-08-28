/**
 * CollisionResolver2D.ts
 * Sequential impulse solver for 2D rigid body contact manifolds.
 * Resolves normal restitution, Coulomb friction tangents, and Baumgarte positional stabilization.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Manifold2D } from './Manifold2D';

export class CollisionResolver2D {
  public static positionCorrectionPercent: number = 0.4;
  public static positionCorrectionSlop: number = 0.05;

  public static preSolve(manifold: Manifold2D, invDt: number): void {
    const bodyA = manifold.bodyA;
    const bodyB = manifold.bodyB;
    const normal = manifold.normal;
    const tangent = normal.perpendicular();

    for (let i = 0; i < manifold.contacts.length; i++) {
      const c = manifold.contacts[i];
      c.rA = Vector2.subtract(c.position, bodyA.position);
      c.rB = Vector2.subtract(c.position, bodyB.position);

      // Relative velocity: vB + wB x rB - vA - wA x rA
      const vA = Vector2.add(bodyA.linearVelocity, new Vector2(-bodyA.angularVelocity * c.rA.y, bodyA.angularVelocity * c.rA.x));
      const vB = Vector2.add(bodyB.linearVelocity, new Vector2(-bodyB.angularVelocity * c.rB.y, bodyB.angularVelocity * c.rB.x));
      const rv = Vector2.subtract(vB, vA);

      // Relative velocity along normal
      const contactVelocity = rv.dot(normal);

      // Restitution bias
      if (contactVelocity < -1.0) {
        c.penetration = -manifold.restitution * contactVelocity;
      }
    }
  }

  public static applyImpulse(manifold: Manifold2D): void {
    const bodyA = manifold.bodyA;
    const bodyB = manifold.bodyB;
    const normal = manifold.normal;
    const tangent = normal.perpendicular();

    for (let i = 0; i < manifold.contacts.length; i++) {
      const c = manifold.contacts[i];

      // Relative velocity
      const vA = Vector2.add(bodyA.linearVelocity, new Vector2(-bodyA.angularVelocity * c.rA.y, bodyA.angularVelocity * c.rA.x));
      const vB = Vector2.add(bodyB.linearVelocity, new Vector2(-bodyB.angularVelocity * c.rB.y, bodyB.angularVelocity * c.rB.x));
      const rv = Vector2.subtract(vB, vA);

      // Normal impulse
      const vn = rv.dot(normal);
      if (vn < 0) {
        const rnA = c.rA.cross(normal);
        const rnB = c.rB.cross(normal);
        const invMassSum = bodyA.invMass + bodyB.invMass + rnA * rnA * bodyA.invInertia + rnB * rnB * bodyB.invInertia;

        if (invMassSum > 0) {
          const jn = -(vn + c.penetration) / invMassSum;
          const impulse = normal.clone().scale(jn);

          bodyA.linearVelocity.subtract(impulse.clone().scale(bodyA.invMass));
          bodyA.angularVelocity -= rnA * jn * bodyA.invInertia;

          bodyB.linearVelocity.add(impulse.clone().scale(bodyB.invMass));
          bodyB.angularVelocity += rnB * jn * bodyB.invInertia;

          c.normalImpulse = Math.max(0, c.normalImpulse + jn);
        }
      }

      // Friction impulse (tangent)
      const vt = rv.dot(tangent);
      const rtA = c.rA.cross(tangent);
      const rtB = c.rB.cross(tangent);
      const invMassSumT = bodyA.invMass + bodyB.invMass + rtA * rtA * bodyA.invInertia + rtB * rtB * bodyB.invInertia;

      if (invMassSumT > 0) {
        let jt = -vt / invMassSumT;
        const maxFriction = manifold.friction * c.normalImpulse;
        jt = Math.max(-maxFriction, Math.min(maxFriction, jt));

        const tangentImpulse = tangent.clone().scale(jt);

        bodyA.linearVelocity.subtract(tangentImpulse.clone().scale(bodyA.invMass));
        bodyA.angularVelocity -= rtA * jt * bodyA.invInertia;

        bodyB.linearVelocity.add(tangentImpulse.clone().scale(bodyB.invMass));
        bodyB.angularVelocity += rtB * jt * bodyB.invInertia;
      }
    }
  }

  public static positionalCorrection(manifold: Manifold2D): void {
    const bodyA = manifold.bodyA;
    const bodyB = manifold.bodyB;
    const invMassSum = bodyA.invMass + bodyB.invMass;
    if (invMassSum <= 0) return;

    const correctionMag = Math.max(0, manifold.penetration - CollisionResolver2D.positionCorrectionSlop) / invMassSum * CollisionResolver2D.positionCorrectionPercent;
    const correction = manifold.normal.clone().scale(correctionMag);

    bodyA.position.subtract(correction.clone().scale(bodyA.invMass));
    bodyB.position.add(correction.clone().scale(bodyB.invMass));
  }
}
