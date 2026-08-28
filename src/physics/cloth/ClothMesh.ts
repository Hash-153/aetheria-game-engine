/**
 * ClothMesh.ts
 * 3D Grid Cloth Simulator using Position-Based Dynamics.
 * Solves structural springs, shear springs, bending constraints, wind forces, and sphere collisions.
 */

import { Vector3 } from '../../core/math/Vector3';
import { ClothParticle } from './ClothParticle';
import { DistanceConstraint } from './DistanceConstraint';

export class ClothMesh {
  public particles: ClothParticle[] = [];
  public constraints: DistanceConstraint[] = [];
  public widthSegments: number;
  public heightSegments: number;
  public gravity: Vector3 = new Vector3(0, -9.81, 0);
  public wind: Vector3 = new Vector3(2.0, 0, 1.0);
  public damping: number = 0.99;
  public solverIterations: number = 5;

  constructor(
    width: number = 4,
    height: number = 4,
    widthSegments: number = 10,
    heightSegments: number = 10
  ) {
    this.widthSegments = widthSegments;
    this.heightSegments = heightSegments;

    const dx = width / widthSegments;
    const dy = height / heightSegments;

    // 1. Create particles grid
    for (let y = 0; y <= heightSegments; y++) {
      for (let x = 0; x <= widthSegments; x++) {
        const posX = x * dx - width * 0.5;
        const posY = height * 0.5 - y * dy;
        const posZ = 0;

        // Pin top corners
        const isPinned = y === 0 && (x === 0 || x === widthSegments || x === Math.floor(widthSegments / 2));
        const p = new ClothParticle(posX, posY, posZ, 0.1, isPinned);
        this.particles.push(p);
      }
    }

    const getIdx = (x: number, y: number) => y * (widthSegments + 1) + x;

    // 2. Create Structural Constraints (Horizontal & Vertical)
    for (let y = 0; y <= heightSegments; y++) {
      for (let x = 0; x <= widthSegments; x++) {
        if (x < widthSegments) {
          this.constraints.push(new DistanceConstraint(this.particles[getIdx(x, y)], this.particles[getIdx(x + 1, y)], 1.0));
        }
        if (y < heightSegments) {
          this.constraints.push(new DistanceConstraint(this.particles[getIdx(x, y)], this.particles[getIdx(x, y + 1)], 1.0));
        }
      }
    }

    // 3. Create Shear Constraints (Diagonals)
    for (let y = 0; y < heightSegments; y++) {
      for (let x = 0; x < widthSegments; x++) {
        this.constraints.push(new DistanceConstraint(this.particles[getIdx(x, y)], this.particles[getIdx(x + 1, y + 1)], 0.8));
        this.constraints.push(new DistanceConstraint(this.particles[getIdx(x + 1, y)], this.particles[getIdx(x, y + 1)], 0.8));
      }
    }

    // 4. Create Bending Constraints (Every 2 nodes)
    for (let y = 0; y <= heightSegments; y++) {
      for (let x = 0; x <= widthSegments; x++) {
        if (x < widthSegments - 1) {
          this.constraints.push(new DistanceConstraint(this.particles[getIdx(x, y)], this.particles[getIdx(x + 2, y)], 0.5));
        }
        if (y < heightSegments - 1) {
          this.constraints.push(new DistanceConstraint(this.particles[getIdx(x, y)], this.particles[getIdx(x, y + 2)], 0.5));
        }
      }
    }
  }

  public step(deltaTime: number): void {
    const dtSq = deltaTime * deltaTime;

    // 1. External Forces & Verlet Integration
    for (const p of this.particles) {
      if (p.isPinned) continue;

      // Acceleration = Gravity + Wind
      p.acceleration.copy(this.gravity).add(this.wind);

      // Verlet position update: x_next = x + (x - x_prev) * damping + a * dt^2
      const temp = p.position.clone();
      const velocity = Vector3.subtract(p.position, p.previousPosition).scale(this.damping);

      p.position.add(velocity).addScaledVector(p.acceleration, dtSq);
      p.previousPosition.copy(temp);
    }

    // 2. Solve Distance Constraints over multiple relaxation iterations
    for (let iter = 0; iter < this.solverIterations; iter++) {
      for (let i = 0; i < this.constraints.length; i++) {
        this.constraints[i].solve();
      }
    }
  }

  public collideSphere(center: Vector3, radius: number): void {
    for (const p of this.particles) {
      if (p.isPinned) continue;

      const dist = p.position.distanceTo(center);
      if (dist < radius) {
        // Push particle to sphere surface
        const dir = Vector3.subtract(p.position, center).normalize();
        p.position.copy(center).addScaledVector(dir, radius + 0.001);
      }
    }
  }
}
