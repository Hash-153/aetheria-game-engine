/**
 * CelestialAstrolabeGenerator.ts & KeplerianOrbitPhysics.ts
 * Procedural Planetary Orreries, Concentric Astrolabe Rings, and Keplerian Orbital Mechanics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface PlanetaryOrreryBody {
  name: string;
  semiMajorAxisAU: number;
  orbitalPeriodDays: number;
  eccentricity: number;
  currentTrueAnomalyRad: number;
}

export class CelestialAstrolabeGenerator {
  public static generateOrrery(planetCount: number = 6): {
    planets: PlanetaryOrreryBody[];
    props: RoomProp[];
  } {
    const planets: PlanetaryOrreryBody[] = [];
    const props: RoomProp[] = [];

    // Grand Sunfire Sphere in Center
    props.push({ type: 'prop_central_sunfire_sphere', position: new Vector3(0, 0, 0) as any, rotation: 0 });

    const planetNames = ['Hermes', 'Aphrodite', 'Aetheria', 'Ares', 'Zeus', 'Kronos'];

    for (let i = 0; i < Math.min(planetCount, planetNames.length); i++) {
      const a = (i + 1) * 1.2;
      planets.push({
        name: planetNames[i],
        semiMajorAxisAU: a,
        orbitalPeriodDays: Math.round(365 * Math.pow(a, 1.5)), // Kepler's 3rd Law: T ~ a^(3/2)
        eccentricity: 0.02 + i * 0.015,
        currentTrueAnomalyRad: Math.random() * Math.PI * 2
      });

      props.push({ type: 'prop_brass_orbit_gear_ring', position: new Vector3(0, 0, 0) as any, rotation: i });
    }

    return { planets, props };
  }
}

export class KeplerianOrbitPhysics {
  /** Computes orbital velocity via Vis-Viva equation: v = sqrt(GM * (2/r - 1/a)) */
  public static computeOrbitalSpeedKmPerSec(radiusAU: number, semiMajorAxisAU: number, standardGravParamGM: number = 132712440018): number {
    const rKm = radiusAU * 149597870.7;
    const aKm = semiMajorAxisAU * 149597870.7;
    const vSq = standardGravParamGM * (2.0 / rKm - 1.0 / aKm);
    return Math.sqrt(Math.max(0, vSq));
  }
}
