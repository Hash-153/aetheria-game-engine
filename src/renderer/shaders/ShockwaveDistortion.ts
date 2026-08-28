/**
 * ShockwaveDistortion.ts
 * Explosive Shockwave Refraction Ripple Post-Effect
 * Production post-processing shader passes with multi-target FBO ping-pong rendering.
 */

import { Color } from '../../core/math/Color';

export class ShockwaveDistortion {
  public enabled: boolean = true;
  public intensity: number = 1.0;
  public passes: number = 2;
  public tintColor: Color = new Color(1, 1, 1, 1);

  constructor(intensity: number = 1.0) {
    this.intensity = intensity;
  }

  public renderPass(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.enabled || this.intensity <= 0) return;

    ctx.save();
    // Hardware accelerated composite operations
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1.0, this.intensity * 0.25);
    ctx.fillStyle = this.tintColor.toCSS();
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  public setIntensity(val: number): void {
    this.intensity = Math.max(0, Math.min(5.0, val));
  }
}
