/**
 * PhysicsWorld2D.ts
 * 2D Physics World coordinator.
 * Manages broadphase spatial hashing, narrowphase SAT collision detection,
 * sequential impulse solving, spring/distance joints, and numerical integration.
 */

import { Vector2 } from '../../core/math/Vector2';
import { EntityId } from '../../core/ecs/Entity';
import { RigidBody2D, BodyType2D } from './RigidBody2D';
import { Collider2D, ColliderType2D } from './Collider2D';
import { BoxCollider2D } from './BoxCollider2D';
import { CircleCollider2D } from './CircleCollider2D';
import { PolygonCollider2D } from './PolygonCollider2D';
import { Manifold2D } from './Manifold2D';
import { SAT } from './SAT';
import { CollisionResolver2D } from './CollisionResolver2D';
import { SpatialBroadphase2D } from './SpatialBroadphase2D';
import { SpringJoint2D } from './SpringJoint2D';
import { DistanceJoint2D } from './DistanceJoint2D';

export class PhysicsWorld2D {
  public gravity: Vector2 = new Vector2(0, 480); // Pixels/sec^2
  public velocityIterations: number = 8;
  public positionIterations: number = 3;

  private broadphase = new SpatialBroadphase2D(64);
  private manifolds: Manifold2D[] = [];
  private springJoints: SpringJoint2D[] = [];
  private distanceJoints: DistanceJoint2D[] = [];
  public bodies: RigidBody2D[] = [];

  public addBody(body: RigidBody2D): void {
    if (!this.bodies.includes(body)) {
      this.bodies.push(body);
    }
  }

  public removeBody(body: RigidBody2D): void {
    const idx = this.bodies.indexOf(body);
    if (idx !== -1) this.bodies.splice(idx, 1);
  }

  public clear(): void {
    this.bodies.length = 0;
    this.manifolds.length = 0;
    this.springJoints.length = 0;
    this.distanceJoints.length = 0;
  }

  public addSpringJoint(joint: SpringJoint2D): void {
    this.springJoints.push(joint);
  }

  public addDistanceJoint(joint: DistanceJoint2D): void {
    this.distanceJoints.push(joint);
  }

  public step(
    deltaTime: number,
    entitiesOrEmpty?: readonly EntityId[],
    bodiesMap?: Map<EntityId, RigidBody2D>,
    collidersMap?: Map<EntityId, Collider2D>
  ): void {
    if (deltaTime <= 0) return;

    if (!entitiesOrEmpty || !bodiesMap || !collidersMap) {
      for (let i = 0; i < this.bodies.length; i++) {
        const body = this.bodies[i];
        if (body.type !== BodyType2D.STATIC) {
          body.position.addScaledVector(body.linearVelocity, deltaTime);
          body.rotation += body.angularVelocity * deltaTime;
        }
      }
      return;
    }

    const entities = entitiesOrEmpty;
    const bodies = bodiesMap;
    const colliders = collidersMap;
    const invDt = 1.0 / deltaTime;

    // 1. Integrate forces (Gravity, Damping, and applied forces)
    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      if (!body || body.type !== BodyType2D.DYNAMIC) continue;

      // Apply gravity
      body.linearVelocity.addScaledVector(this.gravity, body.gravityScale * deltaTime);

      // Apply external forces
      body.linearVelocity.addScaledVector(body.forceAccumulator, body.invMass * deltaTime);
      body.angularVelocity += body.torqueAccumulator * body.invInertia * deltaTime;

      // Apply damping
      body.linearVelocity.scale(Math.max(0, 1 - body.linearDamping));
      body.angularVelocity *= Math.max(0, 1 - body.angularDamping);

      body.clearForces();
    }

    // 2. Update Spring Joints
    for (let i = 0; i < this.springJoints.length; i++) {
      this.springJoints[i].update(deltaTime);
    }

    // 3. Broadphase collision pair generation
    const pairs = this.broadphase.computePairs(entities, bodies, colliders);
    this.manifolds.length = 0;

