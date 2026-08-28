/**
 * CurlNoise.ts
 * 3D Divergence-Free Curl Noise Field.
 * Computes the curl (curl = del x psi) of a 3D potential vector field for fluidic turbulent particle motion without sinks or sources.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { SimplexNoise } from '../../../core/math/SimplexNoise';

export class CurlNoise {
  private noiseX: SimplexNoise;
  private noiseY: SimplexNoise;
  private noiseZ: SimplexNoise;
  private epsilon: number = 1e-4;

  constructor(seed: number = 42) {
    this.noiseX = new SimplexNoise(seed);
    this.noiseY = new SimplexNoise(seed + 100);
    this.noiseZ = new SimplexNoise(seed + 200);
  }

  /** Evaluates potential vector field psi at point p */
  private samplePotential(p: Vector3): Vector3 {
    return new Vector3(
      this.noiseX.noise3D(p.x, p.y, p.z),
      this.noiseY.noise3D(p.x, p.y, p.z),
      this.noiseZ.noise3D(p.x, p.y, p.z)
    );
  }

  /**
   * Computes curl = (dPsi_z/dy - dPsi_y/dz, dPsi_x/dz - dPsi_z/dx, dPsi_y/dx - dPsi_x/dy)
   */
  public evaluate(p: Vector3, scale: number = 0.1): Vector3 {
    const sp = p.clone().scale(scale);
    const e = this.epsilon;

    const dx = new Vector3(e, 0, 0);
    const dy = new Vector3(0, e, 0);
    const dz = new Vector3(0, 0, e);

    const psiX_dy = (this.samplePotential(sp.clone().add(dy)).x - this.samplePotential(sp.clone().subtract(dy)).x) / (2 * e);
    const psiX_dz = (this.samplePotential(sp.clone().add(dz)).x - this.samplePotential(sp.clone().subtract(dz)).x) / (2 * e);

    const psiY_dx = (this.samplePotential(sp.clone().add(dx)).y - this.samplePotential(sp.clone().subtract(dx)).y) / (2 * e);
    const psiY_dz = (this.samplePotential(sp.clone().add(dz)).y - this.samplePotential(sp.clone().subtract(dz)).y) / (2 * e);

    const psiZ_dx = (this.samplePotential(sp.clone().add(dx)).z - this.samplePotential(sp.clone().subtract(dx)).z) / (2 * e);
    const psiZ_dy = (this.samplePotential(sp.clone().add(dy)).z - this.samplePotential(sp.clone().subtract(dy)).z) / (2 * e);

    return new Vector3(
      psiZ_dy - psiY_dz,
      psiX_dz - psiZ_dx,
      psiY_dx - psiX_dy
    );
  }
}
