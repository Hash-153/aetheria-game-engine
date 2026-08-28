/**
 * CanvasRenderer.ts
 * HTML5 Canvas 2D fallback renderer with support for camera transformation,
 * shapes, textured sprites, debug collision outlines, health bars, and floating text.
 */

import { Color } from '../../core/math/Color';
import { Vector2 } from '../../core/math/Vector2';
import { Camera2D } from './Camera2D';

export class CanvasRenderer {
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;
  public width: number;
  public height: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Failed to get 2D canvas context.');
    this.ctx = ctx;
    this.width = canvas.width;
    this.height = canvas.height;
  }

  public clear(color: Color = Color.BLACK): void {
    this.ctx.fillStyle = color.toCSS();
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  public beginCamera(camera: Camera2D): void {
    this.ctx.save();
    const halfW = camera.viewportWidth * 0.5;
    const halfH = camera.viewportHeight * 0.5;

    this.ctx.translate(halfW, halfH);
    this.ctx.scale(camera.zoom, camera.zoom);
    this.ctx.rotate(-camera.rotation);
    this.ctx.translate(-camera.position.x, -camera.position.y);
  }

  public endCamera(): void {
    this.ctx.restore();
  }

  public drawRect(x: number, y: number, width: number, height: number, color: Color, filled: boolean = true): void {
    if (filled) {
      this.ctx.fillStyle = color.toCSS();
      this.ctx.fillRect(x, y, width, height);
    } else {
      this.ctx.strokeStyle = color.toCSS();
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(x, y, width, height);
    }
  }

  public drawCircle(x: number, y: number, radius: number, color: Color, filled: boolean = true): void {
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    if (filled) {
      this.ctx.fillStyle = color.toCSS();
      this.ctx.fill();
    } else {
      this.ctx.strokeStyle = color.toCSS();
      this.ctx.lineWidth = 1;
      this.ctx.stroke();
    }
  }

  public drawLine(x1: number, y1: number, x2: number, y2: number, color: Color, lineWidth: number = 1): void {
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.strokeStyle = color.toCSS();
    this.ctx.lineWidth = lineWidth;
    this.ctx.stroke();
  }

  public drawText(text: string, x: number, y: number, color: Color, font: string = '12px Inter, sans-serif', align: CanvasTextAlign = 'left'): void {
    this.ctx.font = font;
    this.ctx.fillStyle = color.toCSS();
    this.ctx.textAlign = align;
    this.ctx.fillText(text, x, y);
  }
}
