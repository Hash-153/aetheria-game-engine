/**
 * Vector4.ts
 * 4D Vector representation for homogeneous coordinates, shader uniforms, and quaternion math.
 */

import { Vector3 } from './Vector3';

export class Vector4 {
  public x: number;
  public y: number;
  public z: number;
  public w: number;

  constructor(x: number = 0, y: number = 0, z: number = 0, w: number = 1) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }

  public static readonly ZERO = Object.freeze(new Vector4(0, 0, 0, 0));
  public static readonly ONE = Object.freeze(new Vector4(1, 1, 1, 1));

  public clone(): Vector4 {
    return new Vector4(this.x, this.y, this.z, this.w);
  }

  public copy(v: Vector4): this {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    this.w = v.w;
    return this;
  }

  public set(x: number, y: number, z: number, w: number): this {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
    return this;
  }

  public add(v: Vector4): this {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    this.w += v.w;
    return this;
  }

  public static add(a: Vector4, b: Vector4): Vector4 {
    return new Vector4(a.x + b.x, a.y + b.y, a.z + b.z, a.w + b.w);
  }

  public subtract(v: Vector4): this {
    this.x -= v.x;
    this.y -= v.y;
    this.z -= v.z;
    this.w -= v.w;
    return this;
  }

  public static subtract(a: Vector4, b: Vector4): Vector4 {
    return new Vector4(a.x - b.x, a.y - b.y, a.z - b.z, a.w - b.w);
  }

  public scale(s: number): this {
    this.x *= s;
    this.y *= s;
    this.z *= s;
    this.w *= s;
    return this;
  }

  public multiply(v: Vector4): this {
    this.x *= v.x;
    this.y *= v.y;
    this.z *= v.z;
    this.w *= v.w;
    return this;
  }

  public divideScalar(s: number): this {
    if (s === 0) {
      this.set(0, 0, 0, 0);
      return this;
    }
    const inv = 1 / s;
    this.x *= inv;
    this.y *= inv;
    this.z *= inv;
    this.w *= inv;
    return this;
  }

  public dot(v: Vector4): number {
    return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
  }

  public static dot(a: Vector4, b: Vector4): number {
    return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
  }

  public lengthSquared(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }

  public length(): number {
    return Math.sqrt(this.lengthSquared());
  }

  public normalize(): this {
    const lenSq = this.lengthSquared();
    if (lenSq > 1e-12) {
      const inv = 1 / Math.sqrt(lenSq);
      this.x *= inv;
      this.y *= inv;
      this.z *= inv;
      this.w *= inv;
    } else {
      this.set(0, 0, 0, 0);
    }
    return this;
  }

  public lerp(target: Vector4, alpha: number): this {
    this.x += (target.x - this.x) * alpha;
    this.y += (target.y - this.y) * alpha;
    this.z += (target.z - this.z) * alpha;
    this.w += (target.w - this.w) * alpha;
    return this;
  }

  public toVector3(): Vector3 {
    if (this.w !== 0 && this.w !== 1) {
      return new Vector3(this.x / this.w, this.y / this.w, this.z / this.w);
    }
    return new Vector3(this.x, this.y, this.z);
  }

  public toArray(): [number, number, number, number] {
    return [this.x, this.y, this.z, this.w];
  }

  public toString(): string {
    return `Vector4(${this.x.toFixed(3)}, ${this.y.toFixed(3)}, ${this.z.toFixed(3)}, ${this.w.toFixed(3)})`;
  }
}
