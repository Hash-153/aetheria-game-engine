/**
 * FlockingBoids.ts
 * Craig Reynolds Boids Flocking Simulation (Separation, Alignment, Cohesion).
 */

import { Vector2 } from '../../core/math/Vector2';

export interface BoidAgent {
  position: Vector2;
  velocity: Vector2;
}

export class FlockingBoids {
  public static separation(
    agent: BoidAgent,
    neighbors: BoidAgent[],
    desiredDistance: number = 30,
    maxForce: number = 10
  ): Vector2 {
    const steer = new Vector2();
    let count = 0;

    for (let i = 0; i < neighbors.length; i++) {
      const other = neighbors[i];
      if (other === agent) continue;

      const d = agent.position.distanceTo(other.position);
      if (d > 0 && d < desiredDistance) {
        const diff = Vector2.subtract(agent.position, other.position).normalize().divideScalar(d);
        steer.add(diff);
        count++;
      }
    }

    if (count > 0) {
      steer.divideScalar(count);
    }
    return steer.clampLength(0, maxForce);
  }

  public static alignment(
    agent: BoidAgent,
    neighbors: BoidAgent[],
    neighborDist: number = 60,
    maxSpeed: number = 150,
    maxForce: number = 5
  ): Vector2 {
    const sum = new Vector2();
    let count = 0;

    for (let i = 0; i < neighbors.length; i++) {
      const other = neighbors[i];
      if (other === agent) continue;

      const d = agent.position.distanceTo(other.position);
      if (d > 0 && d < neighborDist) {
        sum.add(other.velocity);
        count++;
      }
    }

    if (count > 0) {
      sum.divideScalar(count).normalize().scale(maxSpeed);
      const steer = Vector2.subtract(sum, agent.velocity);
      return steer.clampLength(0, maxForce);
    }

    return new Vector2();
  }

  public static cohesion(
    agent: BoidAgent,
    neighbors: BoidAgent[],
    neighborDist: number = 60,
    maxSpeed: number = 150,
    maxForce: number = 5
  ): Vector2 {
    const sum = new Vector2();
    let count = 0;

    for (let i = 0; i < neighbors.length; i++) {
      const other = neighbors[i];
      if (other === agent) continue;

      const d = agent.position.distanceTo(other.position);
      if (d > 0 && d < neighborDist) {
        sum.add(other.position);
        count++;
      }
    }

    if (count > 0) {
      sum.divideScalar(count);
      const desired = Vector2.subtract(sum, agent.position).normalize().scale(maxSpeed);
      const steer = Vector2.subtract(desired, agent.velocity);
      return steer.clampLength(0, maxForce);
    }

    return new Vector2();
  }
}
