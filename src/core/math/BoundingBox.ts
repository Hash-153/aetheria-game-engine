/**
 * BoundingBox.ts
 * 3D Axis-Aligned Bounding Box (AABB) with volume, containment, intersection, and transformation methods.
 */

import { Vector3 } from './Vector3';
import { Matrix4 } from './Matrix4';

export class BoundingBox {
  public min: Vector3;
  public max: Vector3;

  constructor(
    min: Vector3 = new Vector3(Infinity, Infinity, Infinity),
    max: Vector3 = new Vector3(-Infinity, -Infinity, -Infinity)
  ) {
    this.min = min;
    this.max = max;
  }

  public clone(): BoundingBox {
    return new BoundingBox(this.min.clone(), this.max.clone());
  }

  public copy(box: BoundingBox): this {
    this.min.copy(box.min);
    this.max.copy(box.max);
    return this;
  }

  public set(min: Vector3, max: Vector3): this {
    this.min.copy(min);
    this.max.copy(max);
    return this;
  }

  public setFromCenterAndSize(center: Vector3, size: Vector3): this {
    const halfSize = size.clone().scale(0.5);
    this.min = Vector3.subtract(center, halfSize);
    this.max = Vector3.add(center, halfSize);
    return this;
  }

  public setFromPoints(points: Vector3[]): this {
    this.makeEmpty();
    for (const p of points) {
      this.expandByPoint(p);
    }
    return this;
  }

  public makeEmpty(): this {
    this.min.set(Infinity, Infinity, Infinity);
    this.max.set(-Infinity, -Infinity, -Infinity);
    return this;
  }

  public isEmpty(): boolean {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }

  public getCenter(out: Vector3 = new Vector3()): Vector3 {
    return this.isEmpty()
      ? out.set(0, 0, 0)
      : out.copy(this.min).add(this.max).scale(0.5);
  }

  public getSize(out: Vector3 = new Vector3()): Vector3 {
    return this.isEmpty()
      ? out.set(0, 0, 0)
      : out.copy(this.max).subtract(this.min);
  }

  public expandByPoint(point: Vector3): this {
    this.min.x = Math.min(this.min.x, point.x);
    this.min.y = Math.min(this.min.y, point.y);
    this.min.z = Math.min(this.min.z, point.z);

    this.max.x = Math.max(this.max.x, point.x);
    this.max.y = Math.max(this.max.y, point.y);
    this.max.z = Math.max(this.max.z, point.z);
    return this;
  }

  public expandByScalar(scalar: number): this {
    this.min.addScalar(-scalar);
    this.max.addScalar(scalar);
    return this;
  }

  public union(box: BoundingBox): this {
    this.min.x = Math.min(this.min.x, box.min.x);
    this.min.y = Math.min(this.min.y, box.min.y);
    this.min.z = Math.min(this.min.z, box.min.z);

    this.max.x = Math.max(this.max.x, box.max.x);
    this.max.y = Math.max(this.max.y, box.max.y);
    this.max.z = Math.max(this.max.z, box.max.z);
    return this;
  }

  public containsPoint(point: Vector3): boolean {
    return (
      point.x >= this.min.x && point.x <= this.max.x &&
      point.y >= this.min.y && point.y <= this.max.y &&
      point.z >= this.min.z && point.z <= this.max.z
    );
  }

  public containsBox(box: BoundingBox): boolean {
    return (
      this.min.x <= box.min.x && box.max.x <= this.max.x &&
      this.min.y <= box.min.y && box.max.y <= this.max.y &&
      this.min.z <= box.min.z && box.max.z <= this.max.z
    );
  }

  public intersectsBox(box: BoundingBox): boolean {
    return !(
      box.max.x < this.min.x || box.min.x > this.max.x ||
      box.max.y < this.min.y || box.min.y > this.max.y ||
      box.max.z < this.min.z || box.min.z > this.max.z
    );
  }

  public clampPoint(point: Vector3, out: Vector3 = new Vector3()): Vector3 {
    return out.copy(point).clamp(this.min, this.max);
  }

  public distanceToPoint(point: Vector3): number {
    const clamped = this.clampPoint(point);
    return clamped.distanceTo(point);
  }

  public getCorners(): Vector3[] {
    return [
      new Vector3(this.min.x, this.min.y, this.min.z),
      new Vector3(this.min.x, this.min.y, this.max.z),
      new Vector3(this.min.x, this.max.y, this.min.z),
      new Vector3(this.min.x, this.max.y, this.max.z),
      new Vector3(this.max.x, this.min.y, this.min.z),
      new Vector3(this.max.x, this.min.y, this.max.z),
      new Vector3(this.max.x, this.max.y, this.min.z),
      new Vector3(this.max.x, this.max.y, this.max.z)
    ];
  }

  public applyMatrix4(matrix: Matrix4): this {
    if (this.isEmpty()) return this;
    const corners = this.getCorners();
    this.makeEmpty();
    for (const corner of corners) {
      matrix.transformPoint3D(corner, corner);
      this.expandByPoint(corner);
    }
    return this;
  }
}
