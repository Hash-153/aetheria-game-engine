/**
 * Ray.ts
 * 3D Ray definition with origin and normalized direction.
 * Provides analytical intersection tests against spheres, planes, triangles, and boxes.
 */

import { Vector3 } from './Vector3';
import { Plane } from './Plane';
import { BoundingBox } from './BoundingBox';
import { BoundingSphere } from './BoundingSphere';

export class Ray {
  public origin: Vector3;
  public direction: Vector3;

  constructor(origin: Vector3 = new Vector3(), direction: Vector3 = new Vector3(0, 0, 1)) {
    this.origin = origin;
    this.direction = direction.normalized();
  }

  public clone(): Ray {
    return new Ray(this.origin.clone(), this.direction.clone());
  }

  public copy(ray: Ray): this {
    this.origin.copy(ray.origin);
    this.direction.copy(ray.direction);
    return this;
  }

  public at(t: number, out: Vector3 = new Vector3()): Vector3 {
    return out.copy(this.direction).scale(t).add(this.origin);
  }

  public intersectPlane(plane: Plane): number | null {
    const denominator = plane.normal.dot(this.direction);
    if (Math.abs(denominator) < 1e-6) {
      return null; // Parallel to plane
    }
    const t = -(this.origin.dot(plane.normal) + plane.constant) / denominator;
    return t >= 0 ? t : null;
  }

  public intersectSphere(sphere: BoundingSphere): number | null {
    const v = Vector3.subtract(sphere.center, this.origin);
    const tca = v.dot(this.direction);
    const d2 = v.dot(v) - tca * tca;
    const radius2 = sphere.radius * sphere.radius;

    if (d2 > radius2) return null;

    const thc = Math.sqrt(radius2 - d2);
    const t0 = tca - thc;
    const t1 = tca + thc;

    if (t0 < 0 && t1 < 0) return null;
    if (t0 < 0) return t1;
    return t0;
  }

  public intersectBox(box: BoundingBox): number | null {
    let tmin = -Infinity;
    let tmax = Infinity;

    const invDirX = 1 / this.direction.x;
    const invDirY = 1 / this.direction.y;
    const invDirZ = 1 / this.direction.z;

    // X slab
    let t1 = (box.min.x - this.origin.x) * invDirX;
    let t2 = (box.max.x - this.origin.x) * invDirX;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;

    // Y slab
    t1 = (box.min.y - this.origin.y) * invDirY;
    t2 = (box.max.y - this.origin.y) * invDirY;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;

    // Z slab
    t1 = (box.min.z - this.origin.z) * invDirZ;
    t2 = (box.max.z - this.origin.z) * invDirZ;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;

    if (tmax < 0) return null;
    return tmin >= 0 ? tmin : tmax;
  }

  /**
   * Möller–Trumbore ray-triangle intersection algorithm.
   */
  public intersectTriangle(a: Vector3, b: Vector3, c: Vector3, backfaceCulling: boolean = true): number | null {
    const edge1 = Vector3.subtract(b, a);
    const edge2 = Vector3.subtract(c, a);
    const pvec = Vector3.cross(this.direction, edge2);
    const det = edge1.dot(pvec);

    if (backfaceCulling) {
      if (det < 1e-6) return null;
    } else {
      if (Math.abs(det) < 1e-6) return null;
    }

    const invDet = 1 / det;
    const tvec = Vector3.subtract(this.origin, a);
    const u = tvec.dot(pvec) * invDet;
    if (u < 0 || u > 1) return null;

    const qvec = Vector3.cross(tvec, edge1);
    const v = this.direction.dot(qvec) * invDet;
    if (v < 0 || u + v > 1) return null;

    const t = edge2.dot(qvec) * invDet;
    return t >= 0 ? t : null;
  }
}
