/**
 * InfluenceMap.ts
 * 2D Spatial Influence Map with diffusion and exponential decay.
 * Used for tactical AI spatial reasoning (e.g. Threat Map, Friendly Control Map, Vulnerability Map).
 */

import { Vector2 } from '../../core/math/Vector2';

export class InfluenceMap {
  public width: number;
  public height: number;
  public cellSize: number;
  public grid: Float32Array;
  private buffer: Float32Array;

  public decayRate: number = 0.95;
  public momentum: number = 0.8;

  constructor(width: number, height: number, cellSize: number = 32) {
    this.width = width;
    this.height = height;
    this.cellSize = cellSize;
    this.grid = new Float32Array(width * height);
    this.buffer = new Float32Array(width * height);
  }

  public setInfluence(gridX: number, gridY: number, value: number): void {
    if (gridX >= 0 && gridX < this.width && gridY >= 0 && gridY < this.height) {
      this.grid[gridY * this.width + gridX] = value;
    }
  }

  public addInfluence(gridX: number, gridY: number, value: number): void {
    if (gridX >= 0 && gridX < this.width && gridY >= 0 && gridY < this.height) {
      this.grid[gridY * this.width + gridX] += value;
    }
  }

  public addInfluenceWorld(worldPos: Vector2, value: number, radius: number = 1): void {
    const gx = Math.floor(worldPos.x / this.cellSize);
    const gy = Math.floor(worldPos.y / this.cellSize);

    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= radius) {
          const falloff = 1.0 - dist / (radius + 0.001);
          this.addInfluence(gx + dx, gy + dy, value * falloff);
        }
      }
    }
  }

  public sampleWorld(worldPos: Vector2): number {
    const gx = Math.floor(worldPos.x / this.cellSize);
    const gy = Math.floor(worldPos.y / this.cellSize);
    if (gx >= 0 && gx < this.width && gy >= 0 && gy < this.height) {
      return this.grid[gy * this.width + gx];
    }
    return 0;
  }

  /** Diffuses influence to neighboring cells and decays existing values */
  public update(): void {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const idx = y * this.width + x;
        let sum = this.grid[idx] * 4;
        let neighbors = 4;

        if (x > 0) { sum += this.grid[idx - 1]; neighbors++; }
        if (x < this.width - 1) { sum += this.grid[idx + 1]; neighbors++; }
        if (y > 0) { sum += this.grid[idx - this.width]; neighbors++; }
        if (y < this.height - 1) { sum += this.grid[idx + this.width]; neighbors++; }

        const diffused = (sum / neighbors) * this.decayRate;
        this.buffer[idx] = this.grid[idx] * this.momentum + diffused * (1 - this.momentum);
      }
    }

    this.grid.set(this.buffer);
  }

  public clear(): void {
    this.grid.fill(0);
    this.buffer.fill(0);
  }
}
