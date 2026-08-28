/**
 * Mouse.ts
 * Mouse position, delta, scroll wheel, and button event management.
 */

import { Vector2 } from '../math/Vector2';
import { MouseButton } from './KeyCodes';

export class Mouse {
  public position: Vector2 = new Vector2();
  public delta: Vector2 = new Vector2();
  public scrollDelta: number = 0;

  private currentButtons = new Set<number>();
  private previousButtons = new Set<number>();
  private justPressedButtons = new Set<number>();
  private justReleasedButtons = new Set<number>();

  private canvas?: HTMLCanvasElement;

  constructor(canvas?: HTMLCanvasElement) {
    this.canvas = canvas;
    if (typeof window !== 'undefined') {
      const target = canvas || window;
      target.addEventListener('mousemove', (e: any) => this.onMouseMove(e));
      target.addEventListener('mousedown', (e: any) => this.onMouseDown(e));
      target.addEventListener('mouseup', (e: any) => this.onMouseUp(e));
      target.addEventListener('wheel', (e: any) => this.onWheel(e), { passive: true });
      target.addEventListener('contextmenu', (e: any) => e.preventDefault());
    }
  }

  public setCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
  }

  private onMouseMove(e: MouseEvent): void {
    if (this.canvas) {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;

      const newX = (e.clientX - rect.left) * scaleX;
      const newY = (e.clientY - rect.top) * scaleY;

      this.delta.x += newX - this.position.x;
      this.delta.y += newY - this.position.y;

      this.position.x = newX;
      this.position.y = newY;
    } else {
      this.delta.x += e.movementX || 0;
      this.delta.y += e.movementY || 0;
      this.position.x = e.clientX;
      this.position.y = e.clientY;
    }
  }

  private onMouseDown(e: MouseEvent): void {
    this.currentButtons.add(e.button);
  }

  private onMouseUp(e: MouseEvent): void {
    this.currentButtons.delete(e.button);
  }

  private onWheel(e: WheelEvent): void {
    this.scrollDelta += e.deltaY;
  }

  public update(): void {
    this.justPressedButtons.clear();
    this.justReleasedButtons.clear();

    for (const btn of this.currentButtons) {
      if (!this.previousButtons.has(btn)) {
        this.justPressedButtons.add(btn);
      }
    }

    for (const btn of this.previousButtons) {
      if (!this.currentButtons.has(btn)) {
        this.justReleasedButtons.add(btn);
      }
    }

    this.previousButtons.clear();
    for (const btn of this.currentButtons) {
      this.previousButtons.add(btn);
    }

    this.delta.set(0, 0);
    this.scrollDelta = 0;
  }

  public isButtonDown(button: MouseButton): boolean {
    return this.currentButtons.has(button);
  }

  public isButtonJustPressed(button: MouseButton): boolean {
    return this.justPressedButtons.has(button);
  }

  public isButtonPressed(button: MouseButton): boolean {
    return this.isButtonJustPressed(button);
  }

  public isButtonJustReleased(button: MouseButton): boolean {
    return this.justReleasedButtons.has(button);
  }
}
