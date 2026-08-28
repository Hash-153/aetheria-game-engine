/**
 * SPHFluidWorld.ts
 * 2D Navier-Stokes Fluid Solver using Smoothed Particle Hydrodynamics (SPH).
 * Simulates real-time liquid behavior, surface tension, viscous drag, and container boundaries.
 */

import { Vector2 } from '../../core/math/Vector2';
import { SPHParticle } from './SPHParticle';
import { SPHKernels } from './SPHKernels';
import { SpatialHashGrid } from '../../core/collections/SpatialHashGrid';

export class SPHFluidWorld {
  public particles: SPHParticle[] = [];
  public smoothingRadius: number = 24.0; // h
  public restDensity: number = 1000.0;   // rho_0
  public gasConstant: number = 2000.0;   // k (Stiffness)
  public viscosity: number = 250.0;      // mu
  public gravity: Vector2 = new Vector2(0, 980.0);

  public boundsWidth: number = 800;
  public boundsHeight: number = 600;
  public restitution: number = 0.5;

  private grid: SpatialHashGrid<SPHParticle>;

  constructor(boundsWidth: number = 800, boundsHeight: number = 600) {
    this.boundsWidth = boundsWidth;
    this.boundsHeight = boundsHeight;
    this.grid = new SpatialHashGrid<SPHParticle>(this.smoothingRadius);
  }

  public addParticle(x: number, y: number): SPHParticle {
    const p = new SPHParticle(this.particles.length, x, y);
    this.particles.push(p);
    return p;
  }

  public spawnBlock(startX: number, startY: number, countX: number, countY: number, spacing: number = 12): void {
    for (let y = 0; y < countY; y++) {
      for (let x = 0; x < countX; x++) {
        this.addParticle(startX + x * spacing, startY + y * spacing);
      }
    }
  }

  public step(deltaTime: number): void {
    const h = this.smoothingRadius;
    const hSq = h * h;

    // 1. Rebuild spatial hash grid
    this.grid.clear();
    for (const p of this.particles) {
      this.grid.insert(p.position.x, p.position.y, p);
    }

    // 2. Compute Density and Pressure for each particle
    for (const p of this.particles) {
      let densitySum = 0;
      const neighbors = this.grid.queryRadius(p.position.x, p.position.y, h);

      for (const n of neighbors) {
        const rSq = p.position.distanceToSquared(n.position);
        if (rSq <= hSq) {
          densitySum += n.mass * SPHKernels.poly6(rSq, h);
        }
      }

      p.density = Math.max(densitySum, this.restDensity * 0.1);
      // Ideal gas state equation: P = k * (rho - rho_0)
      p.pressure = Math.max(0, this.gasConstant * (p.density - this.restDensity));
    }

    // 3. Compute Forces (Pressure gradient + Viscosity laplacian + Gravity)
    for (const p of this.particles) {
      const pressureForce = new Vector2();
      const viscosityForce = new Vector2();
      const neighbors = this.grid.queryRadius(p.position.x, p.position.y, h);

      for (const n of neighbors) {
        if (p === n) continue;

        const diff = Vector2.subtract(p.position, n.position);
        const dist = diff.length();

        if (dist > 0 && dist <= h) {
          // Symmetric pressure force
          const avgPressure = (p.pressure + n.pressure) / (2 * n.density);
          const grad = SPHKernels.spikyGradient(diff, dist, h);
          pressureForce.addScaledVector(grad, -n.mass * avgPressure);

          // Viscosity force
          const velDiff = Vector2.subtract(n.velocity, p.velocity);
          const laplacian = SPHKernels.viscosityLaplacian(dist, h);
          viscosityForce.addScaledVector(velDiff, (this.viscosity * n.mass / n.density) * laplacian);
        }
      }

      // Total acceleration = (F_pressure + F_viscosity) / rho + g
      p.acceleration.copy(pressureForce).add(viscosityForce).divideScalar(p.density).add(this.gravity);
    }

    // 4. Time Integration (Symplectic Euler) & Boundary Collisions
    for (const p of this.particles) {
      p.velocity.addScaledVector(p.acceleration, deltaTime);
      p.position.addScaledVector(p.velocity, deltaTime);

      // Left / Right Walls
      if (p.position.x < 10) {
        p.position.x = 10;
        p.velocity.x *= -this.restitution;
      } else if (p.position.x > this.boundsWidth - 10) {
        p.position.x = this.boundsWidth - 10;
        p.velocity.x *= -this.restitution;
      }

      // Top / Bottom Walls
      if (p.position.y < 10) {
        p.position.y = 10;
        p.velocity.y *= -this.restitution;
      } else if (p.position.y > this.boundsHeight - 10) {
        p.position.y = this.boundsHeight - 10;
        p.velocity.y *= -this.restitution;
      }
    }
  }
}
