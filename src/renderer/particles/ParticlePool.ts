/**
 * ParticlePool.ts
 * Memory-efficient particle pool.
 */

import { Particle } from './Particle';

export class ParticlePool {
  private particles: Particle[];
  private activeCount: number = 0;

  constructor(maxParticles: number = 2000) {
    this.particles = new Array(maxParticles);
    for (let i = 0; i < maxParticles; i++) {
      this.particles[i] = new Particle();
    }
  }

  public emit(): Particle | null {
    if (this.activeCount >= this.particles.length) {
      return null;
    }
    const p = this.particles[this.activeCount];
    p.reset();
    p.active = true;
    this.activeCount++;
    return p;
  }

  public update(deltaTime: number): void {
    for (let i = 0; i < this.activeCount; i++) {
      const p = this.particles[i];
      p.life += deltaTime;

      if (p.life >= p.maxLife) {
        // Swap with last active particle and pop
        this.activeCount--;
        const last = this.particles[this.activeCount];
        this.particles[i] = last;
        this.particles[this.activeCount] = p;
        p.active = false;
        i--;
        continue;
      }

      // Physics integration
      p.velocity.addScaledVector(p.acceleration, deltaTime);
      p.position.addScaledVector(p.velocity, deltaTime);
      p.rotation += p.angularVelocity * deltaTime;

      // Color and size interpolation
      const t = p.life / p.maxLife;
      p.color.r = p.startColor.r + (p.endColor.r - p.startColor.r) * t;
      p.color.g = p.startColor.g + (p.endColor.g - p.startColor.g) * t;
      p.color.b = p.startColor.b + (p.endColor.b - p.startColor.b) * t;
      p.color.a = p.startColor.a + (p.endColor.a - p.startColor.a) * t;

      p.size = p.startSize + (p.endSize - p.startSize) * t;
    }
  }

  public getActiveParticles(): readonly Particle[] {
    return this.particles.slice(0, this.activeCount);
  }

  public get count(): number {
    return this.activeCount;
  }

  public clear(): void {
    this.activeCount = 0;
  }
}
