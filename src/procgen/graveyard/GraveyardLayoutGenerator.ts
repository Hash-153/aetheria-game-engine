/**
 * GraveyardLayoutGenerator.ts & HauntingFogMechanics.ts
 * Procedural Gothic Graveyards, Headstone Rows, Mausoleums, and Spectral Haunting Fog.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface Headstone {
  position: Vector2;
  epitaph: string;
  isDesecrated: boolean;
}

export class GraveyardLayoutGenerator {
  public static generateGraveyard(rows: number = 4, cols: number = 6, spacing: number = 8.0): {
    headstones: Headstone[];
    props: RoomProp[];
  } {
    const headstones: Headstone[] = [];
    const props: RoomProp[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pos = new Vector2(c * spacing, r * spacing);
        headstones.push({
          position: pos.clone(),
          epitaph: 'Here lies a fallen hero of the Old Kingdom.',
          isDesecrated: Math.random() < 0.2
        });

        props.push({ type: 'prop_mossy_headstone', position: pos.clone(), rotation: 0 });
      }
    }

    // Mausoleum Crypt in North Center
    props.push({ type: 'prop_stone_mausoleum', position: new Vector2((cols * spacing) * 0.5, -15), rotation: 0 });

    // Weeping Angel Statue
    props.push({ type: 'prop_weeping_angel_statue', position: new Vector2((cols * spacing) * 0.5, (rows * spacing) * 0.5), rotation: 0 });

    return { headstones, props };
  }
}

export class HauntingFogMechanics {
  public static readonly SPECTRAL_FOG = {
    sanityDrainPerSec: 2.5,
    phantomApparitionChancePerMin: 0.4,
    coldDamagePerSec: 5,
    sightRangeMeters: 15.0
  };
}
