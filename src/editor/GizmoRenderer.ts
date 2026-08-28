/**
 * GizmoRenderer.ts
 * Visual debugging gizmos for collision boxes, velocity vectors, waypoints, and light radii.
 */

import { Vector2 } from '../core/math/Vector2';
import { Color } from '../core/math/Color';
import { Camera2D } from '../renderer/2d/Camera2D';

export class GizmoRenderer {
  public static drawWireBox(ctx: CanvasRenderingContext2D, center: Vector2, size: Vector2, color: Color = Color.GREEN): void {
    ctx.save();
    ctx.strokeStyle = color.toCSS();
    ctx.lineWidth = 1;
    ctx.strokeRect(center.x - size.x * 0.5, center.y - size.y * 0.5, size.x, size.y);
    ctx.restore();
  }

  public static drawWireCircle(ctx: CanvasRenderingContext2D, center: Vector2, radius: number, color: Color = Color.GREEN): void {
    ctx.save();
    ctx.strokeStyle = color.toCSS();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  public static drawArrow(ctx: CanvasRenderingContext2D, from: Vector2, to: Vector2, color: Color = Color.YELLOW): void {
    ctx.save();
    ctx.strokeStyle = color.toCSS();
    ctx.fillStyle = color.toCSS();
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Arrowhead
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - 8 * Math.cos(angle - Math.PI / 6), to.y - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(to.x - 8 * Math.cos(angle + Math.PI / 6), to.y - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}
