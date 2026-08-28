/**
 * ObservatoryDomeGenerator.ts & StellarRefractionPhysics.ts
 * Procedural Titan Astrolabe Observatories, Rotating Domes, and Snell's Law Optical Refraction.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface OpticalLens {
  position: Vector3;
  refractiveIndex: number;
  focalLengthMeters: number;
  apertureRadiusMeters: number;
}

export class ObservatoryDomeGenerator {
  public static generateObservatory(domeRadiusMeters: number = 25.0): {
    lenses: OpticalLens[];
    props: RoomProp[];
  } {
    const lenses: OpticalLens[] = [];
    const props: RoomProp[] = [];

    // Grand Telescope Lens System
    lenses.push({
      position: new Vector3(0, 15.0, 0),
      refractiveIndex: 2.42, // Pure Diamond Lens
      focalLengthMeters: 12.0,
      apertureRadiusMeters: 3.5
    });

    props.push({ type: 'prop_grand_brass_telescope', position: new Vector3(0, 0, 0) as any, rotation: 0 });
    props.push({ type: 'prop_zodiac_dial_ring', position: new Vector3(0, 0, 0) as any, rotation: 0 });

    return { lenses, props };
  }
}

export class StellarRefractionPhysics {
  /** Computes refracted ray direction using Snell's Law: n1 * sin(theta1) = n2 * sin(theta2) */
  public static computeRefractedAngleRad(theta1Rad: number, n1: number = 1.0, n2: number = 2.42): number | null {
    const sinTheta2 = (n1 / n2) * Math.sin(theta1Rad);
    if (Math.abs(sinTheta2) > 1.0) {
      return null; // Total internal reflection!
    }
    return Math.asin(sinTheta2);
  }
}