    // 4. Narrowphase SAT detection
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      const manifold = new Manifold2D();
      manifold.entityA = p.entityA;
      manifold.entityB = p.entityB;
      manifold.bodyA = p.bodyA;
      manifold.bodyB = p.bodyB;
      manifold.colliderA = p.colliderA;
      manifold.colliderB = p.colliderB;
      manifold.friction = Math.sqrt(p.colliderA.material.friction * p.colliderB.material.friction);
      manifold.restitution = Math.max(p.colliderA.material.restitution, p.colliderB.material.restitution);

      const collided = this.testCollision(p.bodyA, p.colliderA, p.bodyB, p.colliderB, manifold);
      if (collided) {
        this.manifolds.push(manifold);
      }
    }

    // 5. Pre-solve impulses
    for (let i = 0; i < this.manifolds.length; i++) {
      CollisionResolver2D.preSolve(this.manifolds[i], invDt);
    }

    // 6. Velocity iteration solving
    for (let iter = 0; iter < this.velocityIterations; iter++) {
      for (let i = 0; i < this.distanceJoints.length; i++) {
        this.distanceJoints[i].solveVelocity();
      }
      for (let i = 0; i < this.manifolds.length; i++) {
        CollisionResolver2D.applyImpulse(this.manifolds[i]);
      }
    }

    // 7. Integrate positions and rotations
    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      if (!body || body.type === BodyType2D.STATIC) continue;

      body.position.addScaledVector(body.linearVelocity, deltaTime);
      body.rotation += body.angularVelocity * deltaTime;
    }

    // 8. Positional stabilization
    for (let iter = 0; iter < this.positionIterations; iter++) {
      for (let i = 0; i < this.manifolds.length; i++) {
        CollisionResolver2D.positionalCorrection(this.manifolds[i]);
      }
    }
  }

  private testCollision(
    bodyA: RigidBody2D, colA: Collider2D,
    bodyB: RigidBody2D, colB: Collider2D,
    manifold: Manifold2D
  ): boolean {
    if (colA.type === ColliderType2D.CIRCLE && colB.type === ColliderType2D.CIRCLE) {
      return SAT.testCircleVsCircle(
        bodyA.position, bodyA.rotation, colA as CircleCollider2D,
        bodyB.position, bodyB.rotation, colB as CircleCollider2D,
        manifold
      );
    }

    if (colA.type === ColliderType2D.BOX && colB.type === ColliderType2D.BOX) {
      const vertsA = (colA as BoxCollider2D).getVertices(bodyA.position, bodyA.rotation);
      const vertsB = (colB as BoxCollider2D).getVertices(bodyB.position, bodyB.rotation);
      return SAT.testPolygonVsPolygon(bodyA.position, vertsA, bodyB.position, vertsB, manifold);
    }

    if (colA.type === ColliderType2D.BOX && colB.type === ColliderType2D.CIRCLE) {
      const vertsA = (colA as BoxCollider2D).getVertices(bodyA.position, bodyA.rotation);
      return SAT.testPolygonVsCircle(
        bodyA.position, bodyA.rotation, vertsA,
        bodyB.position, bodyB.rotation, colB as CircleCollider2D,
        manifold, false
      );
    }

    if (colA.type === ColliderType2D.CIRCLE && colB.type === ColliderType2D.BOX) {
      const vertsB = (colB as BoxCollider2D).getVertices(bodyB.position, bodyB.rotation);
      return SAT.testPolygonVsCircle(
        bodyB.position, bodyB.rotation, vertsB,
        bodyA.position, bodyA.rotation, colA as CircleCollider2D,
        manifold, true
      );
    }

    if (colA.type === ColliderType2D.POLYGON && colB.type === ColliderType2D.POLYGON) {
      const vertsA = (colA as PolygonCollider2D).getTransformedVertices(bodyA.position, bodyA.rotation);
      const vertsB = (colB as PolygonCollider2D).getTransformedVertices(bodyB.position, bodyB.rotation);
      return SAT.testPolygonVsPolygon(bodyA.position, vertsA, bodyB.position, vertsB, manifold);
    }

    return false;
  }
}
