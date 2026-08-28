/**
 * CoralLabyrinthGenerator.ts & SirenAcousticHydrophonePhysics.ts
 * Procedural Bioluminescent Coral Reef Mazes and Saltwater Underwater Acoustic Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface CoralWallSegment {
  start: Vector3;
  end: Vector3;
  coralColor: 'FIRE_CORAL_ORANGE' | 'BRAIN_CORAL_PINK' | 'LUMINESCENT_VIOLET';
  hasStingingPolyps: boolean;
}

export class CoralLabyrinthGenerator {
  public static generateCoralMaze(gridSize: number = 8, scaleMeters: number = 10.0): {
    walls: CoralWallSegment[];
    props: RoomProp[];
  } {
    const walls: CoralWallSegment[] = [];
    const props: RoomProp[] = [];

    // Grand Siren Singing Stone in center
    props.push({ type: 'prop_siren_singing_stone', position: { x: 0, y: 0 } as any, rotation: 0 });

    const colors: Array<CoralWallSegment['coralColor']> = ['FIRE_CORAL_ORANGE', 'BRAIN_CORAL_PINK', 'LUMINESCENT_VIOLET'];

    for (let x = -gridSize; x <= gridSize; x += 4) {
      walls.push({
        start: new Vector3(x * scaleMeters, -300, -gridSize * scaleMeters),
        end: new Vector3(x * scaleMeters, -300, gridSize * scaleMeters),
        coralColor: colors[Math.abs(x) % colors.length],
        hasStingingPolyps: x % 8 === 0
      });

      props.push({ type: 'prop_glowing_anemone_cluster', position: { x: x * scaleMeters, y: 0 } as any, rotation: 0 });
    }

    return { walls, props };
  }
}

export class SirenAcousticHydrophonePhysics {
  /** Computes underwater sound wave propagation speed in saltwater: v = 1449.2 + 4.6*T - 0.055*T^2 + 1.34*(S - 35) + 0.016*D */
  public static computeSaltwaterSoundSpeedMps(tempCelsius: number = 15.0, salinityPpt: number = 35.0, depthMeters: number = 300.0): number {
    return 1449.2 + 4.6 * tempCelsius - 0.055 * Math.pow(tempCelsius, 2) + 1.34 * (salinityPpt - 35.0) + 0.016 * depthMeters;
  }
}
