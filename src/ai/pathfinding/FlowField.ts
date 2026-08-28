/**
 * FlowField.ts
 * Vector Flow Field navigation for steering crowds and large swarms of units.
 * Computes Cost Field -> Dijkstra Integration Field -> 2D Normalized Velocity Flow Field.
 */

import { Vector2 } from '../../core/math/Vector2';

export class FlowField {
  public width: number;
  public height: number;
  public integrationField: number[][];
  public flowVectors: Vector2[][];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.integrationField = Array.from({ length: height }, () => new Array(width).fill(65535));
    this.flowVectors = Array.from({ length: height }, () => Array.from({ length: width }, () => new Vector2(0, 0)));
  }

  public generate(grid: number[][], targetX: number, targetY: number): void {
    // 1. Initialize integration field with infinity (65535)
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        this.integrationField[y][x] = 65535;
      }
    }

    if (targetX < 0 || targetX >= this.width || targetY < 0 || targetY >= this.height) return;
    if (grid[targetY][targetX] === 1) return;

    this.integrationField[targetY][targetX] = 0;
    const queue: [number, number][] = [[targetX, targetY]];

    const neighbors = [
      { dx: 0, dy: -1, cost: 1 },
      { dx: 0, dy: 1, cost: 1 },
      { dx: -1, dy: 0, cost: 1 },
      { dx: 1, dy: 0, cost: 1 },
      { dx: -1, dy: -1, cost: 1.4 },
      { dx: 1, dy: -1, cost: 1.4 },
      { dx: -1, dy: 1, cost: 1.4 },
      { dx: 1, dy: 1, cost: 1.4 }
    ];

    // 2. Breadth-first / Dijkstra flood fill
    while (queue.length > 0) {
      const [cx, cy] = queue.shift()!;
      const currentCost = this.integrationField[cy][cx];

      for (let i = 0; i < neighbors.length; i++) {
        const nx = cx + neighbors[i].dx;
        const ny = cy + neighbors[i].dy;

        if (nx < 0 || nx >= this.width || ny < 0 || ny >= this.height) continue;
        if (grid[ny][nx] === 1) continue; // Wall

        const newCost = currentCost + neighbors[i].cost;
        if (newCost < this.integrationField[ny][nx]) {
          this.integrationField[ny][nx] = newCost;
          queue.push([nx, ny]);
        }
      }
    }

    // 3. Calculate directional flow vectors pointing towards lowest integration cost neighbor
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (grid[y][x] === 1) {
          this.flowVectors[y][x].set(0, 0);
          continue;
        }

        let lowestCost = this.integrationField[y][x];
        let bestDx = 0;
        let bestDy = 0;

        for (let i = 0; i < neighbors.length; i++) {
          const nx = x + neighbors[i].dx;
          const ny = y + neighbors[i].dy;

          if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height) {
            const cost = this.integrationField[ny][nx];
            if (cost < lowestCost) {
              lowestCost = cost;
              bestDx = neighbors[i].dx;
              bestDy = neighbors[i].dy;
            }
          }
        }

        this.flowVectors[y][x].set(bestDx, bestDy).normalize();
      }
    }
  }

  public sampleFlow(x: number, y: number): Vector2 {
    const gx = Math.floor(x);
    const gy = Math.floor(y);
    if (gx < 0 || gx >= this.width || gy < 0 || gy >= this.height) {
      return Vector2.ZERO as Vector2;
    }
    return this.flowVectors[gy][gx];
  }
}
