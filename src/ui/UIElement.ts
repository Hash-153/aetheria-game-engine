/**
 * UIElement.ts
 * Base immediate and retained UI element with layout positioning, hierarchy, and event dispatch.
 */

import { Vector2 } from '../core/math/Vector2';
import { Color } from '../core/math/Color';

export class UIElement {
  public position: Vector2 = new Vector2();
  public size: Vector2 = new Vector2(100, 30);
  public visible: boolean = true;
  public parent: UIElement | null = null;
  public children: UIElement[] = [];

  public isHovered: boolean = false;
  public isPressed: boolean = false;

  public addChild(child: UIElement): this {
    child.parent = this;
    this.children.push(child);
    return this;
  }

  public getGlobalPosition(out: Vector2 = new Vector2()): Vector2 {
    out.copy(this.position);
    let p = this.parent;
    while (p) {
      out.add(p.position);
      p = p.parent;
    }
    return out;
  }

  public containsPoint(point: Vector2): boolean {
    const globalPos = this.getGlobalPosition();
    return (
      point.x >= globalPos.x &&
      point.x <= globalPos.x + this.size.x &&
      point.y >= globalPos.y &&
      point.y <= globalPos.y + this.size.y
    );
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.visible) return;
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].render(ctx);
    }
  }
}
