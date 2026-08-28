/**
 * SunkenAtlantisGenerator.ts & UnderwaterCurrentPhysics.ts
 * Procedural Sunken Atlantean Cities, Air Pocket Domes, and Ocean Vortex Vector Velocity Fields.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface AirPocketDome {
  center: Vector3;
  radiusMeters: number;
  oxygenReserveSeconds: number;
}

export class SunkenAtlantisGenerator {
  public static generateAtlantis(cityRadiusMeters: number = 80.0): {
    airDomes: AirPocketDome[];
    props: RoomProp[];
  } {
    const airDomes: AirPocketDome[] = [];
    const props: RoomProp[] = [];

    // Central Palace Air Sanctuary Dome
    airDomes.push({
      center: new Vector3(0, -500.0, 0),
      radiusMeters: 25.0,
      oxygenReserveSeconds: 3600
    });

    props.push({ type: 'prop_triton_emperor_throne', position: { x: 0, y: 0 } as any, rotation: 0 });
    props.push({ type: 'prop_sunken_marble_colonnade', position: { x: 20, y: 0 } as any, rotation: 0 });
    props.push({ type: 'prop_sunken_marble_colonnade', position: { x: -20, y: 0 } as any, rotation: 0 });

    return { airDomes, props };
  }
}

export class UnderwaterCurrentPhysics {
  /** Computes vortex drag force on a swimmer: F_vortex = -0.5 * rho * C_d * A * (v_rel)^2 */
  public static computeVortexFlowVelocity(pos: Vector3, vortexCenter: Vector3, vortexStrength: number = 100.0): Vector3 {
    const rVec = Vector3.subtract(pos, vortexCenter);
    const dist = Math.max(1.0, rVec.length());

    // Tangential angular flow velocity (swirl) + inward radial suction
    const tangent = new Vector3(-rVec.z, 0, rVec.x).normalize();
    const inward = rVec.clone().normalize().scale(-1.0);

    const speed = vortexStrength / dist;
    return tangent.scale(speed * 0.8).add(inward.scale(speed * 0.4));
  }
}
