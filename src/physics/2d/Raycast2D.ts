/**
 * Raycast2D.ts
 * 2D Raycasting against Box, Circle, and Polygon colliders.
 */

import { Vector2 } from '../../core/math/Vector2';
import { EntityId } from '../../core/ecs/Entity';
import { Collider2D, ColliderType2D } from './Collider2D';
import { BoxCollider2D } from './BoxCollider2D';
import { CircleCollider2D } from './CircleCollider2D';
import { PolygonCollider2D } from './PolygonCollider2D';
import { RigidBody2D } from './RigidBody2D';

export interface RaycastHit2D {
  entityId: EntityId;
  point: Vector2;
  normal: Vector2;
  fraction: number;
  distance: number;
}

export class Raycast2D {
  public static cast(
    origin: Vector2,
    direction: Vector2,
    maxDistance: number,
    entities: readonly EntityId[],
    bodies: Map<EntityId, RigidBody2D>,
    colliders: Map<EntityId, Collider2D>,
    layerMask: number = 0xffffffff
  ): RaycastHit2D | null {
    const dir = direction.normalized();
    let closestHit: RaycastHit2D | null = null;
    let minFraction = 1.0;

    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      const collider = colliders.get(id);
      if (!body || !collider || collider.isTrigger) continue;
      if ((collider.collisionLayer & layerMask) === 0) continue;

      let hit: { fraction: number; normal: Vector2 } | null = null;

      if (collider.type === ColliderType2D.CIRCLE) {
        const circle = collider as CircleCollider2D;
        const center = circle.getCenter(body.position, body.rotation);
        hit = this.rayVsCircle(origin, dir, maxDistance, center, circle.radius);
      } else if (collider.type === ColliderType2D.BOX) {
        const box = collider as BoxCollider2D;
        const verts = box.getVertices(body.position, body.rotation);
        hit = this.rayVsPolygon(origin, dir, maxDistance, verts);
      } else if (collider.type === ColliderType2D.POLYGON) {
        const poly = collider as PolygonCollider2D;
        const verts = poly.getTransformedVertices(body.position, body.rotation);
        hit = this.rayVsPolygon(origin, dir, maxDistance, verts);
      }

      if (hit && hit.fraction < minFraction) {
        minFraction = hit.fraction;
        closestHit = {
          entityId: id,
          point: Vector2.add(origin, dir.clone().scale(hit.fraction * maxDistance)),
          normal: hit.normal,
          fraction: hit.fraction,
          distance: hit.fraction * maxDistance
        };
      }
    }

    return closestHit;
  }

  private static rayVsCircle(
    origin: Vector2,
    dir: Vector2,
    maxDist: number,
    center: Vector2,
    radius: number
  ): { fraction: number; normal: Vector2 } | null {
    const m = Vector2.subtract(origin, center);
    const b = m.dot(dir);
    const c = m.dot(m) - radius * radius;

    if (c > 0 && b > 0) return null;
    const discr = b * b - c;
    if (discr < 0) return null;

    let t = -b - Math.sqrt(discr);
    if (t < 0) t = 0;
    if (t > maxDist) return null;

    const hitPoint = Vector2.add(origin, dir.clone().scale(t));
    const normal = Vector2.subtract(hitPoint, center).normalize();

    return { fraction: t / maxDist, normal };
  }

  private static rayVsPolygon(
    origin: Vector2,
    dir: Vector2,
    maxDist: number,
    verts: Vector2[]
  ): { fraction: number; normal: Vector2 } | null {
    let tmin = 0.0;
    let tmax = maxDist;
    let hitNormal = new Vector2();

    for (let i = 0; i < verts.length; i++) {
      const v1 = verts[i];
      const v2 = verts[(i + 1) % verts.length];
      const edge = Vector2.subtract(v2, v1);
      const normal = edge.perpendicular().normalize();

      const numerator = normal.dot(Vector2.subtract(v1, origin));
      const denominator = normal.dot(dir);

      if (Math.abs(denominator) < 1e-6) {
        if (numerator < 0) return null; // Ray parallel and outside
      } else {
        const t = numerator / denominator;
        if (denominator < 0) {
          // Entering segment
          if (t > tmin) {
            tmin = t;
            hitNormal.copy(normal);
          }
        } else {
          // Exiting segment
          if (t < tmax) {
            tmax = t;
          }
        }
        if (tmin > tmax) return null;
      }
    }

    if (tmin < 0 || tmin > maxDist) return null;
    return { fraction: tmin / maxDist, normal: hitNormal };
  }
}
