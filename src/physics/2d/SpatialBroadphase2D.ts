/**
 * SpatialBroadphase2D.ts
 * Broadphase collision candidate generator using 2D AABB bounding volumes and spatial grid hashing.
 */

import { SpatialHashGrid } from '../../core/collections/SpatialHashGrid';
import { EntityId } from '../../core/ecs/Entity';
import { RigidBody2D } from './RigidBody2D';
import { Collider2D } from './Collider2D';
import { Vector2 } from '../../core/math/Vector2';

export interface CollisionPair2D {
  entityA: EntityId;
  entityB: EntityId;
  bodyA: RigidBody2D;
  bodyB: RigidBody2D;
  colliderA: Collider2D;
  colliderB: Collider2D;
}

export class SpatialBroadphase2D {
  private grid: SpatialHashGrid<EntityId>;
  private tempMin = new Vector2();
  private tempMax = new Vector2();

  constructor(cellSize: number = 64) {
    this.grid = new SpatialHashGrid<EntityId>(cellSize);
  }

  public computePairs(
    entities: readonly EntityId[],
    bodies: Map<EntityId, RigidBody2D>,
    colliders: Map<EntityId, Collider2D>
  ): CollisionPair2D[] {
    this.grid.clear();
    const pairs: CollisionPair2D[] = [];
    const checked = new Set<string>();

    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      const collider = colliders.get(id);
      if (!body || !collider) continue;

      collider.getAABB(body.position, body.rotation, this.tempMin, this.tempMax);
      const radius = Math.max(this.tempMax.x - this.tempMin.x, this.tempMax.y - this.tempMin.y) * 0.5;
      const center = Vector2.add(this.tempMin, this.tempMax).scale(0.5);

      this.grid.insert({
        id,
        x: center.x,
        y: center.y,
        radius
      });
    }

    for (let i = 0; i < entities.length; i++) {
      const idA = entities[i];
      const bodyA = bodies.get(idA);
      const colA = colliders.get(idA);
      if (!bodyA || !colA) continue;

      colA.getAABB(bodyA.position, bodyA.rotation, this.tempMin, this.tempMax);
      const radiusA = Math.max(this.tempMax.x - this.tempMin.x, this.tempMax.y - this.tempMin.y) * 0.5;
      const centerA = Vector2.add(this.tempMin, this.tempMax).scale(0.5);

      const neighbors = this.grid.queryRadius(centerA.x, centerA.y, radiusA * 2);

      for (let j = 0; j < neighbors.length; j++) {
        const idB = neighbors[j];
        if (idA >= idB) continue; // Deduplicate

        const bodyB = bodies.get(idB);
        const colB = colliders.get(idB);
        if (!bodyB || !colB) continue;

        // Skip two static bodies
        if (bodyA.invMass === 0 && bodyB.invMass === 0) continue;

        // Layer mask check
        if ((colA.collisionMask & colB.collisionLayer) === 0 || (colB.collisionMask & colA.collisionLayer) === 0) {
          continue;
        }

        const pairKey = `${idA}:${idB}`;
        if (!checked.has(pairKey)) {
          checked.add(pairKey);
          pairs.push({
            entityA: idA,
            entityB: idB,
            bodyA,
            bodyB,
            colliderA: colA,
            colliderB: colB
          });
        }
      }
    }

    return pairs;
  }
}
