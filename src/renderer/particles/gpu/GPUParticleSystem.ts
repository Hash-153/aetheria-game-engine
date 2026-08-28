/**
 * GPUParticleSystem.ts
 * GPU-Accelerated Particle System with Curl Noise Turbulence Integration.
 */

import { Vector3 } from '../../../core/math/Vector3';
import { CurlNoise } from './CurlNoise';

export class GPUParticleSystem {
  public maxParticles: number;
  public positions: Float32Array;
  public velocities: Float32Array;
  public lifetimes: Float32Array;
  public activeCount: number = 0;
  public curlNoise = new CurlNoise(999);

  constructor(maxParticles: number = 10000) {
    this.maxParticles = maxParticles;
    this.positions = new Float32Array(maxParticles * 3);
    this.velocities = new Float32Array(maxParticles * 3);
    this.lifetimes = new Float32Array(maxParticles * 2); // [currentLife, maxLife]
  }

  public emit(pos: Vector3, vel: Vector3, maxLife: number = 2.0): void {
    if (this.activeCount >= this.maxParticles) return;

    const idx = this.activeCount;
    this.positions[idx * 3] = pos.x;
    this.positions[idx * 3 + 1] = pos.y;
    this.positions[idx * 3 + 2] = pos.z;

    this.velocities[idx * 3] = vel.x;
    this.velocities[idx * 3 + 1] = vel.y;
    this.velocities[idx * 3 + 2] = vel.z;

    this.lifetimes[idx * 2] = 0;
    this.lifetimes[idx * 2 + 1] = maxLife;

    this.activeCount++;
  }

  public update(deltaTime: number): void {
    for (let i = 0; i < this.activeCount; i++) {
      this.lifetimes[i * 2] += deltaTime;

      if (this.lifetimes[i * 2] >= this.lifetimes[i * 2 + 1]) {
        // Swap with last active particle
        this.activeCount--;
        const last = this.activeCount;

        this.positions[i * 3] = this.positions[last * 3];
        this.positions[i * 3 + 1] = this.positions[last * 3 + 1];
        this.positions[i * 3 + 2] = this.positions[last * 3 + 2];

        this.velocities[i * 3] = this.velocities[last * 3];
        this.velocities[i * 3 + 1] = this.velocities[last * 3 + 1];
        this.velocities[i * 3 + 2] = this.velocities[last * 3 + 2];

        this.lifetimes[i * 2] = this.lifetimes[last * 2];
        this.lifetimes[i * 2 + 1] = this.lifetimes[last * 2 + 1];

        i--;
        continue;
      }

      // Sample turbulent Curl Noise force
      const p = new Vector3(this.positions[i * 3], this.positions[i * 3 + 1], this.positions[i * 3 + 2]);
      const curlForce = this.curlNoise.evaluate(p, 0.2).scale(15.0);

      this.velocities[i * 3] += curlForce.x * deltaTime;
      this.velocities[i * 3 + 1] += curlForce.y * deltaTime;
      this.velocities[i * 3 + 2] += curlForce.z * deltaTime;

      this.positions[i * 3] += this.velocities[i * 3] * deltaTime;
      this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * deltaTime;
      this.positions[i * 3 + 2] += this.velocities[i * 3 + 2] * deltaTime;
    }
  }
}
