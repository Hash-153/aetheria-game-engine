/**
 * Vector3.ts
 * 3D Vector mathematics for 3D physics, spatial transformations, cameras, and audio.
 */

import { Vector2 } from './Vector2';

export class Vector3 {
  public x: number;
  public y: number;
  public z: number;

  constructor(x: number = 0, y: number = 0, z: number = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  public static readonly ZERO = Object.freeze(new Vector3(0, 0, 0));
  public static readonly ONE = Object.freeze(new Vector3(1, 1, 1));
  public static readonly UP = Object.freeze(new Vector3(0, 1, 0));
  public static readonly DOWN = Object.freeze(new Vector3(0, -1, 0));
  public static readonly LEFT = Object.freeze(new Vector3(-1, 0, 0));
  public static readonly RIGHT = Object.freeze(new Vector3(1, 0, 0));
  public static readonly FORWARD = Object.freeze(new Vector3(0, 0, 1));
  public static readonly BACK = Object.freeze(new Vector3(0, 0, -1));

  public clone(): Vector3 {
    return new Vector3(this.x, this.y, this.z);
  }

  public copy(v: Vector3): this {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    return this;
  }

  public set(x: number, y: number, z: number): this {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  public add(v: Vector3): this {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }

  public static add(a: Vector3, b: Vector3): Vector3 {
    return new Vector3(a.x + b.x, a.y + b.y, a.z + b.z);
  }

  public addScalar(s: number): this {
    this.x += s;
    this.y += s;
    this.z += s;
    return this;
  }

  public addScaledVector(v: Vector3, s: number): this {
    this.x += v.x * s;
    this.y += v.y * s;
    this.z += v.z * s;
    return this;
  }

  public subtract(v: Vector3): this {
    this.x -= v.x;
    this.y -= v.y;
    this.z -= v.z;
    return this;
  }

  public static subtract(a: Vector3, b: Vector3): Vector3 {
    return new Vector3(a.x - b.x, a.y - b.y, a.z - b.z);
  }

  public scale(s: number): this {
    this.x *= s;
    this.y *= s;
    this.z *= s;
    return this;
  }

  public multiply(v: Vector3): this {
    this.x *= v.x;
    this.y *= v.y;
    this.z *= v.z;
    return this;
  }

  public divideScalar(s: number): this {
    if (s === 0) {
      this.set(0, 0, 0);
      return this;
    }
    const inv = 1 / s;
    this.x *= inv;
    this.y *= inv;
    this.z *= inv;
    return this;
  }

  public dot(v: Vector3): number {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }

  public static dot(a: Vector3, b: Vector3): number {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  /** 3D Cross Product (orthogonal vector) */
  public cross(v: Vector3): this {
    const cx = this.y * v.z - this.z * v.y;
    const cy = this.z * v.x - this.x * v.z;
    const cz = this.x * v.y - this.y * v.x;
    this.x = cx;
    this.y = cy;
    this.z = cz;
    return this;
  }

  public static cross(a: Vector3, b: Vector3): Vector3 {
    return new Vector3(
      a.y * b.z - a.z * b.y,
      a.z * b.x - a.x * b.z,
      a.x * b.y - a.y * b.x
    );
  }

  /** Scalar Triple Product: a · (b × c) - Volume of parallelepiped */
  public static tripleProduct(a: Vector3, b: Vector3, c: Vector3): number {
    return a.dot(Vector3.cross(b, c));
  }

  public lengthSquared(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  public length(): number {
    return Math.sqrt(this.lengthSquared());
  }

  public normalize(): this {
    const lenSq = this.lengthSquared();
    if (lenSq > 1e-12) {
      const invLen = 1 / Math.sqrt(lenSq);
      this.x *= invLen;
      this.y *= invLen;
      this.z *= invLen;
    } else {
      this.set(0, 0, 0);
    }
    return this;
  }

  public normalized(): Vector3 {
    return this.clone().normalize();
  }

  public distanceTo(v: Vector3): number {
    return Math.sqrt(this.distanceToSquared(v));
  }

  public distanceToSquared(v: Vector3): number {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    const dz = this.z - v.z;
    return dx * dx + dy * dy + dz * dz;
  }

  public setLength(len: number): this {
    return this.normalize().scale(len);
  }

  public clampLength(min: number, max: number): this {
    const len = this.length();
    if (len === 0) return this;
    const clamped = Math.max(min, Math.min(max, len));
    return this.scale(clamped / len);
  }

  public clamp(min: Vector3, max: Vector3): this {
    this.x = Math.max(min.x, Math.min(max.x, this.x));
    this.y = Math.max(min.y, Math.min(max.y, this.y));
    this.z = Math.max(min.z, Math.min(max.z, this.z));
    return this;
  }

  public lerp(target: Vector3, alpha: number): this {
    this.x += (target.x - this.x) * alpha;
    this.y += (target.y - this.y) * alpha;
    this.z += (target.z - this.z) * alpha;
    return this;
  }

  public static lerp(a: Vector3, b: Vector3, alpha: number): Vector3 {
    return new Vector3(
      a.x + (b.x - a.x) * alpha,
      a.y + (b.y - a.y) * alpha,
      a.z + (b.z - a.z) * alpha
    );
  }

  /** Slerp between two unit vectors */
  public static slerp(a: Vector3, b: Vector3, alpha: number): Vector3 {
    const dot = Math.max(-1, Math.min(1, a.dot(b)));
    const theta = Math.acos(dot) * alpha;
    const relativeVec = Vector3.subtract(b, a.clone().scale(dot)).normalize();
    return Vector3.add(a.clone().scale(Math.cos(theta)), relativeVec.scale(Math.sin(theta)));
  }

  public angleTo(v: Vector3): number {
    const dot = this.dot(v);
    const lenProd = this.length() * v.length();
    if (lenProd === 0) return 0;
    const cosTheta = Math.max(-1, Math.min(1, dot / lenProd));
    return Math.acos(cosTheta);
  }

  public reflect(normal: Vector3): this {
    const d = 2 * this.dot(normal);
    this.x -= normal.x * d;
    this.y -= normal.y * d;
    this.z -= normal.z * d;
    return this;
  }

  public projectOn(target: Vector3): this {
    const lenSq = target.lengthSquared();
    if (lenSq < 1e-12) {
      this.set(0, 0, 0);
      return this;
    }
    const scalar = this.dot(target) / lenSq;
    this.x = target.x * scalar;
    this.y = target.y * scalar;
    this.z = target.z * scalar;
    return this;
  }

  public projectOnPlane(planeNormal: Vector3): this {
    const proj = this.clone().projectOn(planeNormal);
    return this.subtract(proj);
  }

  public negate(): this {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return this;
  }

  public abs(): this {
    this.x = Math.abs(this.x);
    this.y = Math.abs(this.y);
    this.z = Math.abs(this.z);
    return this;
  }

  public equals(v: Vector3, epsilon: number = 1e-6): boolean {
    return (
      Math.abs(this.x - v.x) <= epsilon &&
      Math.abs(this.y - v.y) <= epsilon &&
      Math.abs(this.z - v.z) <= epsilon
    );
  }

  public toVector2(): Vector2 {
    return new Vector2(this.x, this.y);
  }

  public toArray(): [number, number, number] {
    return [this.x, this.y, this.z];
  }

  public applyMatrix4(m: { elements: Float32Array }): this {
    const x = this.x, y = this.y, z = this.z;
    const e = m.elements;
    const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
    this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
    this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
    this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
    return this;
  }

  public applyQuaternion(q: { x: number; y: number; z: number; w: number }): this {
    const x = this.x, y = this.y, z = this.z;
    const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
    const ix = qw * x + qy * z - qz * y;
    const iy = qw * y + qz * x - qx * z;
    const iz = qw * z + qx * y - qy * x;
    const iw = -qx * x - qy * y - qz * z;
    this.x = ix * qw + iw * -qx + iy * -qz - iz * -qy;
    this.y = iy * qw + iw * -qy + iz * -qx - ix * -qz;
    this.z = iz * qw + iw * -qz + ix * -qy - iy * -qx;
    return this;
  }

  public toString(): string {
    return `Vector3(${this.x.toFixed(3)}, ${this.y.toFixed(3)}, ${this.z.toFixed(3)})`;
  }
}
