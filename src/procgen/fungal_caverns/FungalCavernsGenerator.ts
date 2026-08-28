/**
 * FungalCavernsGenerator.ts & SporeDispersalAndPuffballPhysics.ts
 * Procedural Bioluminescent Fungus Caverns, Spore Settling Physics, and Puffball Explosions.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface GiantMushroomCapNode {
  position: Vector3;
  capRadiusMeters: number;
  stemHeightMeters: number;
  glowColor: 'BIOLUMINESCENT_CYAN' | 'PHOSPHOR_VIOLET' | 'EMERALD_GREEN';
  sporePuffballCount: number;
}

export class FungalCavernsGenerator {
  public static generateCaverns(mushroomCount: number = 8): {
    mushrooms: GiantMushroomCapNode[];
    props: RoomProp[];
  } {
    const mushrooms: GiantMushroomCapNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Mycelium Heart Shrine
    props.push({ type: 'prop_mycelium_heart_shrine', position: { x: 0, y: 0 } as any, rotation: 0 });

    const colors: Array<GiantMushroomCapNode['glowColor']> = ['BIOLUMINESCENT_CYAN', 'PHOSPHOR_VIOLET', 'EMERALD_GREEN'];

    for (let i = 0; i < mushroomCount; i++) {
      const angle = (i / mushroomCount) * Math.PI * 2;
      const r = 18.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -45.0, Math.sin(angle) * r);

      mushrooms.push({
        position: pos,
        capRadiusMeters: 5.0 + (i % 3) * 2.0,
        stemHeightMeters: 10.0 + (i % 2) * 4.0,
        glowColor: colors[i % colors.length],
        sporePuffballCount: 4 + (i % 3) * 3
      });

      props.push({ type: 'prop_giant_bioluminescent_mushroom', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_explosive_puffball_cluster', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { mushrooms, props };
  }
}

export class SporeDispersalAndPuffballPhysics {
  /** Computes Stoke's law terminal settling velocity for microscopic fungal spores: vt = (2 * r^2 * g * (rho_p - rho_f)) / (9 * mu) */
  public static computeSporeSettlingVelocityMps(
    sporeRadiusMeters: number = 0.000005, // 5 micrometers
    sporeDensityKgM3: number = 1100.0,
    airViscosityPaSec: number = 0.0000181 // Dynamic viscosity of air
  ): number {
    const gravity = 9.81;
    const airDensity = 1.225;
    return (2.0 * Math.pow(sporeRadiusMeters, 2) * gravity * (sporeDensityKgM3 - airDensity)) / (9.0 * airViscosityPaSec);
  }

  /** Computes puffball spore explosion blast radius: R_blast = (E_blast / P_ambient)^(1/3) */
  public static computePuffballBlastRadiusMeters(burstEnergyJoules: number = 450.0, ambientPressurePa: number = 101325.0): number {
    return Math.cbrt(burstEnergyJoules / ambientPressurePa) * 10.0;
  }
}
