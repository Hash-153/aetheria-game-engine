/**
 * CapsuleCollider3D.ts
 * 3D Capsule collider (swept sphere along Y-axis line segment).
 */

import { Collider3D, ColliderType3D } from './Collider3D';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { BoundingBox } from '../../core/math/BoundingBox';

export class CapsuleCollider3D extends Collider3D {
  public radius: number;
  public height: number; // Total height

  constructor(radius: number = 0.4, height: number = 1.8, offset: Vector3 = new Vector3()) {
    super(ColliderType3D.CAPSULE);
    this.radius = radius;
    this.height = height;
    this.offset.copy(offset);
  }

  public get halfSegmentLength(): number {
    return Math.max(0, (this.height - 2 * this.radius) * 0.5);
  }

  public getSupportPoint(direction: Vector3, position: Vector3, rotation: Quaternion): Vector3 {
    const invRot = rotation.clone().invert();
    const localDir = invRot.rotateVector3(direction);

    // Pick top or bottom segment sphere center
    const localCenter = new Vector3(
      this.offset.x,
      this.offset.y + (localDir.y >= 0 ? this.halfSegmentLength : -this.halfSegmentLength),
      this.offset.z
    );

    const worldCenter = rotation.rotateVector3(localCenter).add(position);
    return worldCenter.add(direction.normalized().scale(this.radius));
  }

  public getAABB(position: Vector3, rotation: Quaternion, outBox: BoundingBox): BoundingBox {
    outBox.makeEmpty();
    const center = rotation.rotateVector3(this.offset).add(position);
    const halfSeg = this.halfSegmentLength;

    const topCenter = rotation.rotateVector3(new Vector3(0, halfSeg, 0)).add(center);
    const bottomCenter = rotation.rotateVector3(new Vector3(0, -halfSeg, 0)).add(center);

    outBox.expandByPoint(new Vector3(topCenter.x + this.radius, topCenter.y + this.radius, topCenter.z + this.radius));
    outBox.expandByPoint(new Vector3(topCenter.x - this.radius, topCenter.y - this.radius, topCenter.z - this.radius));
    outBox.expandByPoint(new Vector3(bottomCenter.x + this.radius, bottomCenter.y + this.radius, bottomCenter.z + this.radius));
    outBox.expandByPoint(new Vector3(bottomCenter.x - this.radius, bottomCenter.y - this.radius, bottomCenter.z - this.radius));

    return outBox;
  }
}
