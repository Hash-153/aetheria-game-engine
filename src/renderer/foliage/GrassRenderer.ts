/**
 * GrassRenderer.ts & FoliageCluster.ts
 * GPU Instanced Grass Blade Rendering with Dynamic Wind Waves and Player Trample Displacement.
 */

import { Vector3 } from '../../core/math/Vector3';
import { Matrix4 } from '../../core/math/Matrix4';

export class GrassRenderer {
  public bladeCount: number;
  public instanceMatrices: Float32Array;
  public windTime: number = 0;
  public windFrequency: number = 2.0;
  public windStrength: number = 0.3;

  constructor(bladeCount: number = 50000) {
    this.bladeCount = bladeCount;
    this.instanceMatrices = new Float32Array(bladeCount * 16);
  }

  public populateArea(center: Vector3, radius: number): void {
    for (let i = 0; i < this.bladeCount; i++) {
      const r = Math.sqrt(Math.random()) * radius;
      const theta = Math.random() * 2 * Math.PI;
      const x = center.x + r * Math.cos(theta);
      const z = center.z + r * Math.sin(theta);
      const y = center.y;

      const mat = new Matrix4().makeTranslation(x, y, z);
      const rot = new Matrix4().makeRotationY(Math.random() * Math.PI * 2);
      const finalMat = Matrix4.multiply(mat, rot);

      for (let m = 0; m < 16; m++) {
        this.instanceMatrices[i * 16 + m] = finalMat.elements[m];
      }
    }
  }

  public update(deltaTime: number, playerPos: Vector3): void {
    this.windTime += deltaTime * this.windFrequency;
  }
}

export class FoliageCluster {
  public trees: Matrix4[] = [];
  public rocks: Matrix4[] = [];

  public addTree(pos: Vector3, scale: number = 1.0): void {
    const mat = new Matrix4().makeTranslation(pos.x, pos.y, pos.z);
    this.trees.push(mat);
  }

  public addRock(pos: Vector3, scale: number = 1.0): void {
    const mat = new Matrix4().makeTranslation(pos.x, pos.y, pos.z);
    this.rocks.push(mat);
  }
}
