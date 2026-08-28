/**
 * LightingEngine2D.ts
 * 2D Dynamic Point Lights with ambient darkness, attenuation, and color tinting.
 * Uses an offscreen lightmap canvas to composite seamlessly across all rendering targets.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Color } from '../../core/math/Color';
import { Camera2D } from './Camera2D';

export interface PointLight2D {
  position: Vector2;
  radius: number;
  color: Color;
  intensity: number;
}

export class LightingEngine2D {
  public ambientColor: Color = new Color(0.05, 0.05, 0.08, 0.65); // Soft ambient darkness
  public lights: PointLight2D[] = [];
  public enabled: boolean = true;

  private offscreenCanvas: HTMLCanvasElement | null = null;
  private offscreenCtx: CanvasRenderingContext2D | null = null;

  private ensureOffscreen(width: number, height: number): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    if (!this.offscreenCanvas) {
      this.offscreenCanvas = document.createElement('canvas');
      this.offscreenCtx = this.offscreenCanvas.getContext('2d');
    }
    if (this.offscreenCanvas.width !== width || this.offscreenCanvas.height !== height) {
      this.offscreenCanvas.width = width;
      this.offscreenCanvas.height = height;
    }
    return this.offscreenCtx;
  }

  public addLight(light: PointLight2D): void {
    this.lights.push(light);
  }

  public removeLight(light: PointLight2D): void {
    const idx = this.lights.indexOf(light);
    if (idx !== -1) this.lights.splice(idx, 1);
  }

  public clear(): void {
    this.lights.length = 0;
  }

  public render(ctx: CanvasRenderingContext2D, camera: Camera2D): void {
    if (!this.enabled) return;

    const offCtx = this.ensureOffscreen(camera.viewportWidth, camera.viewportHeight);
    if (!offCtx || !this.offscreenCanvas) return;

    // 1. Fill offscreen lightmap with ambient darkness
    offCtx.globalCompositeOperation = 'source-over';
    offCtx.fillStyle = this.ambientColor.toCSS();
    offCtx.fillRect(0, 0, camera.viewportWidth, camera.viewportHeight);

    // 2. Cut out light holes in the offscreen darkness
    offCtx.globalCompositeOperation = 'destination-out';

    for (let i = 0; i < this.lights.length; i++) {
      const light = this.lights[i];
      const screenPos = camera.worldToScreen(light.position);
      const screenRadius = light.radius * camera.zoom;

      // Skip offscreen lights
      if (
        screenPos.x + screenRadius < 0 ||
        screenPos.x - screenRadius > camera.viewportWidth ||
        screenPos.y + screenRadius < 0 ||
        screenPos.y - screenRadius > camera.viewportHeight
      ) {
        continue;
      }

      const grad = offCtx.createRadialGradient(
        screenPos.x, screenPos.y, 0,
        screenPos.x, screenPos.y, screenRadius
      );

      grad.addColorStop(0, `rgba(0, 0, 0, ${light.intensity})`);
      grad.addColorStop(0.6, `rgba(0, 0, 0, ${light.intensity * 0.6})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      offCtx.fillStyle = grad;
      offCtx.beginPath();
      offCtx.arc(screenPos.x, screenPos.y, screenRadius, 0, Math.PI * 2);
      offCtx.fill();
    }

    // 3. Composite offscreen lightmap over main canvas
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(this.offscreenCanvas, 0, 0);
    ctx.restore();
  }
}
