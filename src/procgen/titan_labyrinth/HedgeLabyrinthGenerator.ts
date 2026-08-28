/**
 * HedgeLabyrinthGenerator.ts & LabyrinthMazePhysics.ts
 * Procedural Thorny Hedge Mazes, Shifting Wall Mechanization, and Bramble Bleed Damage Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface HedgeWallSegment {
  start: Vector2;
  end: Vector2;
  isShifting: boolean;
  hasThornTraps: boolean;
}

export class HedgeLabyrinthGenerator {
  public static generateLabyrinth(gridSize: number = 10, cellSize: number = 8.0): {
    walls: HedgeWallSegment[];
    props: RoomProp[];
  } {
    const walls: HedgeWallSegment[] = [];
    const props: RoomProp[] = [];

    // Central Minotaur Altar
    props.push({ type: 'prop_minotaur_horns_altar', position: new Vector2(0, 0), rotation: 0 });

    // Grid perimeter and interior maze walls
    for (let x = -gridSize; x <= gridSize; x += 4) {
      walls.push({
        start: new Vector2(x * cellSize, -gridSize * cellSize),
        end: new Vector2(x * cellSize, gridSize * cellSize),
        isShifting: x % 8 === 0,
        hasThornTraps: true
      });
    }

    return { walls, props };
  }
}

export class LabyrinthMazePhysics {
  /** Computes bleeding damage from brushing against thorny hedge brambles: D = baseDamage * velocityPct */
  public static computeBrambleBleedDamage(contactVelocityMps: number, armorDefense: number): number {
    const baseDamage = 25.0;
    const velocityScale = Math.min(2.0, Math.max(0.5, contactVelocityMps / 4.0));
    const damageReduction = armorDefense / (armorDefense + 100);
    return Math.round(baseDamage * velocityScale * (1.0 - damageReduction));
  }
}
