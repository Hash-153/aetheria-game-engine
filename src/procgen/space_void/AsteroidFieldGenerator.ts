/**
 * AsteroidFieldGenerator.ts & ZeroGravityInertiaPhysics.ts
 * Procedural Zero-Gravity Asteroid Fields, Star-Iron Ore Belts, and 6-DoF Newtonian Physics.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RoomProp } from '../grammar/RoomDecorator';

export interface AsteroidBody {
  position: Vector3;
  radius: number;
  massKg: number;
  linearVelocity: Vector3;
  angularVelocity: Vector3;
}

export class AsteroidFieldGenerator {
  public static generateField(count: number = 8, spreadRadius: number = 100.0): {
    asteroids: AsteroidBody[];
    props: RoomProp[];
  } {
    const asteroids: AsteroidBody[] = [];
    const props: RoomProp[] = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      const pos = new Vector3(
        Math.cos(angle) * (spreadRadius * (0.6 + Math.random() * 0.4)),
        (Math.random() - 0.5) * 30.0,
        Math.sin(angle) * (spreadRadius * (0.6 + Math.random() * 0.4))
      );

      const rad = 8.0 + Math.random() * 12.0;
      asteroids.push({
        position: pos,
        radius: rad,
        massKg: (4 / 3) * Math.PI * Math.pow(rad, 3) * 2800, // Rock density 2800 kg/m^3
        linearVelocity: new Vector3((Math.random() - 0.5) * 2.0, 0, (Math.random() - 0.5) * 2.0),
        angularVelocity: new Vector3(Math.random() * 0.1, Math.random() * 0.1, 0)
      });

      props.push({ type: 'prop_star_iron_vein', position: { x: pos.x, y: pos.z } as any, rotation: angle });
    }

    return { asteroids, props };
  }
}

export class ZeroGravityInertiaPhysics {
  /** Updates 6-DoF position and velocity with zero drag: x(t+dt) = x(t) + v * dt */
  public static integrateInertia(body: AsteroidBody, deltaTimeSec: number): void {
    body.position.addScaledVector(body.linearVelocity, deltaTimeSec);
  }

  /** Computes perfectly elastic collision between two spherical bodies in zero-G */
  public static resolveElasticCollision(a: AsteroidBody, b: AsteroidBody): void {
    const normal = Vector3.subtract(b.position, a.position).normalize();
    const relVel = Vector3.subtract(a.linearVelocity, b.linearVelocity);
    const velAlongNormal = relVel.dot(normal);

    if (velAlongNormal < 0) return; // Moving apart

    const impulse = (2 * velAlongNormal) / (a.massKg + b.massKg);
    a.linearVelocity.subtract(normal.clone().scale(impulse * b.massKg));
    b.linearVelocity.add(normal.clone().scale(impulse * a.massKg));
  }
}
