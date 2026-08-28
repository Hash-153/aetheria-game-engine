/**
 * UIManager.ts
 * Master UI manager coordinating views, HUD, input events, and rendering.
 */

import { UIElement } from './UIElement';
import { HUDView } from './HUDView';
import { FloatingTextManager } from './FloatingTextManager';
import { Mouse } from '../core/input/Mouse';
import { Camera2D } from '../renderer/2d/Camera2D';

export class UIManager {
  public root: UIElement = new UIElement();
  public hud: HUDView = new HUDView();
  public floatingText: FloatingTextManager = new FloatingTextManager();

  constructor() {
    this.root.addChild(this.hud);
  }

  public update(deltaTime: number, mouse: Mouse): void {
    this.floatingText.update(deltaTime);

    // Process mouse interaction
    for (const child of this.root.children) {
      child.isHovered = child.containsPoint(mouse.position);
      child.isPressed = child.isHovered && mouse.isButtonDown(0);
    }
  }

  public render(ctx: CanvasRenderingContext2D, camera: Camera2D): void {
    this.floatingText.render(ctx, camera);
    this.root.render(ctx);
  }
}
