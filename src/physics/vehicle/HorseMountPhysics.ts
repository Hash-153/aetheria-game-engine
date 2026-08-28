/**
 * HorseMountPhysics.ts & SailingShipPhysics.ts
 * Realistic Equine Gallop Mechanics and Sailing Ship Buoyancy Aerodynamics.
 */

import { Vector3 } from '../../core/math/Vector3';

export class HorseMountPhysics {
  public maxSpeed: number = 14.0; // m/s (approx 50 km/h gallop)
  public acceleration: number = 8.0;
  public stamina: number = 100.0;
  public isSprinting: boolean = false;

  public update(forwardInput: number, sprintInput: boolean, deltaTime: number): { currentSpeed: number; staminaPct: number } {
    if (sprintInput && this.stamina > 0) {
      this.isSprinting = true;
      this.stamina = Math.max(0, this.stamina - 15.0 * deltaTime);
    } else {
      this.isSprinting = false;
      this.stamina = Math.min(100.0, this.stamina + 10.0 * deltaTime);
    }

    const targetMax = this.isSprinting ? this.maxSpeed * 1.5 : this.maxSpeed;
    const speed = forwardInput * targetMax;

    return { currentSpeed: speed, staminaPct: this.stamina / 100.0 };
  }
}

export class SailingShipPhysics {
  public windDirection: Vector3 = new Vector3(1, 0, 0).normalize();
  public windSpeed: number = 12.0; // Knots
  public rudderAngle: number = 0; // [-1, 1]
  public sailOpenPct: number = 1.0; // [0, 1]

  /** Computes forward thrust based on sail angle relative to true wind */
  public computeThrust(shipForward: Vector3): Vector3 {
    const forward = shipForward.clone().normalize();
    const dot = forward.dot(this.windDirection);

    // Cannot sail directly into the dead-zone (within 30 degrees of headwind)
    if (dot < -0.866) {
      return new Vector3();
    }

    // Apparent wind force
    const efficiency = (dot + 1.0) * 0.5;
    const thrustMagnitude = this.windSpeed * this.sailOpenPct * efficiency * 50.0;

    return forward.scale(thrustMagnitude);
  }
}
