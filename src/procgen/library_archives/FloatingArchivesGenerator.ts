/**
 * FloatingArchivesGenerator.ts & ArcaneTrapMechanics.ts
 * Procedural Floating Astral Library Archives, Levitating Stone Bridges, and Telekinetic Arcane Traps.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface FloatingIsland {
  center: Vector2;
  radius: number;
  elevationZ: number;
}

export class FloatingArchivesGenerator {
  public static generateArchives(islandCount: number = 6, spreadRadius: number = 80.0): {
    islands: FloatingIsland[];
    props: RoomProp[];
  } {
    const islands: FloatingIsland[] = [];
    const props: RoomProp[] = [];

    // Center Grand Astrolabe Island
    islands.push({ center: new Vector2(0, 0), radius: 20.0, elevationZ: 10.0 });
    props.push({ type: 'prop_grand_astrolabe', position: new Vector2(0, 0), rotation: 0 });

    for (let i = 0; i < islandCount; i++) {
      const angle = (i / islandCount) * 2 * Math.PI;
      const pos = new Vector2(Math.cos(angle) * spreadRadius, Math.sin(angle) * spreadRadius);

      islands.push({
        center: pos,
        radius: 12.0,
        elevationZ: 5.0 + (i % 3) * 5.0
      });

      // Floating grimoire pedestal on each satellite island
      props.push({ type: 'prop_floating_grimoire_pedestal', position: pos.clone(), rotation: angle });
      props.push({ type: 'prop_arcane_bookshelf', position: pos.clone().add(new Vector2(3, 0)), rotation: angle });
    }

    return { islands, props };
  }
}

export class ArcaneTrapMechanics {
  public static readonly TELEKINETIC_REPULSION = {
    knockbackSpeed: 350.0,
    silenceDurationSec: 4.0,
    manaDrainPct: 0.15
  };
}
