/**
 * WorldTreeCanopyGenerator.ts & CanopySwayAndWindPhysics.ts
 * Procedural Giant World Tree Canopies, Hanging Acorn Treehouses, and Branch Harmonic Sway Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface TreeBoughPlatform {
  position: Vector3;
  widthMeters: number;
  lengthMeters: number;
  elevationMeters: number;
  swayFrequencyHz: number;
}

export class WorldTreeCanopyGenerator {
  public static generateCanopy(treeHeightMeters: number = 300.0, boughCount: number = 6): {
    boughs: TreeBoughPlatform[];
    props: RoomProp[];
  } {
    const boughs: TreeBoughPlatform[] = [];
    const props: RoomProp[] = [];

    // Grand Heartwood Altar in center trunk
    props.push({ type: 'prop_world_tree_heart_altar', position: { x: 0, y: 0 } as any, rotation: 0 });

    for (let i = 0; i < boughCount; i++) {
      const angle = (i / boughCount) * 2 * Math.PI;
      const elevation = 150.0 + (i % 3) * 40.0;
      const pos = new Vector3(Math.cos(angle) * 45.0, elevation, Math.sin(angle) * 45.0);

      boughs.push({
        position: pos,
        widthMeters: 8.0,
        lengthMeters: 30.0,
        elevationMeters: elevation,
        swayFrequencyHz: 0.2 + (i % 3) * 0.1
      });

      props.push({ type: 'prop_hollow_acorn_treehouse', position: { x: pos.x, y: pos.z } as any, rotation: angle });
      props.push({ type: 'prop_rope_suspension_bridge', position: { x: pos.x * 0.5, y: pos.z * 0.5 } as any, rotation: angle });
    }

    return { boughs, props };
  }
}

export class CanopySwayAndWindPhysics {
  /** Computes harmonic branch displacement under gusting wind: x(t) = A * exp(-gamma * t) * cos(omega * t) */
  public static computeBranchDisplacementMeters(
    windSpeedMps: number,
    timeSec: number,
    frequencyHz: number = 0.25,
    dampingCoeff: number = 0.05
  ): number {
    const amplitude = (windSpeedMps / 10.0) * 1.5;
    const omega = 2 * Math.PI * frequencyHz;
    return amplitude * Math.exp(-dampingCoeff * timeSec) * Math.cos(omega * timeSec);
  }
}
