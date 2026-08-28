/**
 * SkyCloudsGenerator.ts & BarometricAltitudeAndBernoulliLiftPhysics.ts
 * Procedural Sky Cloudscapes, Barometric Altitude Formula, and Bernoulli Aerodynamic Lift.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface UpdraftCloudNode {
  position: Vector3;
  cloudDiameterMeters: number;
  updraftVelocityMps: number;
  isLightningCharged: boolean;
}

export class SkyCloudsGenerator {
  public static generateCloudscape(cloudCount: number = 8): {
    clouds: UpdraftCloudNode[];
    props: RoomProp[];
  } {
    const clouds: UpdraftCloudNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Skyship Docking Ring
    props.push({ type: 'prop_stratospheric_docking_ring', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < cloudCount; i++) {
      const angle = (i / cloudCount) * Math.PI * 2;
      const r = 28.0 + (i % 3) * 12.0;
      const pos = new Vector3(Math.cos(angle) * r, 200.0 + (i % 2) * 40.0, Math.sin(angle) * r);

      clouds.push({
        position: pos,
        cloudDiameterMeters: 14.0 + (i % 3) * 6.0,
        updraftVelocityMps: 8.0 + (i % 2) * 6.0,
        isLightningCharged: i % 2 === 0
      });

      props.push({ type: 'prop_cumulus_updraft_vortex', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_skyship_mooring_mast', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { clouds, props };
  }
}

export class BarometricAltitudeAndBernoulliLiftPhysics {
  /** Computes atmospheric pressure at altitude: P = P0 * exp(-M * g * h / (R * T)) */
  public static computeBarometricPressurePa(
    altitudeMeters: number = 2000.0,
    seaLevelPressurePa: number = 101325.0,
    molarMassAir: number = 0.0289644,
    tempKelvin: number = 288.15
  ): number {
    const g = 9.80665;
    const R = 8.314462618;
    return seaLevelPressurePa * Math.exp(-(molarMassAir * g * altitudeMeters) / (R * tempKelvin));
  }

  /** Computes aerodynamic lift force: L = 0.5 * C_L * rho * v^2 * A */
  public static computeAerodynamicLiftNewtons(
    liftCoefficientCL: number = 1.2,
    airDensityKgM3: number = 1.225,
    airspeedMps: number = 25.0,
    wingAreaM2: number = 8.5
  ): number {
    return 0.5 * liftCoefficientCL * airDensityKgM3 * Math.pow(airspeedMps, 2) * wingAreaM2;
  }
}
