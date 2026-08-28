/**
 * UIButton.ts & UIProgressBar.ts
 * Interactive canvas UI buttons and vital status gauges.
 */

import { UIElement } from './UIElement';
import { Color } from '../core/math/Color';

export class UIButton extends UIElement {
  public text: string;
  public normalColor: Color = new Color(0.12, 0.15, 0.2, 0.9);
  public hoverColor: Color = new Color(0.2, 0.3, 0.45, 0.9);
  public pressedColor: Color = new Color(0.1, 0.2, 0.35, 1.0);
  public textColor: Color = new Color(0.9, 0.95, 1.0, 1.0);
  public onClick?: () => void;

  constructor(text: string, x: number = 0, y: number = 0, width: number = 120, height: number = 32) {
    super();
    this.text = text;
    this.position.set(x, y);
    this.size.set(width, height);
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    const pos = this.getGlobalPosition();
    let bg = this.normalColor;
    if (this.isPressed) bg = this.pressedColor;
    else if (this.isHovered) bg = this.hoverColor;

    ctx.fillStyle = bg.toCSS();
    ctx.strokeStyle = '#388bfd';
    ctx.lineWidth = 1;

    ctx.fillRect(pos.x, pos.y, this.size.x, this.size.y);
    ctx.strokeRect(pos.x, pos.y, this.size.x, this.size.y);

    ctx.fillStyle = this.textColor.toCSS();
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.text, pos.x + this.size.x / 2, pos.y + this.size.y / 2);

    super.render(ctx);
  }
}

export class UIProgressBar extends UIElement {
  public value: number = 100;
  public maxValue: number = 100;
  public fillColor: Color = new Color(0.85, 0.15, 0.15, 1.0);
  public backgroundColor: Color = new Color(0.1, 0.1, 0.12, 0.8);

  constructor(x: number, y: number, width: number = 160, height: number = 16, fillColor?: Color) {
    super();
    this.position.set(x, y);
    this.size.set(width, height);
    if (fillColor) this.fillColor.copy(fillColor);
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;
    const pos = this.getGlobalPosition();
    const ratio = Math.max(0, Math.min(1, this.value / this.maxValue));

    // Background
    ctx.fillStyle = this.backgroundColor.toCSS();
    ctx.fillRect(pos.x, pos.y, this.size.x, this.size.y);

    // Fill
    ctx.fillStyle = this.fillColor.toCSS();
    ctx.fillRect(pos.x, pos.y, this.size.x * ratio, this.size.y);

    // Border
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 1;
    ctx.strokeRect(pos.x, pos.y, this.size.x, this.size.y);

    super.render(ctx);
  }
}
