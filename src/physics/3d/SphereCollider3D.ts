/**
 * SphereCollider3D.ts
 * 3D Sphere collider.
 */

import { Collider3D, ColliderType3D } from './Collider3D';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { BoundingBox } from '../../core/math/BoundingBox';

export class SphereCollider3D extends Collider3D {
  public radius: number;

  constructor(radius: number = 0.5, offset: Vector3 = new Vector3()) {
    super(ColliderType3D.SPHERE);
    this.radius = radius;
    this.offset.copy(offset);
  }

  public getSupportPoint(direction: Vector3, position: Vector3, rotation: Quaternion): Vector3 {
    const center = rotation.rotateVector3(this.offset).add(position);
    return center.add(direction.normalized().scale(this.radius));
  }

  public getAABB(position: Vector3, rotation: Quaternion, outBox: BoundingBox): BoundingBox {
    const center = rotation.rotateVector3(this.offset).add(position);
    outBox.min.set(center.x - this.radius, center.y - this.radius, center.z - this.radius);
    outBox.max.set(center.x + this.radius, center.y + this.radius, center.z + this.radius);
    return outBox;
  }
}
