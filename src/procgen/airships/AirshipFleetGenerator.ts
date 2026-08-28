/**
 * AirshipFleetGenerator.ts & SkyAtmospherePhysics.ts
 * Procedural Floating Airships, Zeppelin Hydrogen Envelopes, and High-Altitude Aerodynamic Drag.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface AirshipVessel {
  position: Vector3;
  gasEnvelopeVolumeM3: number;
  propellerThrustNewtons: number;
  currentAltitudeMeters: number;
}

export class AirshipFleetGenerator {
  public static generateAirshipFleet(count: number = 3): {
    ships: AirshipVessel[];
    props: RoomProp[];
  } {
    const ships: AirshipVessel[] = [];
    const props: RoomProp[] = [];

    for (let i = 0; i < count; i++) {
      const pos = new Vector3(i * 60.0, 150.0 + i * 20.0, 0);

      ships.push({
        position: pos,
        gasEnvelopeVolumeM3: 4500,
        propellerThrustNewtons: 12000,
        currentAltitudeMeters: pos.y
      });

      // Sky anchor and propeller props
      props.push({ type: 'prop_brass_airship_propeller', position: { x: pos.x, y: pos.z } as any, rotation: 0 });
      props.push({ type: 'prop_sky_anchor_winch', position: { x: pos.x + 5, y: pos.z } as any, rotation: 0 });
    }

    return { ships, props };
  }
}

export class SkyAtmospherePhysics {
  /** Computes air density at given altitude using barometric formula: rho = rho0 * exp(-h / scaleHeight) */
  public static computeAirDensity(altitudeMeters: number): number {
    const seaLevelDensity = 1.225; // kg/m^3
    const scaleHeight = 8500; // meters
    return seaLevelDensity * Math.exp(-altitudeMeters / scaleHeight);
  }

  /** Computes net buoyant lift force from hydrogen gas envelope: F_buoyancy = (rho_air - rho_gas) * V * g */
  public static computeBuoyancyLift(volumeM3: number, altitudeMeters: number): number {
    const airDensity = this.computeAirDensity(altitudeMeters);
    const hydrogenDensity = 0.0899; // kg/m^3
    const gravity = 9.81;

    const netDensityDiff = Math.max(0, airDensity - hydrogenDensity);
    return netDensityDiff * volumeM3 * gravity;
  }
}
