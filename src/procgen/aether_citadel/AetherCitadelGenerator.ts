/**
 * AetherCitadelGenerator.ts & AuroralPlasmaAndDielectricBreakdownPhysics.ts
 * Procedural Floating Aether Citadels, Paschen's Law, and Cyclotron Resonance Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface CloudPlatformNode {
  position: Vector3;
  cloudRadiusMeters: number;
  aetherSpireHeightMeters: number;
  plasmaGlowHues: 'AURORA_BOREALIS_GREEN' | 'COSMIC_MAGENTA' | 'STELLAR_GOLD';
}

export class AetherCitadelGenerator {
  public static generateCitadel(platformCount: number = 7): {
    platforms: CloudPlatformNode[];
    props: RoomProp[];
  } {
    const platforms: CloudPlatformNode[] = [];
    const props: RoomProp[] = [];

    // Grand Central Aether Resonance Spire
    props.push({ type: 'prop_master_aether_resonance_spire', position: { x: 0, y: 0 } as any, rotation: 0 });

    const hues: Array<CloudPlatformNode['plasmaGlowHues']> = ['AURORA_BOREALIS_GREEN', 'COSMIC_MAGENTA', 'STELLAR_GOLD'];

    for (let i = 0; i < platformCount; i++) {
      const angle = (i / platformCount) * Math.PI * 2;
      const r = 30.0 + (i % 3) * 15.0;
      const pos = new Vector3(Math.cos(angle) * r, 120.0 + (i % 2) * 20.0, Math.sin(angle) * r);

      platforms.push({
        position: pos,
        cloudRadiusMeters: 10.0 + (i % 3) * 4.0,
        aetherSpireHeightMeters: 25.0 + (i % 2) * 10.0,
        plasmaGlowHues: hues[i % hues.length]
      });

      props.push({ type: 'prop_cumulonimbus_cloud_pedestal', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_zephyr_wind_catapult', position: { x: pos.x + 3, y: pos.z } as any, rotation: 0 });
    }

    return { platforms, props };
  }
}

export class AuroralPlasmaAndDielectricBreakdownPhysics {
  /** Computes Paschen's Law electrical breakdown voltage for aether atmospheric gas: V_B = (B * p * d) / (ln(A * p * d) - ln(ln(1 + 1/gamma))) */
  public static computeBreakdownVoltageVolts(
    pressureTorr: number = 760.0,
    gapDistanceCm: number = 0.5,
    constantA: number = 15.0,
    constantB: number = 365.0,
    secondaryEmissionCoeff: number = 0.01
  ): number {
    const pd = pressureTorr * gapDistanceCm;
    const denominator = Math.log(constantA * pd) - Math.log(Math.log(1.0 + 1.0 / secondaryEmissionCoeff));
    return (constantB * pd) / Math.max(0.1, denominator);
  }

  /** Computes electron cyclotron resonance frequency in magnetic aether plasma: omega_c = (q * B) / m */
  public static computeCyclotronFrequencyRadPerSec(magneticFieldTesla: number = 0.5): number {
    const electronCharge = 1.60217663e-19; // Coulombs
    const electronMass = 9.10938356e-31;   // kg
    return (electronCharge * magneticFieldTesla) / electronMass;
  }
}
