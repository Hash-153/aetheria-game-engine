/**
 * Matrix3.ts
 * 3x3 Matrix for 2D affine transformations (translation, rotation, scale, shear)
 * and 3D normal matrices / inertia tensors.
 * Stored in column-major order matching WebGL conventions.
 */

import { Vector2 } from './Vector2';
import { Vector3 } from './Vector3';

export class Matrix3 {
  /** Elements in column-major order: [m00, m10, m20, m01, m11, m21, m02, m12, m22] */
  public elements: Float32Array;

  constructor() {
    this.elements = new Float32Array([
      1, 0, 0,
      0, 1, 0,
      0, 0, 1
    ]);
  }

  public identity(): this {
    const te = this.elements;
    te[0] = 1; te[1] = 0; te[2] = 0;
    te[3] = 0; te[4] = 1; te[5] = 0;
    te[6] = 0; te[7] = 0; te[8] = 1;
    return this;
  }

  public clone(): Matrix3 {
    const m = new Matrix3();
    m.elements.set(this.elements);
    return m;
  }

  public copy(m: Matrix3): this {
    this.elements.set(m.elements);
    return this;
  }

  public set(
    n11: number, n12: number, n13: number,
    n21: number, n22: number, n23: number,
    n31: number, n32: number, n33: number
  ): this {
    const te = this.elements;
    te[0] = n11; te[1] = n21; te[2] = n31;
    te[3] = n12; te[4] = n22; te[5] = n32;
    te[6] = n13; te[7] = n23; te[8] = n33;
    return this;
  }

  /** Multiplies this matrix by m (this = this * m) */
  public multiply(m: Matrix3): this {
    return this.multiplyMatrices(this, m);
  }

  /** Multiplies two 3x3 matrices (this = a * b) */
  public multiplyMatrices(a: Matrix3, b: Matrix3): this {
    const ae = a.elements;
    const be = b.elements;
    const te = this.elements;

    const a11 = ae[0], a12 = ae[3], a13 = ae[6];
    const a21 = ae[1], a22 = ae[4], a23 = ae[7];
    const a31 = ae[2], a32 = ae[5], a33 = ae[8];

    const b11 = be[0], b12 = be[3], b13 = be[6];
    const b21 = be[1], b22 = be[4], b23 = be[7];
    const b31 = be[2], b32 = be[5], b33 = be[8];

    te[0] = a11 * b11 + a12 * b21 + a13 * b31;
    te[3] = a11 * b12 + a12 * b22 + a13 * b32;
    te[6] = a11 * b13 + a12 * b23 + a13 * b33;

    te[1] = a21 * b11 + a22 * b21 + a23 * b31;
    te[4] = a21 * b12 + a22 * b22 + a23 * b32;
    te[7] = a21 * b13 + a22 * b23 + a23 * b33;

    te[2] = a31 * b11 + a32 * b21 + a33 * b31;
    te[5] = a31 * b12 + a32 * b22 + a33 * b32;
    te[8] = a31 * b13 + a32 * b23 + a33 * b33;

    return this;
  }

  /** Sets 2D translation, rotation (radians), and scale (TRS) */
  public makeTransform(x: number, y: number, rotation: number, sx: number, sy: number): this {
    const c = Math.cos(rotation);
    const s = Math.sin(rotation);

    this.set(
      c * sx, -s * sy, x,
      s * sx,  c * sy, y,
      0,       0,      1
    );
    return this;
  }

  public makeTranslation(x: number, y: number): this {
    this.set(
      1, 0, x,
      0, 1, y,
      0, 0, 1
    );
    return this;
  }

  public makeRotation(radians: number): this {
    const c = Math.cos(radians);
    const s = Math.sin(radians);
    this.set(
      c, -s, 0,
      s,  c, 0,
      0,  0, 1
    );
    return this;
  }

  public makeScale(sx: number, sy: number): this {
    this.set(
      sx, 0,  0,
      0,  sy, 0,
      0,  0,  1
    );
    return this;
  }

  /** Computes the determinant */
  public determinant(): number {
    const te = this.elements;
    const a = te[0], b = te[1], c = te[2];
    const d = te[3], e = te[4], f = te[5];
    const g = te[6], h = te[7], i = te[8];

    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  }

  /** Inverts the matrix */
  public invert(): this {
    const te = this.elements;
    const a11 = te[0], a21 = te[1], a31 = te[2];
    const a12 = te[3], a22 = te[4], a32 = te[5];
    const a13 = te[6], a23 = te[7], a33 = te[8];

    const t11 = a33 * a22 - a32 * a23;
    const t12 = -a33 * a12 + a32 * a13;
    const t13 = a23 * a12 - a22 * a13;

    const det = a11 * t11 + a21 * t12 + a31 * t13;
    if (Math.abs(det) < 1e-12) {
      return this.identity();
    }

    const idet = 1.0 / det;

    te[0] = t11 * idet;
    te[1] = (-a33 * a21 + a31 * a23) * idet;
    te[2] = (a32 * a21 - a31 * a22) * idet;

    te[3] = t12 * idet;
    te[4] = (a33 * a11 - a31 * a13) * idet;
    te[5] = (-a32 * a11 + a31 * a12) * idet;

    te[6] = t13 * idet;
    te[7] = (-a23 * a11 + a21 * a13) * idet;
    te[8] = (a22 * a11 - a21 * a12) * idet;

    return this;
  }

  /** Transposes in-place */
  public transpose(): this {
    const te = this.elements;
    let t: number;
    t = te[1]; te[1] = te[3]; te[3] = t;
    t = te[2]; te[2] = te[6]; te[6] = t;
    t = te[5]; te[5] = te[7]; te[7] = t;
    return this;
  }

  /** Transforms a 2D vector as a point (homogeneous coordinate w = 1) */
  public transformPoint2D(v: Vector2, out: Vector2 = new Vector2()): Vector2 {
    const te = this.elements;
    const x = v.x;
    const y = v.y;
    out.x = te[0] * x + te[3] * y + te[6];
    out.y = te[1] * x + te[4] * y + te[7];
    return out;
  }

  /** Transforms a 2D vector as a direction (homogeneous coordinate w = 0) */
  public transformDirection2D(v: Vector2, out: Vector2 = new Vector2()): Vector2 {
    const te = this.elements;
    const x = v.x;
    const y = v.y;
    out.x = te[0] * x + te[3] * y;
    out.y = te[1] * x + te[4] * y;
    return out;
  }
}
