/**
 * LavaTubesGenerator.ts & LavaFluidViscosityAndRadiationPhysics.ts
 * Procedural Volcanic Lava Tubes, Magma Viscosity, and Stefan-Boltzmann Radiative Cooling.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface LavaBasinNode {
  position: Vector3;
  lavaTemperatureKelvin: number;
  basaltCrustThicknessMeters: number;
  isGeothermalVentActive: boolean;
}

export class LavaTubesGenerator {
  public static generateTubes(tubeCount: number = 6): {
    basins: LavaBasinNode[];
    props: RoomProp[];
  } {
    const basins: LavaBasinNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Magma Altar in caldera
    props.push({ type: 'prop_magma_colossus_altar', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < tubeCount; i++) {
      const angle = (i / tubeCount) * Math.PI * 2;
      const r = 22.0 + (i % 2) * 14.0;
      const pos = new Vector3(Math.cos(angle) * r, -60.0, Math.sin(angle) * r);

      basins.push({
        position: pos,
        lavaTemperatureKelvin: 1450.0 + (i % 3) * 50.0,
        basaltCrustThicknessMeters: 0.15 + (i % 2) * 0.1,
        isGeothermalVentActive: i % 2 === 0
      });

      props.push({ type: 'prop_flowing_magma_cataract', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_obsidian_stepping_stone', position: { x: pos.x + 2, y: pos.z } as any, rotation: 0 });
    }

    return { basins, props };
  }
}

export class LavaFluidViscosityAndRadiationPhysics {
  /** Computes thermal radiative cooling power via Stefan-Boltzmann Law: P = epsilon * sigma * A * (T^4 - T0^4) */
  public static computeRadiativeHeatLossWatts(
    surfaceAreaM2: number = 50.0,
    lavaTempKelvin: number = 1473.15, // 1200 deg C
    ambientTempKelvin: number = 300.0,
    emissivity: number = 0.95
  ): number {
    const sigma = 0.00000005670374419; // Stefan-Boltzmann constant W/(m2*K4)
    return emissivity * sigma * surfaceAreaM2 * (Math.pow(lavaTempKelvin, 4) - Math.pow(ambientTempKelvin, 4));
  }

  /** Computes temperature-dependent basaltic lava viscosity: eta = A * exp(B / (T - T0)) */
  public static computeLavaViscosityPaSec(tempKelvin: number): number {
    const A = 0.001;
    const B = 4500.0;
    const T0 = 900.0;
    return A * Math.exp(B / Math.max(10.0, tempKelvin - T0));
  }
}
