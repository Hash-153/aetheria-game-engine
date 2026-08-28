/**
 * Manifold2D.ts
 * Contact manifold containing collision normal, penetration depth, contact points, and body references.
 */

import { Vector2 } from '../../core/math/Vector2';
import { EntityId } from '../../core/ecs/Entity';
import { RigidBody2D } from './RigidBody2D';
import { Collider2D } from './Collider2D';

export interface ContactPoint2D {
  position: Vector2;
  penetration: number;
  normalImpulse: number;
  tangentImpulse: number;
  rA: Vector2;
  rB: Vector2;
}

export class Manifold2D {
  public entityA: EntityId = 0;
  public entityB: EntityId = 0;
  public bodyA!: RigidBody2D;
  public bodyB!: RigidBody2D;
  public colliderA!: Collider2D;
  public colliderB!: Collider2D;

  public normal: Vector2 = new Vector2();
  public penetration: number = 0;
  public contacts: ContactPoint2D[] = [];

  public friction: number = 0.3;
  public restitution: number = 0.2;
}
