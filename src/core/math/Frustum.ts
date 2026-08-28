/**
 * Frustum.ts
 * 6-Plane Viewing Frustum extracted from combined View-Projection matrix.
 * Used for high-efficiency camera frustum culling.
 */

import { Plane } from './Plane';
import { Matrix4 } from './Matrix4';
import { Vector3 } from './Vector3';
import { BoundingSphere } from './BoundingSphere';
import { BoundingBox } from './BoundingBox';

export class Frustum {
  public planes: Plane[];

  constructor() {
    this.planes = [
      new Plane(), // Right
      new Plane(), // Left
      new Plane(), // Bottom
      new Plane(), // Top
      new Plane(), // Far
      new Plane()  // Near
    ];
  }

  public clone(): Frustum {
    const f = new Frustum();
    for (let i = 0; i < 6; i++) {
      f.planes[i].copy(this.planes[i]);
    }
    return f;
  }

  public setFromProjectionMatrix(m: Matrix4): this {
    const me = m.elements;
    const me0 = me[0], me1 = me[1], me2 = me[2], me3 = me[3];
    const me4 = me[4], me5 = me[5], me6 = me[6], me7 = me[7];
    const me8 = me[8], me9 = me[9], me10 = me[10], me11 = me[11];
    const me12 = me[12], me13 = me[13], me14 = me[14], me15 = me[15];

    // Right
    this.planes[0].set(
      new Vector3(me3 - me0, me7 - me4, me11 - me8),
      me15 - me12
    ).normalize();

    // Left
    this.planes[1].set(
      new Vector3(me3 + me0, me7 + me4, me11 + me8),
      me15 + me12
    ).normalize();

    // Bottom
    this.planes[2].set(
      new Vector3(me3 + me1, me7 + me5, me11 + me9),
      me15 + me13
    ).normalize();

    // Top
    this.planes[3].set(
      new Vector3(me3 - me1, me7 - me5, me11 - me9),
      me15 - me13
    ).normalize();

    // Far
    this.planes[4].set(
      new Vector3(me3 - me2, me7 - me6, me11 - me10),
      me15 - me14
    ).normalize();

    // Near
    this.planes[5].set(
      new Vector3(me3 + me2, me7 + me6, me11 + me10),
      me15 + me14
    ).normalize();

    return this;
  }

  public intersectsSphere(sphere: BoundingSphere): boolean {
    const center = sphere.center;
    const negRadius = -sphere.radius;

    for (let i = 0; i < 6; i++) {
      const distance = this.planes[i].distanceToPoint(center);
      if (distance < negRadius) {
        return false;
      }
    }
    return true;
  }

  public intersectsBox(box: BoundingBox): boolean {
    const p = new Vector3();

    for (let i = 0; i < 6; i++) {
      const plane = this.planes[i];

      // Positive vertex
      p.x = plane.normal.x > 0 ? box.max.x : box.min.x;
      p.y = plane.normal.y > 0 ? box.max.y : box.min.y;
      p.z = plane.normal.z > 0 ? box.max.z : box.min.z;

      if (plane.distanceToPoint(p) < 0) {
        return false;
      }
    }
    return true;
  }

  public containsPoint(point: Vector3): boolean {
    for (let i = 0; i < 6; i++) {
      if (this.planes[i].distanceToPoint(point) < 0) {
        return false;
      }
    }
    return true;
  }
}
