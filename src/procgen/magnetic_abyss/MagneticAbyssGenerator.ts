/**
 * MagneticAbyssGenerator.ts & LorentzMagneticForceAndLevitationPhysics.ts
 * Procedural Magnetite Caverns, Lorentz Force, and Magnetic Dipole Levitation Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface FloatingMagnetiteMonolith {
  position: Vector3;
  polarity: 'NORTH_POSITIVE' | 'SOUTH_NEGATIVE';
  magneticFieldTesla: number;
  levitationHeightMeters: number;
}

export class MagneticAbyssGenerator {
  public static generateAbyss(monolithCount: number = 8): {
    monoliths: FloatingMagnetiteMonolith[];
    props: RoomProp[];
  } {
    const monoliths: FloatingMagnetiteMonolith[] = [];
    const props: RoomProp[] = [];

    // Grand Central Superconducting Lodestone Core
    props.push({ type: 'prop_superconducting_lodestone_core', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < monolithCount; i++) {
      const angle = (i / monolithCount) * Math.PI * 2;
      const r = 20.0 + (i % 3) * 12.0;
      const pos = new Vector3(Math.cos(angle) * r, 10.0 + (i % 2) * 5.0, Math.sin(angle) * r);

      monoliths.push({
        position: pos,
        polarity: i % 2 === 0 ? 'NORTH_POSITIVE' : 'SOUTH_NEGATIVE',
        magneticFieldTesla: 3.5 + (i % 3) * 1.5,
        levitationHeightMeters: pos.y
      });

      props.push({ type: 'prop_floating_magnetite_monolith', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_lightning_induction_conductor', position: { x: pos.x + 2, y: pos.z } as any, rotation: 0 });
    }

    return { monoliths, props };
  }
}

export class LorentzMagneticForceAndLevitationPhysics {
  /** Computes Lorentz force vector on charged particle: F = q * (E + (v x B)) */
  public static computeLorentzForce(
    chargeCoulombs: number,
    electricField: Vector3,
    velocity: Vector3,
    magneticFieldB: Vector3
  ): Vector3 {
    // Cross product: v x B
    const vxB = new Vector3(
      velocity.y * magneticFieldB.z - velocity.z * magneticFieldB.y,
      velocity.z * magneticFieldB.x - velocity.x * magneticFieldB.z,
      velocity.x * magneticFieldB.y - velocity.y * magneticFieldB.x
    );

    return new Vector3(
      chargeCoulombs * (electricField.x + vxB.x),
      chargeCoulombs * (electricField.y + vxB.y),
      chargeCoulombs * (electricField.z + vxB.z)
    );
  }

  /** Computes coaxial magnetic dipole-dipole repulsion force: F = (3 * mu0 * m1 * m2) / (2 * pi * r^4) */
  public static computeDipoleRepulsionNewtons(
    m1DipoleMoment: number = 500.0,
    m2DipoleMoment: number = 500.0,
    distanceMeters: number = 2.0
  ): number {
    const mu0 = 4.0 * Math.PI * 1e-7; // Permeability of free space
    return (3.0 * mu0 * m1DipoleMoment * m2DipoleMoment) / (2.0 * Math.PI * Math.pow(distanceMeters, 4));
  }
}
