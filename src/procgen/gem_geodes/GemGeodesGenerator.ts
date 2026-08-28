/**
 * GemGeodesGenerator.ts & CrystalLatticeAndHydrothermalGrowthPhysics.ts
 * Procedural Hollow Quartz Geodes, Gibbs Crystal Nucleation, and Fick's Solute Diffusion Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface HollowGeodeNode {
  position: Vector3;
  geodeDiameterMeters: number;
  gemstoneType: 'IMPERIAL_EMERALD' | 'ASTRAL_DIAMOND' | 'VIOLET_AMETHYST';
  crystalPurityFactor: number;
}

export class GemGeodesGenerator {
  public static generateGeodes(geodeCount: number = 7): {
    geodes: HollowGeodeNode[];
    props: RoomProp[];
  } {
    const geodes: HollowGeodeNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Hydrothermal Mother Vug
    props.push({ type: 'prop_hydrothermal_mother_vug', position: { x: 0, y: 0 } as any, rotation: 0 });

    const gems: Array<HollowGeodeNode['gemstoneType']> = ['IMPERIAL_EMERALD', 'ASTRAL_DIAMOND', 'VIOLET_AMETHYST'];

    for (let i = 0; i < geodeCount; i++) {
      const angle = (i / geodeCount) * Math.PI * 2;
      const r = 24.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -70.0 + (i % 2) * 15.0, Math.sin(angle) * r);

      geodes.push({
        position: pos,
        geodeDiameterMeters: 5.0 + (i % 3) * 2.0,
        gemstoneType: gems[i % gems.length],
        crystalPurityFactor: 0.96 + (i % 4) * 0.01
      });

      props.push({ type: 'prop_hollow_quartz_geode', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_hydrothermal_mineral_seep', position: { x: pos.x + 2, y: pos.z } as any, rotation: 0 });
    }

    return { geodes, props };
  }
}

export class CrystalLatticeAndHydrothermalGrowthPhysics {
  /** Computes Gibbs free energy nucleation barrier for hydrothermal crystals: deltaG_star = (16 * pi * gamma^3 * v^2) / (3 * deltaMu^2) */
  public static computeNucleationBarrierJoules(
    surfaceEnergyJm2: number = 0.25,
    molarVolumeM3: number = 0.000022,
    chemicalPotentialDiffJ: number = 5.0e-20
  ): number {
    const numerator = 16.0 * Math.PI * Math.pow(surfaceEnergyJm2, 3) * Math.pow(molarVolumeM3, 2);
    const denominator = 3.0 * Math.pow(chemicalPotentialDiffJ, 2);
    return numerator / denominator;
  }

  /** Computes 1D solute diffusion concentration via Fick's Second Law: C(x, t) = C_0 * erfc(x / (2 * sqrt(D * t))) */
  public static computeSoluteConcentration(
    initialConcentrationC0: number = 100.0,
    distanceMeters: number = 0.05,
    diffusionCoeffM2s: number = 1.5e-9,
    timeSeconds: number = 3600.0
  ): number {
    const z = distanceMeters / (2.0 * Math.sqrt(diffusionCoeffM2s * timeSeconds));
    // Approximation of erfc(z)
    const erfcVal = Math.exp(-z * z) / (1.0 + 0.5 * z);
    return initialConcentrationC0 * erfcVal;
  }
}
