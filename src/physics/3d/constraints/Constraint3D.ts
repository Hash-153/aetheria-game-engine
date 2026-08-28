/**
 * Constraint3D.ts
 * Base 3D Bilateral Constraint with Projected Gauss-Seidel Jacobian solver and Baumgarte stabilization.
 */

import { RigidBody3D } from '../RigidBody3D';

export abstract class Constraint3D {
  public bodyA: RigidBody3D;
  public bodyB: RigidBody3D;
  public baumgarte: number = 0.2; // Error reduction parameter
  public compliance: number = 0.0; // Softness

  constructor(bodyA: RigidBody3D, bodyB: RigidBody3D) {
    this.bodyA = bodyA;
    this.bodyB = bodyB;
  }

  public abstract preSolve(deltaTime: number): void;
  public abstract solve(): void;
}
