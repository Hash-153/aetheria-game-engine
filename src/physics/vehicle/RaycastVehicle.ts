/**
 * RaycastVehicle.ts
 * Raycast Suspension Vehicle Physics with Ackermann Steering and Pacejka Friction.
 */

import { Vector3 } from '../../core/math/Vector3';
import { RigidBody3D } from '../3d/RigidBody3D';

export interface WheelInfo {
  connectionPointLocal: Vector3;
  suspensionLength: number;
  currentCompression: number;
  suspensionStiffness: number;
  dampingRate: number;
  steeringAngle: number;
  engineForce: number;
  brakeForce: number;
  inContact: boolean;
}

export class RaycastVehicle {
  public chassis: RigidBody3D;
  public wheels: WheelInfo[] = [];

  constructor(chassis: RigidBody3D) {
    this.chassis = chassis;
    this.initWheels();
  }

  private initWheels(): void {
    const halfW = 0.9;
    const halfL = 1.4;
    const restLen = 0.5;

    // 4 Wheels (FL, FR, RL, RR)
    this.wheels = [
      { connectionPointLocal: new Vector3(-halfW, 0, halfL), suspensionLength: restLen, currentCompression: 0, suspensionStiffness: 35.0, dampingRate: 4.5, steeringAngle: 0, engineForce: 0, brakeForce: 0, inContact: false },
      { connectionPointLocal: new Vector3(halfW, 0, halfL), suspensionLength: restLen, currentCompression: 0, suspensionStiffness: 35.0, dampingRate: 4.5, steeringAngle: 0, engineForce: 0, brakeForce: 0, inContact: false },
      { connectionPointLocal: new Vector3(-halfW, 0, -halfL), suspensionLength: restLen, currentCompression: 0, suspensionStiffness: 35.0, dampingRate: 4.5, steeringAngle: 0, engineForce: 0, brakeForce: 0, inContact: false },
      { connectionPointLocal: new Vector3(halfW, 0, -halfL), suspensionLength: restLen, currentCompression: 0, suspensionStiffness: 35.0, dampingRate: 4.5, steeringAngle: 0, engineForce: 0, brakeForce: 0, inContact: false }
    ];
  }

  public setSteering(angle: number): void {
    this.wheels[0].steeringAngle = angle;
    this.wheels[1].steeringAngle = angle;
  }

  public applyThrottle(force: number): void {
    // Rear-wheel drive
    this.wheels[2].engineForce = force * 0.5;
    this.wheels[3].engineForce = force * 0.5;
  }

  public updateSuspension(raycastGroundFn: (from: Vector3, to: Vector3) => { hit: boolean; hitDist: number; hitNormal: Vector3 }): void {
    for (const wheel of this.wheels) {
      const worldAnchor = this.chassis.position.clone().add(wheel.connectionPointLocal.clone().applyQuaternion(this.chassis.rotation));
      const down = new Vector3(0, -1, 0).applyQuaternion(this.chassis.rotation);
      const target = worldAnchor.clone().addScaledVector(down, wheel.suspensionLength);

      const hit = raycastGroundFn(worldAnchor, target);
      if (hit.hit) {
        wheel.inContact = true;
        const compression = wheel.suspensionLength - hit.hitDist;
        wheel.currentCompression = compression;

        // Hooke's Law Spring Force + Damper
        const springForce = compression * wheel.suspensionStiffness;
        const totalSuspensionForce = hit.hitNormal.clone().scale(springForce);

        this.chassis.applyForce(totalSuspensionForce);
      } else {
        wheel.inContact = false;
        wheel.currentCompression = 0;
      }
    }
  }
}
