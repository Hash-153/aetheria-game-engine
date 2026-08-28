/**
 * ComboCounter.ts
 * Melee attack sequence tracker (e.g. Slash 1 -> Slash 2 -> Finisher Whirlwind).
 */

import { Component } from '../../core/ecs/Component';

export class ComboCounter implements Component {
  public currentHit: number = 0;
  public maxCombo: number = 3;
  public comboWindow: number = 0.6; // Seconds to chain next attack
  public timer: number = 0;

  public advanceCombo(): number {
    this.timer = this.comboWindow;
    this.currentHit = (this.currentHit % this.maxCombo) + 1;
    return this.currentHit;
  }

  public reset(): void {
    this.currentHit = 0;
    this.timer = 0;
  }

  public update(deltaTime: number): void {
    if (this.currentHit > 0) {
      this.timer -= deltaTime;
      if (this.timer <= 0) {
        this.reset();
      }
    }
  }
}
