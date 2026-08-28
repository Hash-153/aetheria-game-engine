/**
 * VolcanicCalderaGenerator.ts & MagmaLavaPhysics.ts
 * Procedural Volcanic Calderas, Obsidian Lava Bridges, and Viscous Magma Thermal Radiation Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface LavaBridge {
  start: Vector2;
  end: Vector2;
  width: number;
}

export class VolcanicCalderaGenerator {
  public static generateCaldera(radius: number = 60.0): {
    bridges: LavaBridge[];
    props: RoomProp[];
  } {
    const bridges: LavaBridge[] = [];
    const props: RoomProp[] = [];

    // Central Obsidian Boss Island
    props.push({ type: 'prop_molten_altar', position: new Vector2(0, 0), rotation: 0 });

    // 4 Cardinal Obsidian Bridges connecting outer rim to central island
    bridges.push({ start: new Vector2(-radius, 0), end: new Vector2(-15, 0), width: 6.0 });
    bridges.push({ start: new Vector2(radius, 0), end: new Vector2(15, 0), width: 6.0 });
    bridges.push({ start: new Vector2(0, -radius), end: new Vector2(0, -15), width: 6.0 });
    bridges.push({ start: new Vector2(0, radius), end: new Vector2(0, 15), width: 6.0 });

    // Basalt Pillars in Magma Sea
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
      props.push({
        type: 'prop_basalt_pillar',
        position: new Vector2(Math.cos(angle) * (radius * 0.5), Math.sin(angle) * (radius * 0.5)),
        rotation: 0
      });
    }

    return { bridges, props };
  }
}

export class MagmaLavaPhysics {
  /** Calculates thermal radiant heat damage based on distance to nearest magma pool */
  public static computeThermalHeatDamage(playerPos: Vector2, lavaCenter: Vector2, maxRadius: number = 25.0): number {
    const dist = playerPos.distanceTo(lavaCenter);
    if (dist >= maxRadius) return 0;

    const falloff = 1.0 - dist / maxRadius;
    return Math.round(50.0 * falloff); // Up to 50 DPS right at the edge
  }
}
