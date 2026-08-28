/**
 * UIWindow.ts
 * Draggable, resizable, and closable UI Window component for character stats, inventories, and quest logs.
 */

import { UIElement } from '../UIElement';
import { Vector2 } from '../../core/math/Vector2';

export class UIWindow extends UIElement {
  public title: string;
  public isDragging: boolean = false;
  public dragOffset: Vector2 = new Vector2();
  public headerHeight: number = 28;
  public isMinimized: boolean = false;

  constructor(x: number, y: number, width: number, height: number, title: string) {
    super(x, y, width, height);
    this.title = title;
  }

  public onMouseDown(mouseX: number, mouseY: number): boolean {
    if (!this.visible) return false;

    // Check header bar for drag start
    if (
      mouseX >= this.position.x &&
      mouseX <= this.position.x + this.size.x &&
      mouseY >= this.position.y &&
      mouseY <= this.position.y + this.headerHeight
    ) {
      this.isDragging = true;
      this.dragOffset.set(mouseX - this.position.x, mouseY - this.position.y);
      return true;
    }

    return super.onMouseDown(mouseX, mouseY);
  }

  public onMouseMove(mouseX: number, mouseY: number): void {
    if (this.isDragging) {
      this.position.set(mouseX - this.dragOffset.x, mouseY - this.dragOffset.y);
    }
  }

  public onMouseUp(): void {
    this.isDragging = false;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    ctx.save();
    // Window background
    ctx.fillStyle = 'rgba(15, 20, 30, 0.92)';
    ctx.strokeStyle = '#4a5568';
    ctx.lineWidth = 2;
    ctx.fillRect(this.position.x, this.position.y, this.size.x, this.isMinimized ? this.headerHeight : this.size.y);
    ctx.strokeRect(this.position.x, this.position.y, this.size.x, this.isMinimized ? this.headerHeight : this.size.y);

    // Header bar
    ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
    ctx.fillRect(this.position.x, this.position.y, this.size.x, this.headerHeight);

    // Header title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(this.title, this.position.x + 10, this.position.y + 19);

    if (!this.isMinimized) {
      for (const child of this.children) {
        child.render(ctx);
      }
    }
    ctx.restore();
  }
}
