/**
 * Plane.ts
 * 3D Plane representation in Hessian normal form: normal · x + constant = 0.
 */

import { Vector3 } from './Vector3';

export class Plane {
  public normal: Vector3;
  public constant: number;

  constructor(normal: Vector3 = new Vector3(0, 1, 0), constant: number = 0) {
    this.normal = normal;
    this.constant = constant;
  }

  public clone(): Plane {
    return new Plane(this.normal.clone(), this.constant);
  }

  public copy(plane: Plane): this {
    this.normal.copy(plane.normal);
    this.constant = plane.constant;
    return this;
  }

  public set(normal: Vector3, constant: number): this {
    this.normal.copy(normal);
    this.constant = constant;
    return this;
  }

  public setFromNormalAndCoplanarPoint(normal: Vector3, point: Vector3): this {
    this.normal.copy(normal).normalize();
    this.constant = -point.dot(this.normal);
    return this;
  }

  public setFromCoplanarPoints(a: Vector3, b: Vector3, c: Vector3): this {
    const ab = Vector3.subtract(b, a);
    const ac = Vector3.subtract(c, a);
    const normal = Vector3.cross(ab, ac).normalize();
    return this.setFromNormalAndCoplanarPoint(normal, a);
  }

  public normalize(): this {
    const inverseNormalLength = 1.0 / this.normal.length();
    this.normal.scale(inverseNormalLength);
    this.constant *= inverseNormalLength;
    return this;
  }

  public distanceToPoint(point: Vector3): number {
    return this.normal.dot(point) + this.constant;
  }

  public projectPoint(point: Vector3, out: Vector3 = new Vector3()): Vector3 {
    return out.copy(this.normal).scale(-this.distanceToPoint(point)).add(point);
  }

  public isFrontFacingTo(direction: Vector3): boolean {
    return this.normal.dot(direction) <= 0;
  }
}
