/**
 * BoundingSphere.ts
 * 3D Bounding Sphere for ultra-fast distance and frustum culling tests.
 */

import { Vector3 } from './Vector3';
import { BoundingBox } from './BoundingBox';
import { Plane } from './Plane';

export class BoundingSphere {
  public center: Vector3;
  public radius: number;

  constructor(center: Vector3 = new Vector3(), radius: number = -1) {
    this.center = center;
    this.radius = radius;
  }

  public clone(): BoundingSphere {
    return new BoundingSphere(this.center.clone(), this.radius);
  }

  public copy(sphere: BoundingSphere): this {
    this.center.copy(sphere.center);
    this.radius = sphere.radius;
    return this;
  }

  public set(center: Vector3, radius: number): this {
    this.center.copy(center);
    this.radius = radius;
    return this;
  }

  public setFromPoints(points: Vector3[], optionalCenter?: Vector3): this {
    if (optionalCenter) {
      this.center.copy(optionalCenter);
    } else {
      const box = new BoundingBox().setFromPoints(points);
      box.getCenter(this.center);
    }

    let maxRadiusSq = 0;
    for (const p of points) {
      maxRadiusSq = Math.max(maxRadiusSq, this.center.distanceToSquared(p));
    }
    this.radius = Math.sqrt(maxRadiusSq);

    return this;
  }

  public isEmpty(): boolean {
    return this.radius < 0;
  }

  public makeEmpty(): this {
    this.center.set(0, 0, 0);
    this.radius = -1;
    return this;
  }

  public containsPoint(point: Vector3): boolean {
    return point.distanceToSquared(this.center) <= this.radius * this.radius;
  }

  public intersectsSphere(sphere: BoundingSphere): boolean {
    const radiusSum = this.radius + sphere.radius;
    return sphere.center.distanceToSquared(this.center) <= radiusSum * radiusSum;
  }

  public intersectsPlane(plane: Plane): boolean {
    return Math.abs(plane.distanceToPoint(this.center)) <= this.radius;
  }

  public union(sphere: BoundingSphere): this {
    if (sphere.isEmpty()) return this;
    if (this.isEmpty()) return this.copy(sphere);

    const toSphere = Vector3.subtract(sphere.center, this.center);
    const dist = toSphere.length();

    if (this.radius >= dist + sphere.radius) {
      return this; // This contains sphere
    }
    if (sphere.radius >= dist + this.radius) {
      return this.copy(sphere); // Sphere contains this
    }

    const newRadius = (this.radius + dist + sphere.radius) * 0.5;
    if (dist > 1e-6) {
      toSphere.normalize().scale(newRadius - this.radius);
      this.center.add(toSphere);
    }
    this.radius = newRadius;

    return this;
  }
}
