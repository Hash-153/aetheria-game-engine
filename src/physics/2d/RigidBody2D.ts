/**
 * RigidBody2D.ts
 * 2D Rigid body dynamics component with mass, velocity, acceleration, forces, and torque.
 */

import { Component } from '../../core/ecs/Component';
import { Vector2 } from '../../core/math/Vector2';

export enum BodyType2D {
  STATIC,
  KINEMATIC,
  DYNAMIC
}

export class RigidBody2D implements Component {
  public type: BodyType2D = BodyType2D.DYNAMIC;

  public position: Vector2 = new Vector2();
  public rotation: number = 0; // In radians

  public linearVelocity: Vector2 = new Vector2();
  public angularVelocity: number = 0;

  public forceAccumulator: Vector2 = new Vector2();
  public torqueAccumulator: number = 0;

  public mass: number = 1.0;
  public invMass: number = 1.0;

  public inertia: number = 1.0;
  public invInertia: number = 1.0;

  public linearDamping: number = 0.02;
  public angularDamping: number = 0.05;
  public gravityScale: number = 1.0;

  public isSleeping: boolean = false;
  public isAwake: boolean = true;

  constructor(type: BodyType2D = BodyType2D.DYNAMIC, mass: number = 1.0) {
    this.setType(type);
    this.setMass(mass);
  }

  public setType(type: BodyType2D): this {
    this.type = type;
    if (type === BodyType2D.STATIC) {
      this.invMass = 0;
      this.invInertia = 0;
      this.linearVelocity.set(0, 0);
      this.angularVelocity = 0;
    } else {
      this.setMass(this.mass);
    }
    return this;
  }

  public setMass(mass: number): this {
    this.mass = Math.max(0.001, mass);
    if (this.type === BodyType2D.STATIC) {
      this.invMass = 0;
      this.invInertia = 0;
    } else {
      this.invMass = 1.0 / this.mass;
      this.invInertia = 1.0 / this.inertia;
    }
    return this;
  }

  public setInertia(inertia: number): this {
    this.inertia = Math.max(0.001, inertia);
    if (this.type === BodyType2D.STATIC) {
      this.invInertia = 0;
    } else {
      this.invInertia = 1.0 / this.inertia;
    }
    return this;
  }

  public applyForce(force: Vector2): void {
    if (this.type !== BodyType2D.DYNAMIC) return;
    this.forceAccumulator.add(force);
  }

  public applyForceAtPoint(force: Vector2, point: Vector2): void {
    if (this.type !== BodyType2D.DYNAMIC) return;
    this.forceAccumulator.add(force);
    const r = Vector2.subtract(point, this.position);
    this.torqueAccumulator += r.cross(force);
  }

  public applyTorque(torque: number): void {
    if (this.type !== BodyType2D.DYNAMIC) return;
    this.torqueAccumulator += torque;
  }

  public applyLinearImpulse(impulse: Vector2): void {
    if (this.type !== BodyType2D.DYNAMIC) return;
    this.linearVelocity.addScaledVector(impulse, this.invMass);
  }

  public applyAngularImpulse(impulse: number): void {
    if (this.type !== BodyType2D.DYNAMIC) return;
    this.angularVelocity += impulse * this.invInertia;
  }

  public clearForces(): void {
    this.forceAccumulator.set(0, 0);
    this.torqueAccumulator = 0;
  }
}
