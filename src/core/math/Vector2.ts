/**
 * Vector2.ts
 * High-performance 2D Vector mathematics library for physics, geometry, and rendering.
 * Provides both immutable calculations and in-place mutable operations for zero-allocation game loops.
 */

export class Vector2 {
  public x: number;
  public y: number;

  constructor(x: number = 0, y: number = 0) {
    this.x = x;
    this.y = y;
  }

  /** Static standard unit vectors */
  public static readonly ZERO = Object.freeze(new Vector2(0, 0));
  public static readonly ONE = Object.freeze(new Vector2(1, 1));
  public static readonly UP = Object.freeze(new Vector2(0, -1)); // Screen space up (y-down convention)
  public static readonly DOWN = Object.freeze(new Vector2(0, 1));
  public static readonly LEFT = Object.freeze(new Vector2(-1, 0));
  public static readonly RIGHT = Object.freeze(new Vector2(1, 0));
  public static readonly WORLD_UP = Object.freeze(new Vector2(0, 1)); // Standard Cartesian up

  /** Creates a clone of this vector */
  public clone(): Vector2 {
    return new Vector2(this.x, this.y);
  }

  /** Copies coordinates from another vector */
  public copy(v: Vector2): this {
    this.x = v.x;
    this.y = v.y;
    return this;
  }

  /** Sets coordinates */
  public set(x: number, y: number): this {
    this.x = x;
    this.y = y;
    return this;
  }

  /** Adds another vector (mutable) */
  public add(v: Vector2): this {
    this.x += v.x;
    this.y += v.y;
    return this;
  }

  /** Adds two vectors returning a new instance */
  public static add(a: Vector2, b: Vector2): Vector2 {
    return new Vector2(a.x + b.x, a.y + b.y);
  }

  /** Adds scalar values to components (mutable) */
  public addScalar(s: number): this {
    this.x += s;
    this.y += s;
    return this;
  }

  /** Adds scaled vector: this += v * s */
  public addScaledVector(v: Vector2, s: number): this {
    this.x += v.x * s;
    this.y += v.y * s;
    return this;
  }

  /** Subtracts another vector (mutable) */
  public subtract(v: Vector2): this {
    this.x -= v.x;
    this.y -= v.y;
    return this;
  }

  /** Subtracts two vectors returning a new instance */
  public static subtract(a: Vector2, b: Vector2): Vector2 {
    return new Vector2(a.x - b.x, a.y - b.y);
  }

  /** Multiplies by scalar (mutable) */
  public scale(s: number): this {
    this.x *= s;
    this.y *= s;
    return this;
  }

  /** Multiplies vector component-wise (Hadamard product) */
  public multiply(v: Vector2): this {
    this.x *= v.x;
    this.y *= v.y;
    return this;
  }

  /** Divides by scalar */
  public divideScalar(s: number): this {
    if (s === 0) {
      this.x = 0;
      this.y = 0;
      return this;
    }
    const inv = 1 / s;
    this.x *= inv;
    this.y *= inv;
    return this;
  }

  /** Computes dot product (inner product) */
  public dot(v: Vector2): number {
    return this.x * v.x + this.y * v.y;
  }

  /** Static dot product */
  public static dot(a: Vector2, b: Vector2): number {
    return a.x * b.x + a.y * b.y;
  }

  /**
   * 2D Cross product (z-component of 3D cross product with z=0)
   * Positive if 'v' is counterclockwise from 'this', negative if clockwise.
   */
  public cross(v: Vector2): number {
    return this.x * v.y - this.y * v.x;
  }

  /** Static 2D cross product */
  public static cross(a: Vector2, b: Vector2): number {
    return a.x * b.y - a.y * b.x;
  }

  /** Squared magnitude (avoids expensive sqrt) */
  public lengthSquared(): number {
    return this.x * this.x + this.y * this.y;
  }

  public lengthSq(): number {
    return this.lengthSquared();
  }

  /** Euclidean length / magnitude */
  public length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  public len(): number {
    return this.length();
  }

  /** Manhattan distance (L1 norm) */
  public manhattanLength(): number {
    return Math.abs(this.x) + Math.abs(this.y);
  }

  /** Normalizes vector to unit length in-place */
  public normalize(): this {
    const lenSq = this.lengthSquared();
    if (lenSq > 1e-12) {
      const invLen = 1 / Math.sqrt(lenSq);
      this.x *= invLen;
      this.y *= invLen;
    } else {
      this.x = 0;
      this.y = 0;
    }
    return this;
  }

  /** Returns normalized unit vector */
  public normalized(): Vector2 {
    return this.clone().normalize();
  }

