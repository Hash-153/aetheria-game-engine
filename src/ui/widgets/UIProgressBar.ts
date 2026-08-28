/**
 * UIProgressBar.ts & UIInventoryGrid.ts
 * Animated Stat Bars and Drag-and-Drop Grid Inventory UI.
 */

import { UIElement } from '../UIElement';
import { Inventory } from '../../gameplay/inventory/Inventory';

export class UIProgressBar extends UIElement {
  public value: number = 100;
  public maxValue: number = 100;
  public barColor: string;
  public animatedValue: number = 100;

  constructor(x: number, y: number, width: number, height: number, color: string = '#ef4444') {
    super(x, y, width, height);
    this.barColor = color;
  }

  public setValue(val: number, max: number): void {
    this.value = Math.max(0, Math.min(max, val));
    this.maxValue = max;
  }

  public update(deltaTime: number): void {
    // Smooth trailing animation
    this.animatedValue += (this.value - this.animatedValue) * (deltaTime * 8.0);
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    ctx.save();
    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(this.position.x, this.position.y, this.size.x, this.size.y);

    // Trailing ghost bar
    const ghostPct = this.maxValue > 0 ? this.animatedValue / this.maxValue : 0;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(this.position.x, this.position.y, this.size.x * ghostPct, this.size.y);

    // Main fill
    const pct = this.maxValue > 0 ? this.value / this.maxValue : 0;
    ctx.fillStyle = this.barColor;
    ctx.fillRect(this.position.x, this.position.y, this.size.x * pct, this.size.y);

    // Border
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(this.position.x, this.position.y, this.size.x, this.size.y);

    ctx.restore();
  }
}

export class UIInventoryGrid extends UIElement {
  public inventory: Inventory;
  public slotSize: number = 44;
  public columns: number = 6;

  constructor(x: number, y: number, inventory: Inventory, cols: number = 6) {
    super(x, y, cols * 44, Math.ceil(inventory.capacity / cols) * 44);
    this.inventory = inventory;
    this.columns = cols;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    ctx.save();
    for (let i = 0; i < this.inventory.capacity; i++) {
      const col = i % this.columns;
      const row = Math.floor(i / this.columns);
      const sx = this.position.x + col * this.slotSize;
      const sy = this.position.y + row * this.slotSize;

      // Slot background
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.fillRect(sx, sy, this.slotSize - 2, this.slotSize - 2);
      ctx.strokeRect(sx, sy, this.slotSize - 2, this.slotSize - 2);

      // Item icon
      const slot = this.inventory.slots[i];
      if (slot) {
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(slot.item.icon, sx + this.slotSize * 0.5 - 1, sy + this.slotSize * 0.5 - 1);

        if (slot.quantity > 1) {
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(slot.quantity.toString(), sx + this.slotSize - 6, sy + this.slotSize - 6);
        }
      }
    }
    ctx.restore();
  }
}
