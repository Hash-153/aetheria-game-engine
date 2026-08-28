/**
 * BoxCollider3D.ts
 * 3D Oriented Bounding Box (OBB) collider.
 */

import { Collider3D, ColliderType3D } from './Collider3D';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { BoundingBox } from '../../core/math/BoundingBox';

export class BoxCollider3D extends Collider3D {
  public halfExtents: Vector3;

  constructor(halfExtents: Vector3 = new Vector3(0.5, 0.5, 0.5), offset: Vector3 = new Vector3()) {
    super(ColliderType3D.BOX);
    this.halfExtents = halfExtents.clone();
    this.offset.copy(offset);
  }

  public getSupportPoint(direction: Vector3, position: Vector3, rotation: Quaternion): Vector3 {
    // Transform direction into local space
    const invRot = rotation.clone().invert();
    const localDir = invRot.rotateVector3(direction);

    // Furthest corner in local space
    const localSupport = new Vector3(
      localDir.x >= 0 ? this.halfExtents.x : -this.halfExtents.x,
      localDir.y >= 0 ? this.halfExtents.y : -this.halfExtents.y,
      localDir.z >= 0 ? this.halfExtents.z : -this.halfExtents.z
    ).add(this.offset);

    // Transform back to world space
    return rotation.rotateVector3(localSupport).add(position);
  }

  public getAABB(position: Vector3, rotation: Quaternion, outBox: BoundingBox): BoundingBox {
    outBox.makeEmpty();
    const center = rotation.rotateVector3(this.offset).add(position);
    const h = this.halfExtents;

    const corners = [
      new Vector3(-h.x, -h.y, -h.z),
      new Vector3(h.x, -h.y, -h.z),
      new Vector3(-h.x, h.y, -h.z),
      new Vector3(h.x, h.y, -h.z),
      new Vector3(-h.x, -h.y, h.z),
      new Vector3(h.x, -h.y, h.z),
      new Vector3(-h.x, h.y, h.z),
      new Vector3(h.x, h.y, h.z)
    ];

    for (let i = 0; i < 8; i++) {
      const worldCorner = rotation.rotateVector3(corners[i]).add(center);
      outBox.expandByPoint(worldCorner);
    }

    return outBox;
  }
}
