/**
 * TitanGlacierGenerator.ts & IceFrictionAndAvalanchePhysics.ts
 * Procedural Ancient Glaciers, Slippery Ice Patches, and Avalanche Snow Mass Flow Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface GlacialCrevasse {
  start: Vector2;
  end: Vector2;
  depthMeters: number;
  isCoveredBySnowBridge: boolean;
}

export class TitanGlacierGenerator {
  public static generateGlacier(size: number = 60.0): {
    crevasses: GlacialCrevasse[];
    props: RoomProp[];
  } {
    const crevasses: GlacialCrevasse[] = [];
    const props: RoomProp[] = [];

    // Grand Frost Giant Sarcophagus
    props.push({ type: 'prop_frost_giant_throne', position: new Vector2(0, 0), rotation: 0 });
    props.push({ type: 'prop_frozen_mammoth_fossil', position: new Vector2(15, 10), rotation: 0 });

    for (let x = -size * 0.5; x <= size * 0.5; x += 20.0) {
      crevasses.push({
        start: new Vector2(x, -size * 0.5),
        end: new Vector2(x, size * 0.5),
        depthMeters: 40.0,
        isCoveredBySnowBridge: x % 40 === 0
      });
      props.push({ type: 'prop_hanging_blue_icicle_cluster', position: new Vector2(x, 0), rotation: 0 });
    }

    return { crevasses, props };
  }
}

export class IceFrictionAndAvalanchePhysics {
  /** Computes sliding velocity deceleration on frictionless ice: v(t) = v0 - mu_k * g * t */
  public static computeIceSlidingVelocity(v0Mps: number, timeSec: number): number {
    const muK = 0.03; // Kinetic friction coefficient for smooth ice
    const gravity = 9.81;
    return Math.max(0, v0Mps - muK * gravity * timeSec);
  }

  /** Computes avalanche impact pressure: P = 0.5 * rho_snow * v_flow^2 */
  public static computeAvalanchePressureKPa(snowDensityKgM3: number = 350, flowSpeedMps: number = 25.0): number {
    const pressurePa = 0.5 * snowDensityKgM3 * Math.pow(flowSpeedMps, 2);
    return pressurePa / 1000.0; // in kPa
  }
}
