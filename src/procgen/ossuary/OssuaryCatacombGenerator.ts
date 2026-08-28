/**
 * OssuaryCatacombGenerator.ts & BoneFractureAcousticsPhysics.ts
 * Procedural Skull-Mosaic Ossuary Catacombs and Vault Acoustic Resonance Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface BoneNicheWall {
  position: Vector2;
  skullCount: number;
  isFragile: boolean;
}

export class OssuaryCatacombGenerator {
  public static generateOssuary(lengthMeters: number = 80.0): {
    niches: BoneNicheWall[];
    props: RoomProp[];
  } {
    const niches: BoneNicheWall[] = [];
    const props: RoomProp[] = [];

    // Grand Ossuary Central Shrine
    props.push({ type: 'prop_ossuary_bone_altar', position: new Vector2(0, 0), rotation: 0 });

    for (let x = -lengthMeters * 0.5; x <= lengthMeters * 0.5; x += 15.0) {
      niches.push({
        position: new Vector2(x, 8.0),
        skullCount: 150,
        isFragile: x % 30 === 0
      });
      props.push({ type: 'prop_skull_mosaic_pillar', position: new Vector2(x, -8.0), rotation: 0 });
    }

    return { niches, props };
  }
}

export class BoneFractureAcousticsPhysics {
  /** Computes acoustic vault reverberation resonance gain: G = 10 * log10(1 + (reverbTime / roomVolume)) */
  public static computeVaultAcousticGainDb(reverbTimeSec: number = 3.5, roomVolumeM3: number = 2500): number {
    return Math.round(10 * Math.log10(1.0 + (reverbTimeSec / roomVolumeM3) * 1000));
  }
}
