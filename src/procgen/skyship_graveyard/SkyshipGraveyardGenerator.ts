/**
 * SkyshipGraveyardGenerator.ts & AerostatLiftAndRupturePhysics.ts
 * Procedural Floating Airship Wreckages, Ruptured Gas Envelopes, and Aerostat Buoyancy Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface AirshipWreckageHulk {
  position: Vector3;
  hulkName: string;
  gasEnvelopeIntegrityPct: number;
  hasSalvageableBoiler: boolean;
}

export class SkyshipGraveyardGenerator {
  public static generateGraveyard(hulkCount: number = 5): {
    hulks: AirshipWreckageHulk[];
    props: RoomProp[];
  } {
    const hulks: AirshipWreckageHulk[] = [];
    const props: RoomProp[] = [];

    // Grand Flagship Dreadnought Wreck in center
    props.push({ type: 'prop_sunken_dreadnought_bridge', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < hulkCount; i++) {
      const pos = new Vector3((i - 2) * 50.0, 1800.0 + (i % 3) * 30.0, (i % 2) * 40.0);

      hulks.push({
        position: pos,
        hulkName: `Zeppelin Wreckage Alpha-${i + 1}`,
        gasEnvelopeIntegrityPct: Math.round(15.0 + Math.random() * 40.0),
        hasSalvageableBoiler: i % 2 === 0
      });

      props.push({ type: 'prop_ruptured_gas_envelope', position: { x: pos.x, y: pos.z } as any, rotation: i });
      props.push({ type: 'prop_dangling_anchor_chain', position: { x: pos.x, y: pos.z } as any, rotation: 0 });
    }

    return { hulks, props };
  }
}

export class AerostatLiftAndRupturePhysics {
  /** Computes net buoyant lift force: F_net = (rho_air - rho_gas) * Volume * g - TotalMass * g */
  public static computeNetBuoyantLiftNewtons(
    envelopeVolumeM3: number,
    totalStructuralMassKg: number,
    airDensityKgM3: number = 1.225,
    liftingGasDensityKgM3: number = 0.1786 // Helium
  ): number {
    const gravity = 9.81;
    const grossLiftNewtons = (airDensityKgM3 - liftingGasDensityKgM3) * envelopeVolumeM3 * gravity;
    const weightNewtons = totalStructuralMassKg * gravity;
    return grossLiftNewtons - weightNewtons;
  }
}
