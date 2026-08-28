/**
 * ParticleEmitter.ts
 * Configurable particle emitter component with continuous and burst emission modes.
 */

import { Component } from '../../core/ecs/Component';
import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';
import { MathUtils } from '../../core/math/MathUtils';
import { ParticlePool } from './ParticlePool';

export interface EmitterConfig {
  emissionRate: number; // Particles per second
  lifeMin: number;
  lifeMax: number;
  speedMin: number;
  speedMax: number;
  angleMin: number; // In radians
  angleMax: number;
  startSizeMin: number;
  startSizeMax: number;
  endSizeMin: number;
  endSizeMax: number;
  startColor: Color;
  endColor: Color;
  gravity: Vector2;
}

export class ParticleEmitter implements Component {
  public position: Vector2 = new Vector2();
  public config: EmitterConfig;
  public pool: ParticlePool;
  public isEmitting: boolean = true;
  private accumulator: number = 0;

  constructor(config: Partial<EmitterConfig> = {}, pool?: ParticlePool) {
    this.pool = pool || new ParticlePool(1000);
    this.config = {
      emissionRate: 50,
      lifeMin: 0.5,
      lifeMax: 1.2,
      speedMin: 50,
      speedMax: 150,
      angleMin: 0,
      angleMax: Math.PI * 2,
      startSizeMin: 4,
      startSizeMax: 8,
      endSizeMin: 0,
      endSizeMax: 2,
      startColor: new Color(1, 0.8, 0.2, 1),
      endColor: new Color(1, 0.1, 0.0, 0),
      gravity: new Vector2(0, 50),
      ...config
    };
  }

  public burst(count: number): void {
    for (let i = 0; i < count; i++) {
      this.emitOne();
    }
  }

  private emitOne(): void {
    const p = this.pool.emit();
    if (!p) return;

    p.position.copy(this.position);
    p.life = 0;
    p.maxLife = MathUtils.randomRange(this.config.lifeMin, this.config.lifeMax);

    const speed = MathUtils.randomRange(this.config.speedMin, this.config.speedMax);
    const angle = MathUtils.randomRange(this.config.angleMin, this.config.angleMax);
    p.velocity.set(Math.cos(angle) * speed, Math.sin(angle) * speed);
    p.acceleration.copy(this.config.gravity);

    p.startSize = MathUtils.randomRange(this.config.startSizeMin, this.config.startSizeMax);
    p.endSize = MathUtils.randomRange(this.config.endSizeMin, this.config.endSizeMax);
    p.size = p.startSize;

    p.startColor.copy(this.config.startColor);
    p.endColor.copy(this.config.endColor);
    p.color.copy(p.startColor);
  }

  public update(deltaTime: number): void {
    if (this.isEmitting) {
      this.accumulator += deltaTime;
      const interval = 1.0 / this.config.emissionRate;
      while (this.accumulator >= interval) {
        this.emitOne();
        this.accumulator -= interval;
      }
    }
    this.pool.update(deltaTime);
  }
}
