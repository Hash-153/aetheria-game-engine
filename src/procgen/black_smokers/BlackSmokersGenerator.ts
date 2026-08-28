/**
 * BlackSmokersGenerator.ts & PlumeHydrodynamicsAndBuoyancyPhysics.ts
 * Procedural Hydrothermal Black Smoker Trenches, MTT Turbulent Plumes, and Sulfide Precipitation.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface HydrothermalChimneyNode {
  position: Vector3;
  chimneyHeightMeters: number;
  effluentTempKelvin: number;
  mineralPrecipitateType: 'CHALCOPYRITE_COPPER' | 'SPHALERITE_ZINC' | 'PYRITE_IRON';
  tubewormColonyDensity: number;
}

export class BlackSmokersGenerator {
  public static generateTrenches(chimneyCount: number = 8): {
    chimneys: HydrothermalChimneyNode[];
    props: RoomProp[];
  } {
    const chimneys: HydrothermalChimneyNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Abyssal Hydrothermal Core
    props.push({ type: 'prop_abyssal_hydrothermal_core', position: { x: 0, y: 0 } as any, rotation: 0 });

    const minerals: Array<HydrothermalChimneyNode['mineralPrecipitateType']> = ['CHALCOPYRITE_COPPER', 'SPHALERITE_ZINC', 'PYRITE_IRON'];

    for (let i = 0; i < chimneyCount; i++) {
      const angle = (i / chimneyCount) * Math.PI * 2;
      const r = 26.0 + (i % 3) * 10.0;
      const pos = new Vector3(Math.cos(angle) * r, -150.0, Math.sin(angle) * r);

      chimneys.push({
        position: pos,
        chimneyHeightMeters: 12.0 + (i % 3) * 6.0,
        effluentTempKelvin: 620.0 + (i % 2) * 50.0, // 350-400 deg C superheated fluid
        mineralPrecipitateType: minerals[i % minerals.length],
        tubewormColonyDensity: 80 + (i % 3) * 20
      });

      props.push({ type: 'prop_sulfide_mineral_chimney', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_chemosynthetic_tubeworm_cluster', position: { x: pos.x + 2, y: pos.z } as any, rotation: 0 });
    }

    return { chimneys, props };
  }
}

export class PlumeHydrodynamicsAndBuoyancyPhysics {
  /** Computes Morton-Taylor-Turner turbulent buoyant plume radius: b(z) = (6 / 5) * alpha * z */
  public static computePlumeRadiusMeters(heightAboveVentMeters: number = 30.0, entrainmentCoeffAlpha: number = 0.1): number {
    return (6.0 / 5.0) * entrainmentCoeffAlpha * heightAboveVentMeters;
  }

  /** Computes initial buoyancy flux: F0 = g' * Q0 = g * ((rho_ambient - rho_fluid) / rho_ambient) * Q0 */
  public static computeBuoyancyFluxM4s3(
    flowRateQ0M3s: number = 0.5,
    fluidDensityKgM3: number = 800.0, // Superheated water at 350 deg C
    ambientSeawaterDensityKgM3: number = 1030.0
  ): number {
    const g = 9.81;
    const reducedGravity = g * ((ambientSeawaterDensityKgM3 - fluidDensityKgM3) / ambientSeawaterDensityKgM3);
    return reducedGravity * flowRateQ0M3s;
  }
}
