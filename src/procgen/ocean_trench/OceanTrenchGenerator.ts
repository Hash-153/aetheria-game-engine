/**
 * OceanTrenchGenerator.ts & HydrothermalFluidPhysics.ts
 * Procedural Abyssal Ocean Trenches, Bioluminescent Coral Reefs, and Hydrothermal Fluid Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface HydrothermalVent {
  position: Vector3;
  plumeTemperatureCelsius: number;
  mineralDischargeRateKgPerSec: number;
  plumeHeightMeters: number;
}

export class OceanTrenchGenerator {
  public static generateTrench(lengthMeters: number = 200.0, depthMeters: number = 1000.0): {
    vents: HydrothermalVent[];
    props: RoomProp[];
  } {
    const vents: HydrothermalVent[] = [];
    const props: RoomProp[] = [];

    // Hydrothermal Vents along the trench fault line
    for (let x = -lengthMeters * 0.5; x <= lengthMeters * 0.5; x += 40.0) {
      const pos = new Vector3(x, -depthMeters, 0);

      vents.push({
        position: pos,
        plumeTemperatureCelsius: 380,
        mineralDischargeRateKgPerSec: 15.0,
        plumeHeightMeters: 45.0
      });

      // Coral and vent props
      props.push({ type: 'prop_black_smoker_chimney', position: { x: pos.x, y: pos.z } as any, rotation: 0 });
      props.push({ type: 'prop_bioluminescent_coral', position: { x: pos.x + 8, y: pos.z + 4 } as any, rotation: 0 });
    }

    return { vents, props };
  }
}

export class HydrothermalFluidPhysics {
  /** Computes hydrostatic pressure at depth: P = P0 + rho * g * h (in Atmospheres / Pascals) */
  public static computeHydrostaticPressure(depthMeters: number): number {
    const atmosphericPressure = 101325; // Pa
    const waterDensity = 1025; // kg/m^3
    const gravity = 9.81;
    return atmosphericPressure + waterDensity * gravity * depthMeters;
  }

  /** Computes upward plume convection velocity: v = sqrt(2 * g * h * (T_vent - T_ambient) / T_ambient) */
  public static computePlumeConvectionSpeed(ventTempC: number, ambientTempC: number = 4.0): number {
    const tVentK = ventTempC + 273.15;
    const tAmbK = ambientTempC + 273.15;
    const buoyancyFactor = Math.max(0, (tVentK - tAmbK) / tAmbK);
    return Math.sqrt(2 * 9.81 * 20.0 * buoyancyFactor);
  }
}
