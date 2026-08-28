/**
 * Voronoi.ts
 * Cellular / Worley Noise generator.
 * Computes F1 (closest feature point distance), F2 (second closest), F2 - F1 (cell boundaries),
 * and supports Euclidean, Manhattan, and Chebyshev distance metrics for procedural biomes, stone, and crystal textures.
 */

import { Vector2 } from './Vector2';

export enum DistanceMetric {
  EUCLIDEAN,
  MANHATTAN,
  CHEBYSHEV
}

export interface VoronoiResult {
  f1: number;
  f2: number;
  cellIndex: number;
  cellCenter: Vector2;
}

export class Voronoi {
  private seed: number;

  constructor(seed: number = 777) {
    this.seed = seed;
  }

  public setSeed(seed: number): void {
    this.seed = seed;
  }

  private hash2D(ix: number, iy: number): Vector2 {
    let n = Math.sin(ix * 127.1 + iy * 311.7 + this.seed) * 43758.5453123;
    const rx = n - Math.floor(n);
    n = Math.sin(ix * 269.5 + iy * 183.3 + this.seed) * 43758.5453123;
    const ry = n - Math.floor(n);
    return new Vector2(rx, ry);
  }

  private calculateDistance(dx: number, dy: number, metric: DistanceMetric): number {
    switch (metric) {
      case DistanceMetric.EUCLIDEAN:
        return Math.sqrt(dx * dx + dy * dy);
      case DistanceMetric.MANHATTAN:
        return Math.abs(dx) + Math.abs(dy);
      case DistanceMetric.CHEBYSHEV:
        return Math.max(Math.abs(dx), Math.abs(dy));
      default:
        return Math.sqrt(dx * dx + dy * dy);
    }
  }

  /** Evaluates Voronoi diagram at coordinate (x, y) */
  public sample2D(x: number, y: number, metric: DistanceMetric = DistanceMetric.EUCLIDEAN): VoronoiResult {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;

    let f1 = Infinity;
    let f2 = Infinity;
    let cellIndex = 0;
    let bestCenter = new Vector2();

    // Check 3x3 surrounding neighboring grid cells
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const neighborGridX = ix + i;
        const neighborGridY = iy + j;
        const featurePointOffset = this.hash2D(neighborGridX, neighborGridY);

        const pointX = i + featurePointOffset.x;
        const pointY = j + featurePointOffset.y;

        const dx = pointX - fx;
        const dy = pointY - fy;

        const d = this.calculateDistance(dx, dy, metric);

        if (d < f1) {
          f2 = f1;
          f1 = d;
          cellIndex = (neighborGridX * 73856093) ^ (neighborGridY * 19349663);
          bestCenter.set(neighborGridX + featurePointOffset.x, neighborGridY + featurePointOffset.y);
        } else if (d < f2) {
          f2 = d;
        }
      }
    }

    return {
      f1,
      f2,
      cellIndex,
      cellCenter: bestCenter
    };
  }

  /** Evaluates cell edge border intensity: (F2 - F1) */
  public sampleBorder(x: number, y: number, metric: DistanceMetric = DistanceMetric.EUCLIDEAN): number {
    const res = this.sample2D(x, y, metric);
    return res.f2 - res.f1;
  }
}
