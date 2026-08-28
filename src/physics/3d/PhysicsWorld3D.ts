/**
 * PhysicsWorld3D.ts
 * 3D Physics World coordinator with GJK/EPA narrowphase and numerical integration.
 */

import { Vector3 } from '../../core/math/Vector3';
import { EntityId } from '../../core/ecs/Entity';
import { RigidBody3D, BodyType3D } from './RigidBody3D';
import { Collider3D } from './Collider3D';
import { GJK } from './GJK';
import { EPA } from './EPA';
import { CollisionResolver3D } from './CollisionResolver3D';

export class PhysicsWorld3D {
  public gravity: Vector3 = new Vector3(0, -9.81, 0);

  public step(
    deltaTime: number,
    entities: readonly EntityId[],
    bodies: Map<EntityId, RigidBody3D>,
    colliders: Map<EntityId, Collider3D>
  ): void {
    if (deltaTime <= 0) return;

    // 1. Integrate forces
    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      if (!body || body.type !== BodyType3D.DYNAMIC) continue;

      body.linearVelocity.addScaledVector(this.gravity, body.gravityScale * deltaTime);
      body.linearVelocity.addScaledVector(body.forceAccumulator, body.invMass * deltaTime);

      body.linearVelocity.scale(Math.max(0, 1 - body.linearDamping));
      body.angularVelocity.scale(Math.max(0, 1 - body.angularDamping));

      body.clearForces();
    }

    // 2. Collision detection and response (GJK & EPA)
    for (let i = 0; i < entities.length; i++) {
      const idA = entities[i];
      const bodyA = bodies.get(idA);
      const colA = colliders.get(idA);
      if (!bodyA || !colA) continue;

      for (let j = i + 1; j < entities.length; j++) {
        const idB = entities[j];
        const bodyB = bodies.get(idB);
        const colB = colliders.get(idB);
        if (!bodyB || !colB) continue;

        if (bodyA.invMass === 0 && bodyB.invMass === 0) continue;

        const simplex: Vector3[] = [];
        const intersects = GJK.testIntersection(
          colA, bodyA.position, bodyA.rotation,
          colB, bodyB.position, bodyB.rotation,
          simplex
        );

        if (intersects) {
          const manifold = EPA.computePenetration(
            colA, bodyA.position, bodyA.rotation,
            colB, bodyB.position, bodyB.rotation,
            simplex
          );

          CollisionResolver3D.resolve(bodyA, bodyB, manifold.normal, manifold.penetration);
        }
      }
    }

    // 3. Integrate positions
    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      if (!body || body.type === BodyType3D.STATIC) continue;

      body.position.addScaledVector(body.linearVelocity, deltaTime);
    }
  }
}
