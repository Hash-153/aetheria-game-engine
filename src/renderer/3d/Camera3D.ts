/**
 * Camera3D.ts
 * 3D Camera component with Perspective/Orthographic projection, LookAt view matrix, and Frustum culling.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Matrix4 } from '../../core/math/Matrix4';
import { Frustum } from '../../core/math/Frustum';

export class Camera3D {
  public position: Vector3 = new Vector3(0, 5, 10);
  public target: Vector3 = new Vector3(0, 0, 0);
  public up: Vector3 = new Vector3(0, 1, 0);

  public fovY: number = 60 * (Math.PI / 180);
  public aspect: number = 16 / 9;
  public near: number = 0.1;
  public far: number = 1000;

  public viewMatrix = new Matrix4();
  public projectionMatrix = new Matrix4();
  public viewProjectionMatrix = new Matrix4();
  public frustum = new Frustum();

  public updateMatrices(): void {
    this.viewMatrix.lookAt(this.position, this.target, this.up);
    this.projectionMatrix.makePerspective(this.fovY, this.aspect, this.near, this.far);
    this.viewProjectionMatrix.copy(this.projectionMatrix).multiply(this.viewMatrix);
    this.frustum.setFromProjectionMatrix(this.viewProjectionMatrix);
  }
}
