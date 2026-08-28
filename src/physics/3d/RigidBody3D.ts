/**
 * RigidBody3D.ts
 * 3D Rigid Body dynamics component with mass, 3D inertia tensor, forces, and torques.
 */

import { Component } from '../../core/ecs/Component';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { Matrix3 } from '../../core/math/Matrix3';

export enum BodyType3D {
  STATIC,
  KINEMATIC,
  DYNAMIC
}

export class RigidBody3D implements Component {
  public type: BodyType3D = BodyType3D.DYNAMIC;

  public position: Vector3 = new Vector3();
  public rotation: Quaternion = new Quaternion();

  public linearVelocity: Vector3 = new Vector3();
  public angularVelocity: Vector3 = new Vector3();

  public forceAccumulator: Vector3 = new Vector3();
  public torqueAccumulator: Vector3 = new Vector3();

  public mass: number = 1.0;
  public invMass: number = 1.0;

  public localInertiaTensor: Matrix3 = new Matrix3();
  public invInertiaTensorWorld: Matrix3 = new Matrix3();

  public linearDamping: number = 0.01;
  public angularDamping: number = 0.03;
  public gravityScale: number = 1.0;

  constructor(type: BodyType3D = BodyType3D.DYNAMIC, mass: number = 1.0) {
    this.setType(type);
    this.setMass(mass);
  }

  public setType(type: BodyType3D): this {
    this.type = type;
    if (type === BodyType3D.STATIC) {
      this.invMass = 0;
      this.linearVelocity.set(0, 0, 0);
      this.angularVelocity.set(0, 0, 0);
    } else {
      this.setMass(this.mass);
    }
    return this;
  }

  public setMass(mass: number): this {
    this.mass = Math.max(0.001, mass);
    if (this.type === BodyType3D.STATIC) {
      this.invMass = 0;
    } else {
      this.invMass = 1.0 / this.mass;
    }
    return this;
  }

  public applyForce(force: Vector3): void {
    if (this.type !== BodyType3D.DYNAMIC) return;
    this.forceAccumulator.add(force);
  }

  public applyForceAtPoint(force: Vector3, worldPoint: Vector3): void {
    if (this.type !== BodyType3D.DYNAMIC) return;
    this.forceAccumulator.add(force);
    const r = Vector3.subtract(worldPoint, this.position);
    this.torqueAccumulator.add(Vector3.cross(r, force));
  }

  public applyTorque(torque: Vector3): void {
    if (this.type !== BodyType3D.DYNAMIC) return;
    this.torqueAccumulator.add(torque);
  }

  public applyLinearImpulse(impulse: Vector3): void {
    if (this.type !== BodyType3D.DYNAMIC) return;
    this.linearVelocity.addScaledVector(impulse, this.invMass);
  }

  public clearForces(): void {
    this.forceAccumulator.set(0, 0, 0);
    this.torqueAccumulator.set(0, 0, 0);
  }
}
