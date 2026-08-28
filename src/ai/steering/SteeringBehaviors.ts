/**
 * SteeringBehaviors.ts
 * Autonomous Agent Steering Behaviors (Seek, Flee, Arrive, Wander, Pursuit, Evade).
 */

import { Vector2 } from '../../core/math/Vector2';

export class SteeringBehaviors {
  /** Seek: steers towards target at max speed */
  public static seek(position: Vector2, velocity: Vector2, target: Vector2, maxSpeed: number, maxForce: number): Vector2 {
    const desired = Vector2.subtract(target, position).normalize().scale(maxSpeed);
    const steer = Vector2.subtract(desired, velocity);
    return steer.clampLength(0, maxForce);
  }

  /** Flee: steers away from target */
  public static flee(position: Vector2, velocity: Vector2, threat: Vector2, maxSpeed: number, maxForce: number): Vector2 {
    const desired = Vector2.subtract(position, threat).normalize().scale(maxSpeed);
    const steer = Vector2.subtract(desired, velocity);
    return steer.clampLength(0, maxForce);
  }

  /** Arrive: smoothly decelerates as agent enters slowing radius */
  public static arrive(
    position: Vector2,
    velocity: Vector2,
    target: Vector2,
    maxSpeed: number,
    maxForce: number,
    slowingRadius: number = 100
  ): Vector2 {
    const toTarget = Vector2.subtract(target, position);
    const distance = toTarget.length();
    if (distance === 0) return new Vector2();

    let targetSpeed = maxSpeed;
    if (distance < slowingRadius) {
      targetSpeed = maxSpeed * (distance / slowingRadius);
    }

    const desired = toTarget.divideScalar(distance).scale(targetSpeed);
    const steer = Vector2.subtract(desired, velocity);
    return steer.clampLength(0, maxForce);
  }

  /** Wander: smoothly varying random steering */
  public static wander(
    velocity: Vector2,
    wanderAngle: number,
    circleDistance: number = 80,
    circleRadius: number = 40,
    angleChange: number = 0.5,
    maxForce: number = 5
  ): { force: Vector2; newAngle: number } {
    const circleCenter = velocity.clone().normalize().scale(circleDistance);
    const displacement = new Vector2(Math.cos(wanderAngle), Math.sin(wanderAngle)).scale(circleRadius);

    const force = circleCenter.add(displacement).clampLength(0, maxForce);
    const newAngle = wanderAngle + (Math.random() * 2 - 1) * angleChange;

    return { force, newAngle };
  }
}
