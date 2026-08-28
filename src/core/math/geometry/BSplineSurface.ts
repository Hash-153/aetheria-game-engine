/**
 * BSplineSurface.ts
 * Bicubic Uniform B-Spline Surface Patch Evaluator.
 * Computes smoothly interpolated 3D surface points and surface normals given a 4x4 grid of control points.
 */

import { Vector3 } from '../Vector3';

export class BSplineSurface {
  private static M: number[][] = [
    [-1 / 6,  3 / 6, -3 / 6, 1 / 6],
    [ 3 / 6, -6 / 6,  3 / 6, 0],
    [-3 / 6,  0,      3 / 6, 0],
    [ 1 / 6,  4 / 6,  1 / 6, 0]
  ];

  public static evaluate(controlPoints: Vector3[][], u: number, v: number): { position: Vector3; normal: Vector3 } {
    const uVec = [u * u * u, u * u, u, 1];
    const vVec = [v * v * v, v * v, v, 1];

    const uWeights = this.multiplyMatrixVec(this.M, uVec);
    const vWeights = this.multiplyMatrixVec(this.M, vVec);

    const pos = new Vector3();

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        const weight = uWeights[i] * vWeights[j];
        pos.addScaledVector(controlPoints[i][j], weight);
      }
    }

    // Normal approximation via partial derivatives
    const du = this.evaluateTangentU(controlPoints, u, v);
    const dv = this.evaluateTangentV(controlPoints, u, v);
    const normal = du.cross(dv).normalize();

    return { position: pos, normal };
  }

  private static evaluateTangentU(cps: Vector3[][], u: number, v: number): Vector3 {
    const duVec = [3 * u * u, 2 * u, 1, 0];
    const vVec = [v * v * v, v * v, v, 1];
    const uWeights = this.multiplyMatrixVec(this.M, duVec);
    const vWeights = this.multiplyMatrixVec(this.M, vVec);
    const tan = new Vector3();
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        tan.addScaledVector(cps[i][j], uWeights[i] * vWeights[j]);
      }
    }
    return tan;
  }

  private static evaluateTangentV(cps: Vector3[][], u: number, v: number): Vector3 {
    const uVec = [u * u * u, u * u, u, 1];
    const dvVec = [3 * v * v, 2 * v, 1, 0];
    const uWeights = this.multiplyMatrixVec(this.M, uVec);
    const vWeights = this.multiplyMatrixVec(this.M, dvVec);
    const tan = new Vector3();
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        tan.addScaledVector(cps[i][j], uWeights[i] * vWeights[j]);
      }
    }
    return tan;
  }

  private static multiplyMatrixVec(m: number[][], v: number[]): number[] {
    const res = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        res[i] += m[i][j] * v[j];
      }
    }
    return res;
  }
}
