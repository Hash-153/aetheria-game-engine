/**
 * Spline.ts
 * Parametric curves: Quadratic/Cubic Bezier curves and Catmull-Rom Splines
 * with arc-length parameterization, tangent calculation, and equidistant point sampling.
 */

import { Vector3 } from './Vector3';

export class Spline {
  public points: Vector3[];
  public isClosed: boolean;
  public tension: number;
  private arcLengths: number[] = [];
  private totalLength: number = 0;

  constructor(points: Vector3[] = [], isClosed: boolean = false, tension: number = 0.5) {
    this.points = points;
    this.isClosed = isClosed;
    this.tension = tension;
    if (points.length >= 2) {
      this.updateArcLengths();
    }
  }

  public addPoint(p: Vector3): void {
    this.points.push(p.clone());
    this.updateArcLengths();
  }

  /** Catmull-Rom interpolation formula at parameter t in [0, 1] */
  public getPoint(t: number, out: Vector3 = new Vector3()): Vector3 {
    if (this.points.length === 0) return out.set(0, 0, 0);
    if (this.points.length === 1) return out.copy(this.points[0]);

    t = Math.max(0, Math.min(1, t));
    const pointCount = this.points.length;
    const segments = this.isClosed ? pointCount : pointCount - 1;
    const progress = t * segments;
    const index = Math.floor(progress);
    const weight = progress - index;

    const p0 = this.getPointAt(index - 1);
    const p1 = this.getPointAt(index);
    const p2 = this.getPointAt(index + 1);
    const p3 = this.getPointAt(index + 2);

    return Spline.catmullRom(p0, p1, p2, p3, weight, this.tension, out);
  }

  public getTangent(t: number, out: Vector3 = new Vector3()): Vector3 {
    const delta = 0.001;
    const t1 = Math.max(0, t - delta);
    const t2 = Math.min(1, t + delta);

    const p1 = this.getPoint(t1);
    const p2 = this.getPoint(t2);

    return out.copy(p2).subtract(p1).normalize();
  }

  public updateArcLengths(samplesPerSegment: number = 20): void {
    this.arcLengths = [0];
    this.totalLength = 0;

    const totalSamples = (this.points.length - 1) * samplesPerSegment;
    let prev = this.getPoint(0);

    for (let i = 1; i <= totalSamples; i++) {
      const t = i / totalSamples;
      const current = this.getPoint(t);
      this.totalLength += prev.distanceTo(current);
      this.arcLengths.push(this.totalLength);
      prev = current;
    }
  }

  public getLength(): number {
    return this.totalLength;
  }

  /** Retrieves point along spline parameterized by uniform distance [0, totalLength] */
  public getPointAtDistance(distance: number, out: Vector3 = new Vector3()): Vector3 {
    if (this.arcLengths.length === 0) return this.getPoint(0, out);

    distance = Math.max(0, Math.min(this.totalLength, distance));
    let low = 0;
    let high = this.arcLengths.length - 1;
    let index = 0;

    while (low <= high) {
      index = Math.floor((low + high) / 2);
      if (this.arcLengths[index] < distance) {
        low = index + 1;
      } else if (this.arcLengths[index] > distance) {
        high = index - 1;
      } else {
        break;
      }
    }

    const i = Math.max(0, Math.min(this.arcLengths.length - 2, index));
    const lengthBefore = this.arcLengths[i];
    const segmentLength = this.arcLengths[i + 1] - lengthBefore;
    const segmentFraction = segmentLength === 0 ? 0 : (distance - lengthBefore) / segmentLength;
    const t = (i + segmentFraction) / (this.arcLengths.length - 1);

    return this.getPoint(t, out);
  }

  private getPointAt(index: number): Vector3 {
    const len = this.points.length;
    if (this.isClosed) {
      return this.points[(index % len + len) % len];
    }
    return this.points[Math.max(0, Math.min(len - 1, index))];
  }

  public static catmullRom(
    p0: Vector3,
    p1: Vector3,
    p2: Vector3,
    p3: Vector3,
    t: number,
    tension: number = 0.5,
    out: Vector3 = new Vector3()
  ): Vector3 {
    const t2 = t * t;
    const t3 = t2 * t;

    const v0 = (p2.x - p0.x) * tension;
    const v1 = (p3.x - p1.x) * tension;
    out.x = (2 * p1.x - 2 * p2.x + v0 + v1) * t3 + (-3 * p1.x + 3 * p2.x - 2 * v0 - v1) * t2 + v0 * t + p1.x;

    const vy0 = (p2.y - p0.y) * tension;
    const vy1 = (p3.y - p1.y) * tension;
    out.y = (2 * p1.y - 2 * p2.y + vy0 + vy1) * t3 + (-3 * p1.y + 3 * p2.y - 2 * vy0 - vy1) * t2 + vy0 * t + p1.y;

    const vz0 = (p2.z - p0.z) * tension;
    const vz1 = (p3.z - p1.z) * tension;
    out.z = (2 * p1.z - 2 * p2.z + vz0 + vz1) * t3 + (-3 * p1.z + 3 * p2.z - 2 * vz0 - vz1) * t2 + vz0 * t + p1.z;

    return out;
  }

  /** Evaluates Cubic Bezier curve at t */
  public static cubicBezier(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3, t: number, out: Vector3 = new Vector3()): Vector3 {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;

    out.x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
    out.y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;
    out.z = uuu * p0.z + 3 * uu * t * p1.z + 3 * u * tt * p2.z + ttt * p3.z;
    return out;
  }
}
