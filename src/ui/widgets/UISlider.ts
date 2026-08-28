/**
 * UISlider.ts & UITooltip.ts
 * Interactive Numeric Sliders and Rich Item Tooltips.
 */

import { UIElement } from '../UIElement';
import { ItemDefinition } from '../../gameplay/inventory/Item';

export class UISlider extends UIElement {
  public value: number; // [min, max]
  public min: number;
  public max: number;
  public isDragging: boolean = false;
  public onChange?: (val: number) => void;

  constructor(x: number, y: number, width: number, height: number, min: number = 0, max: number = 100, initial: number = 50) {
    super(x, y, width, height);
    this.min = min;
    this.max = max;
    this.value = initial;
  }

  public onMouseDown(mouseX: number, mouseY: number): boolean {
    if (!this.visible) return false;
    if (this.containsPoint(mouseX, mouseY)) {
      this.isDragging = true;
      this.updateValueFromMouse(mouseX);
      return true;
    }
    return false;
  }

  public onMouseMove(mouseX: number, mouseY: number): void {
    if (this.isDragging) {
      this.updateValueFromMouse(mouseX);
    }
  }

  public onMouseUp(): void {
    this.isDragging = false;
  }

  private updateValueFromMouse(mouseX: number): void {
    const t = Math.max(0, Math.min(1, (mouseX - this.position.x) / this.size.x));
    this.value = this.min + t * (this.max - this.min);
    if (this.onChange) this.onChange(this.value);
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    ctx.save();
    // Track background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(this.position.x, this.position.y + this.size.y * 0.35, this.size.x, this.size.y * 0.3);

    // Filled track
    const t = (this.value - this.min) / (this.max - this.min);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(this.position.x, this.position.y + this.size.y * 0.35, this.size.x * t, this.size.y * 0.3);

    // Thumb handle
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(this.position.x + this.size.x * t, this.position.y + this.size.y * 0.5, this.size.y * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export class UITooltip {
  public static renderItemTooltip(ctx: CanvasRenderingContext2D, item: ItemDefinition, x: number, y: number): void {
    ctx.save();
    const width = 220;
    const height = 140;

    // Background
    ctx.fillStyle = 'rgba(10, 15, 25, 0.95)';
    ctx.strokeStyle = item.rarity === 'Mythic' ? '#f59e0b' : item.rarity === 'Legendary' ? '#ec4899' : '#3b82f6';
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, width, height);
    ctx.strokeRect(x, y, width, height);

    // Title
    ctx.fillStyle = ctx.strokeStyle;
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`${item.icon} ${item.name}`, x + 10, y + 22);

    // Description
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText(item.description, x + 10, y + 42, width - 20);

    // Stats
    ctx.fillStyle = '#22c55e';
    let statY = y + 70;
    if (item.stats) {
      if (item.stats.attack) { ctx.fillText(`+${item.stats.attack} Attack Power`, x + 10, statY); statY += 16; }
      if (item.stats.defense) { ctx.fillText(`+${item.stats.defense} Armor Defense`, x + 10, statY); statY += 16; }
      if (item.stats.health) { ctx.fillText(`+${item.stats.health} Maximum Health`, x + 10, statY); statY += 16; }
    }

    ctx.restore();
  }
}
