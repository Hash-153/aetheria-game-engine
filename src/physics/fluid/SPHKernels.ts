/**
 * SPHKernels.ts
 * Standard cubic spline and smoothing kernels for Smoothed Particle Hydrodynamics (SPH).
 * Provides Müller poly6 density kernel, spiky pressure gradient kernel, and viscosity laplacian kernel.
 */

import { Vector2 } from '../../core/math/Vector2';

export class SPHKernels {
  /** Müller Poly6 kernel for density evaluation */
  public static poly6(rSq: number, h: number): number {
    const hSq = h * h;
    if (rSq < 0 || rSq > hSq) return 0;
    const diff = hSq - rSq;
    const coef = 315 / (64 * Math.PI * Math.pow(h, 9));
    return coef * diff * diff * diff;
  }

  /** Müller Spiky kernel gradient for pressure force calculation */
  public static spikyGradient(r: Vector2, dist: number, h: number): Vector2 {
    if (dist <= 0 || dist > h) return new Vector2();
    const diff = h - dist;
    const coef = -45 / (Math.PI * Math.pow(h, 6));
    const factor = coef * diff * diff;
    return r.clone().divideScalar(dist).scale(factor);
  }

  /** Viscosity kernel laplacian for kinetic shear dissipation */
  public static viscosityLaplacian(dist: number, h: number): number {
    if (dist < 0 || dist > h) return 0;
    const coef = 45 / (Math.PI * Math.pow(h, 6));
    return coef * (h - dist);
  }
}
