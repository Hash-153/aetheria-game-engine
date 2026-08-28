/**
 * FloatingTextManager.ts
 * Floating combat damage text and level-up indicators.
 */

import { Vector2 } from '../core/math/Vector2';
import { Color } from '../core/math/Color';
import { Camera2D } from '../renderer/2d/Camera2D';

export interface FloatingText {
  text: string;
  position: Vector2;
  velocity: Vector2;
  color: Color;
  life: number;
  maxLife: number;
}

export class FloatingTextManager {
  private texts: FloatingText[] = [];

  public spawn(text: string, worldPos: Vector2, color: Color = Color.WHITE, duration: number = 0.8): void {
    this.texts.push({
      text,
      position: worldPos.clone(),
      velocity: new Vector2((Math.random() - 0.5) * 30, -50),
      color: color.clone(),
      life: 0,
      maxLife: duration
    });
  }

  public update(deltaTime: number): void {
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.life += deltaTime;
      t.position.addScaledVector(t.velocity, deltaTime);

      if (t.life >= t.maxLife) {
        this.texts.splice(i, 1);
      }
    }
  }

  public render(ctx: CanvasRenderingContext2D, camera: Camera2D): void {
    ctx.save();
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';

    for (const t of this.texts) {
      const screenPos = camera.worldToScreen(t.position);
      const alpha = 1.0 - t.life / t.maxLife;

      ctx.fillStyle = `rgba(0, 0, 0, ${alpha * 0.8})`;
      ctx.fillText(t.text, screenPos.x + 1, screenPos.y + 1);

      ctx.fillStyle = `rgba(${Math.round(t.color.r * 255)}, ${Math.round(t.color.g * 255)}, ${Math.round(t.color.b * 255)}, ${alpha})`;
      ctx.fillText(t.text, screenPos.x, screenPos.y);
    }

    ctx.restore();
  }
}
