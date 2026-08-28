/**
 * Camera2D.ts
 * 2D Camera controller with position, zoom, rotation, viewport bounds, and smooth target tracking.
 */

import { Vector2 } from '../../core/math/Vector2';
import { Matrix3 } from '../../core/math/Matrix3';

export class Camera2D {
  public position: Vector2 = new Vector2();
  public zoom: number = 1.0;
  public rotation: number = 0; // In radians
  public viewportWidth: number;
  public viewportHeight: number;

  public target: Vector2 | null = null;
  public followDamping: number = 0.1;
  public deadzone: Vector2 = new Vector2(30, 30);

  private viewMatrix = new Matrix3();
  private invViewMatrix = new Matrix3();

  constructor(viewportWidth: number = 1280, viewportHeight: number = 720) {
    this.viewportWidth = viewportWidth;
    this.viewportHeight = viewportHeight;
    this.updateMatrices();
  }

  public update(deltaTime: number): void {
    if (this.target) {
      const dx = this.target.x - this.position.x;
      const dy = this.target.y - this.position.y;

      let moveX = 0;
      let moveY = 0;

      if (Math.abs(dx) > this.deadzone.x) {
        moveX = (dx - Math.sign(dx) * this.deadzone.x) * this.followDamping;
      }
      if (Math.abs(dy) > this.deadzone.y) {
        moveY = (dy - Math.sign(dy) * this.deadzone.y) * this.followDamping;
      }

      this.position.x += moveX;
      this.position.y += moveY;
    }

    this.updateMatrices();
  }

  public updateMatrices(): void {
    const halfW = this.viewportWidth * 0.5;
    const halfH = this.viewportHeight * 0.5;

    // View Transform: Translate(-pos) -> Rotate(-rot) -> Scale(zoom) -> Translate(viewportCenter)
    this.viewMatrix.makeTransform(
      halfW,
      halfH,
      -this.rotation,
      this.zoom,
      this.zoom
    );

    const posMat = new Matrix3().makeTranslation(-this.position.x, -this.position.y);
    this.viewMatrix.multiply(posMat);

    this.invViewMatrix.copy(this.viewMatrix).invert();
  }

  /** Converts screen pixels to world coordinates */
  public screenToWorld(screenPos: Vector2, out: Vector2 = new Vector2()): Vector2 {
    return this.invViewMatrix.transformPoint2D(screenPos, out);
  }

  /** Converts world coordinates to screen pixels */
  public worldToScreen(worldPos: Vector2, out: Vector2 = new Vector2()): Vector2 {
    return this.viewMatrix.transformPoint2D(worldPos, out);
  }

  public getViewMatrix(): Matrix3 {
    return this.viewMatrix;
  }
}
