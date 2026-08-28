/**
 * MirrorMazeGenerator.ts & LaserRayRefractionAndFresnelPhysics.ts
 * Procedural Optical Mirror Mazes, Snell's Law Refraction, and Fresnel Reflection Physics.
 */

import { Vector2 } from '../../core/math/Vector2';
import { RoomProp } from '../grammar/RoomDecorator';

export interface MirrorWallSegment {
  start: Vector2;
  end: Vector2;
  reflectanceFactor: number;
  isPrismaticSplitter: boolean;
}

export class MirrorMazeGenerator {
  public static generateMaze(wallCount: number = 8, mazeSpanMeters: number = 40.0): {
    mirrors: MirrorWallSegment[];
    props: RoomProp[];
  } {
    const mirrors: MirrorWallSegment[] = [];
    const props: RoomProp[] = [];

    // Grand Central Solar Prism Emitter
    props.push({ type: 'prop_central_solar_laser_emitter', position: new Vector2(0, 0), rotation: 0 });

    for (let i = 0; i < wallCount; i++) {
      const angle = (i / wallCount) * Math.PI * 2;
      const r = 10.0 + (i % 3) * 8.0;
      const center = new Vector2(Math.cos(angle) * r, Math.sin(angle) * r);

      mirrors.push({
        start: center.clone().add(new Vector2(-4, -4)),
        end: center.clone().add(new Vector2(4, 4)),
        reflectanceFactor: 0.98,
        isPrismaticSplitter: i % 2 === 0
      });

      props.push({ type: 'prop_silvered_obsidian_mirror', position: center.clone(), rotation: angle });
    }

    return { mirrors, props };
  }
}

export class LaserRayRefractionAndFresnelPhysics {
  /** Computes refraction angle via Snell's Law: sin(theta2) = (n1 / n2) * sin(theta1) */
  public static computeRefractionAngleRad(n1: number = 1.0, n2: number = 1.52, theta1Rad: number = 0.5): number {
    const sinTheta2 = (n1 / n2) * Math.sin(theta1Rad);
    if (Math.abs(sinTheta2) > 1.0) {
      return -1; // Total Internal Reflection occurs
    }
    return Math.asin(sinTheta2);
  }

  /** Computes normal-incidence Fresnel reflectance: R = ((n1 - n2) / (n1 + n2))^2 */
  public static computeFresnelReflectance(n1: number = 1.0, n2: number = 1.52): number {
    return Math.pow((n1 - n2) / (n1 + n2), 2);
  }
}
