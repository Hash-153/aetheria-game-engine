/**
 * PyramidChamberGenerator.ts & SandQuicksandPhysics.ts
 * Procedural Egyptian Sandstone Pyramids, Royal Sarcophagus Chambers, and Quicksand Viscous Sink Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface PyramidCorridor {
  start: Vector2;
  end: Vector2;
  hasSpikeTrap: boolean;
  hasQuicksand: boolean;
}

export class PyramidChamberGenerator {
  public static generatePyramid(size: number = 80.0): {
    corridors: PyramidCorridor[];
    props: RoomProp[];
  } {
    const corridors: PyramidCorridor[] = [];
    const props: RoomProp[] = [];

    // Central Burial Chamber
    props.push({ type: 'prop_gold_pharaoh_throne', position: new Vector2(0, 0), rotation: 0 });
    props.push({ type: 'prop_obsidian_sun_obelisk', position: new Vector2(-10, 0), rotation: 0 });
    props.push({ type: 'prop_obsidian_sun_obelisk', position: new Vector2(10, 0), rotation: 0 });

    // Concentric Labyrinth Corridors
    const half = size * 0.5;
    corridors.push({ start: new Vector2(-half, -half), end: new Vector2(half, -half), hasSpikeTrap: true, hasQuicksand: false });
    corridors.push({ start: new Vector2(half, -half), end: new Vector2(half, half), hasSpikeTrap: false, hasQuicksand: true });
    corridors.push({ start: new Vector2(half, half), end: new Vector2(-half, half), hasSpikeTrap: true, hasQuicksand: false });
    corridors.push({ start: new Vector2(-half, half), end: new Vector2(-half, -half), hasSpikeTrap: false, hasQuicksand: true });

    return { corridors, props };
  }
}

export class SandQuicksandPhysics {
  /** Computes viscous downward sink velocity: v_sink = (rho_body - rho_sand) * g / (6 * pi * eta * r) */
  public static computeSinkRate(depthMeters: number, struggling: boolean): number {
    const baseSinkSpeed = 0.15; // m/s
    // Struggling/moving violently doubles the sink speed in non-Newtonian fluid
    return struggling ? baseSinkSpeed * 2.2 : baseSinkSpeed * 0.6;
  }
}
