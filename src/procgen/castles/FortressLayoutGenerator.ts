/**
 * FortressLayoutGenerator.ts & CastleTowerDecorator.ts
 * Procedural Fortress Architecture, Curtain Walls, Bastion Towers, and Gatehouses.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface FortressWallSegment {
  start: Vector2;
  end: Vector2;
  hasCrenellations: boolean;
  hasArrowSlits: boolean;
}

export interface BastionTower {
  position: Vector2;
  radius: number;
  height: number;
  hasBallista: boolean;
}

export class FortressLayoutGenerator {
  public static generateFortress(center: Vector2, size: number = 80.0): {
    walls: FortressWallSegment[];
    towers: BastionTower[];
    gatehousePos: Vector2;
  } {
    const half = size * 0.5;
    const corners = [
      center.clone().add(new Vector2(-half, -half)),
      center.clone().add(new Vector2(half, -half)),
      center.clone().add(new Vector2(half, half)),
      center.clone().add(new Vector2(-half, half))
    ];

    const towers: BastionTower[] = corners.map(c => ({
      position: c.clone(),
      radius: 8.0,
      height: 25.0,
      hasBallista: true
    }));

    const walls: FortressWallSegment[] = [
      { start: corners[0], end: corners[1], hasCrenellations: true, hasArrowSlits: true },
      { start: corners[1], end: corners[2], hasCrenellations: true, hasArrowSlits: true },
      { start: corners[2], end: corners[3], hasCrenellations: true, hasArrowSlits: true },
      { start: corners[3], end: corners[0], hasCrenellations: true, hasArrowSlits: true }
    ];

    const gatehousePos = center.clone().add(new Vector2(0, half));

    return { walls, towers, gatehousePos };
  }
}

export class CastleTowerDecorator {
  public static decorateTower(towerPos: Vector2, height: number): RoomProp[] {
    const props: RoomProp[] = [];

    // Ballista on top
    props.push({ type: 'prop_siege_ballista', position: towerPos.clone(), rotation: 0 });

    // Torches around perimeter
    props.push({ type: 'prop_standing_brazier', position: towerPos.clone().add(new Vector2(4, 0)), rotation: 0 });
    props.push({ type: 'prop_standing_brazier', position: towerPos.clone().add(new Vector2(-4, 0)), rotation: 0 });

    return props;
  }
}
