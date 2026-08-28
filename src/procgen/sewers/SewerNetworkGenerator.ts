/**
 * SewerNetworkGenerator.ts & SlimeHazardMechanics.ts
 * Procedural Brick Sewer Conduits, Sluice Gate Water Flow, and Caustic Slime Acid Pools.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface SewerConduit {
  start: Vector2;
  end: Vector2;
  waterDepthMeters: number;
  hasCatwalk: boolean;
}

export class SewerNetworkGenerator {
  public static generateSewers(gridSize: number = 5, spacing: number = 20): {
    conduits: SewerConduit[];
    props: RoomProp[];
  } {
    const conduits: SewerConduit[] = [];
    const props: RoomProp[] = [];

    // Grid of intersecting sewer tunnels
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const cur = new Vector2(x * spacing, y * spacing);

        if (x < gridSize - 1) {
          conduits.push({
            start: cur.clone(),
            end: new Vector2((x + 1) * spacing, y * spacing),
            waterDepthMeters: 0.8,
            hasCatwalk: true
          });
        }

        if (y < gridSize - 1) {
          conduits.push({
            start: cur.clone(),
            end: new Vector2(x * spacing, (y + 1) * spacing),
            waterDepthMeters: 0.8,
            hasCatwalk: true
          });
        }

        // Iron grate drain prop at every junction
        props.push({ type: 'prop_iron_drain_grate', position: cur.clone(), rotation: 0 });
      }
    }

    return { conduits, props };
  }
}

export class SlimeHazardMechanics {
  public static readonly CAUSTIC_SLIME = {
    damagePerSec: 25,
    armorCorrosionPctPerSec: 0.05,
    slowdownMultiplier: 0.5,
    ignitableGasExplosionDamage: 200
  };
}
