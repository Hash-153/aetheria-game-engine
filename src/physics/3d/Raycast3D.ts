/**
 * Raycast3D.ts
 * 3D Raycasting against Box, Sphere, Capsule, and Mesh colliders.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Ray } from '../../core/math/Ray';
import { BoundingSphere } from '../../core/math/BoundingSphere';
import { EntityId } from '../../core/ecs/Entity';
import { Collider3D, ColliderType3D } from './Collider3D';
import { SphereCollider3D } from './SphereCollider3D';
import { BoxCollider3D } from './BoxCollider3D';
import { MeshCollider3D } from './MeshCollider3D';
import { RigidBody3D } from './RigidBody3D';

export interface RaycastHit3D {
  entityId: EntityId;
  point: Vector3;
  normal: Vector3;
  distance: number;
}

export class Raycast3D {
  public static cast(
    ray: Ray,
    maxDistance: number,
    entities: readonly EntityId[],
    bodies: Map<EntityId, RigidBody3D>,
    colliders: Map<EntityId, Collider3D>,
    layerMask: number = 0xffffffff
  ): RaycastHit3D | null {
    let closestHit: RaycastHit3D | null = null;
    let minDistance = maxDistance;

    for (let i = 0; i < entities.length; i++) {
      const id = entities[i];
      const body = bodies.get(id);
      const collider = colliders.get(id);
      if (!body || !collider || collider.isTrigger) continue;
      if ((collider.collisionLayer & layerMask) === 0) continue;

      if (collider.type === ColliderType3D.SPHERE) {
        const sphere = collider as SphereCollider3D;
        const center = body.rotation.rotateVector3(sphere.offset).add(body.position);
        const bs = new BoundingSphere(center, sphere.radius);
        const d = ray.intersectSphere(bs);

        if (d !== null && d < minDistance) {
          minDistance = d;
          const hitPoint = ray.at(d);
          const hitNormal = Vector3.subtract(hitPoint, center).normalize();
          closestHit = { entityId: id, point: hitPoint, normal: hitNormal, distance: d };
        }
      } else if (collider.type === ColliderType3D.BOX) {
        const box = collider as BoxCollider3D;
        const aabb = box.getAABB(body.position, body.rotation, new (box.getAABB as any).constructor());
        const d = ray.intersectBox(aabb);

        if (d !== null && d < minDistance) {
          minDistance = d;
          closestHit = {
            entityId: id,
            point: ray.at(d),
            normal: new Vector3(0, 1, 0),
            distance: d
          };
        }
      } else if (collider.type === ColliderType3D.MESH) {
        const mesh = collider as MeshCollider3D;
        const bvhHit = mesh.bvh.raycast(ray);
        if (bvhHit && bvhHit.distance < minDistance) {
          minDistance = bvhHit.distance;
          closestHit = {
            entityId: id,
            point: bvhHit.point,
            normal: new Vector3(0, 1, 0),
            distance: bvhHit.distance
          };
        }
      }
    }

    return closestHit;
  }
}
