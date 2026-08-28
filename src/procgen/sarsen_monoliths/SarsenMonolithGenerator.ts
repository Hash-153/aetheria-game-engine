/**
 * SarsenMonolithGenerator.ts & MegalithicAcousticResonancePhysics.ts
 * Procedural Megalithic Standing Stone Circles, Solstice Trilithons, and Acoustic Helmholtz Resonance.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface StandingStoneTrilithon {
  position: Vector2;
  heightMeters: number;
  weightTons: number;
  solsticeSightlineAngleRad: number;
}

export class SarsenMonolithGenerator {
  public static generateStoneCircle(radiusMeters: number = 30.0, stoneCount: number = 12): {
    monoliths: StandingStoneTrilithon[];
    props: RoomProp[];
  } {
    const monoliths: StandingStoneTrilithon[] = [];
    const props: RoomProp[] = [];

    // Grand Central Dolmen Altar
    props.push({ type: 'prop_central_dolmen_altar', position: new Vector2(0, 0), rotation: 0 });

    for (let i = 0; i < stoneCount; i++) {
      const angle = (i / stoneCount) * Math.PI * 2;
      const pos = new Vector2(Math.cos(angle) * radiusMeters, Math.sin(angle) * radiusMeters);

      monoliths.push({
        position: pos,
        heightMeters: 6.5,
        weightTons: 25.0,
        solsticeSightlineAngleRad: angle
      });

      props.push({ type: 'prop_sarsen_standing_stone', position: pos.clone(), rotation: angle });
    }

    return { monoliths, props };
  }
}

export class MegalithicAcousticResonancePhysics {
  /** Computes acoustic Helmholtz resonance frequency of megalithic stone enclosure: f0 = (v / 2pi) * sqrt(A / (V * L)) */
  public static computeEnclosureResonanceHz(
    openingAreaM2: number = 4.0,
    chamberVolumeM3: number = 500.0,
    neckLengthMeters: number = 3.0,
    soundSpeedMps: number = 343.0
  ): number {
    const term = Math.sqrt(openingAreaM2 / (chamberVolumeM3 * neckLengthMeters));
    return (soundSpeedMps / (2 * Math.PI)) * term;
  }
}