  /** Distance to another point */
  public distanceTo(v: Vector2): number {
    return Math.sqrt(this.distanceToSquared(v));
  }

  /** Squared distance to another point */
  public distanceToSquared(v: Vector2): number {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return dx * dx + dy * dy;
  }

  /** Sets the length of this vector */
  public setLength(len: number): this {
    return this.normalize().scale(len);
  }

  /** Clamps the length of this vector between min and max */
  public clampLength(min: number, max: number): this {
    const len = this.length();
    if (len === 0) return this;
    const clamped = Math.max(min, Math.min(max, len));
    return this.scale(clamped / len);
  }

  /** Clamps coordinates between min and max vectors */
  public clamp(min: Vector2, max: Vector2): this {
    this.x = Math.max(min.x, Math.min(max.x, this.x));
    this.y = Math.max(min.y, Math.min(max.y, this.y));
    return this;
  }

  /** Linearly interpolates towards target vector */
  public lerp(target: Vector2, alpha: number): this {
    this.x += (target.x - this.x) * alpha;
    this.y += (target.y - this.y) * alpha;
    return this;
  }

  /** Static lerp between two vectors */
  public static lerp(a: Vector2, b: Vector2, alpha: number): Vector2 {
    return new Vector2(
      a.x + (b.x - a.x) * alpha,
      a.y + (b.y - a.y) * alpha
    );
  }

  /** Rotates vector by radians counterclockwise */
  public rotate(radians: number): this {
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const rx = this.x * cos - this.y * sin;
    const ry = this.x * sin + this.y * cos;
    this.x = rx;
    this.y = ry;
    return this;
  }

  /** Rotates around a specific pivot point */
  public rotateAround(pivot: Vector2, radians: number): this {
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const px = this.x - pivot.x;
    const py = this.y - pivot.y;
    this.x = px * cos - py * sin + pivot.x;
    this.y = px * sin + py * cos + pivot.y;
    return this;
  }

  /** Angle of vector in radians relative to positive X-axis */
  public angle(): number {
    return Math.atan2(this.y, this.x);
  }

  /** Angle between this vector and another vector in radians */
  public angleTo(v: Vector2): number {
    const dot = this.dot(v);
    const lenProd = this.length() * v.length();
    if (lenProd === 0) return 0;
    const cosTheta = Math.max(-1, Math.min(1, dot / lenProd));
    return Math.acos(cosTheta);
  }

  /** Signed angle to another vector in radians (-PI to PI) */
  public signedAngleTo(v: Vector2): number {
    return Math.atan2(this.cross(v), this.dot(v));
  }

  /** Computes perpendicular vector (rotated 90 deg counterclockwise) */
  public perpendicular(): Vector2 {
    return new Vector2(-this.y, this.x);
  }

  /** Computes right perpendicular vector (rotated 90 deg clockwise) */
  public perpendicularRight(): Vector2 {
    return new Vector2(this.y, -this.x);
  }

  /** Reflects this vector across a given surface normal */
  public reflect(normal: Vector2): this {
    const d = 2 * this.dot(normal);
    this.x -= normal.x * d;
    this.y -= normal.y * d;
    return this;
  }

  /** Projects this vector onto target vector */
  public projectOn(target: Vector2): this {
    const lenSq = target.lengthSquared();
    if (lenSq < 1e-12) {
      this.set(0, 0);
      return this;
    }
    const scalar = this.dot(target) / lenSq;
    this.x = target.x * scalar;
    this.y = target.y * scalar;
    return this;
  }

  /** Negates coordinates */
  public negate(): this {
    this.x = -this.x;
    this.y = -this.y;
    return this;
  }

  /** Absolute values for both components */
  public abs(): this {
    this.x = Math.abs(this.x);
    this.y = Math.abs(this.y);
    return this;
  }

  /** Checks approximate equality with epsilon tolerance */
  public equals(v: Vector2, epsilon: number = 1e-6): boolean {
    return Math.abs(this.x - v.x) <= epsilon && Math.abs(this.y - v.y) <= epsilon;
  }

  /** Creates vector from angle in radians and length */
  public static fromAngle(radians: number, length: number = 1): Vector2 {
    return new Vector2(Math.cos(radians) * length, Math.sin(radians) * length);
  }

  /** Creates random unit vector */
  public static random(): Vector2 {
    const theta = Math.random() * Math.PI * 2;
    return new Vector2(Math.cos(theta), Math.sin(theta));
  }

  /** Formatted string representation */
  public toString(): string {
    return `Vector2(${this.x.toFixed(3)}, ${this.y.toFixed(3)})`;
  }

  /** Converts to array */
  public toArray(): [number, number] {
    return [this.x, this.y];
  }
}
