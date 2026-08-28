/**
 * CellularAutomata.ts
 * Procedural Cave Generator using 4-5 Rule Cellular Automata with island culling and tunnel linking.
 */

import { MathUtils } from '../core/math/MathUtils';

export class CellularAutomata {
  public width: number;
  public height: number;
  public fillProbability: number;
  public grid: number[][];

  constructor(width: number = 60, height: number = 40, fillProbability: number = 0.45) {
    this.width = width;
    this.height = height;
    this.fillProbability = fillProbability;
    this.grid = Array.from({ length: height }, () => new Array(width).fill(1));
  }

  public generate(iterations: number = 5, seed?: number): number[][] {
    const rng = seed !== undefined ? MathUtils.createSeededPRNG(seed) : Math.random;

    // 1. Initial random distribution
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (x === 0 || x === this.width - 1 || y === 0 || y === this.height - 1) {
          this.grid[y][x] = 1; // Border walls
        } else {
          this.grid[y][x] = rng() < this.fillProbability ? 1 : 0;
        }
      }
    }

    // 2. Simulation smoothing iterations
    for (let i = 0; i < iterations; i++) {
      this.step();
    }

    // 3. Ensure connectivity between cave rooms
    this.ensureConnectivity();

    return this.grid;
  }

  private step(): void {
    const nextGrid = Array.from({ length: this.height }, () => new Array(this.width).fill(1));

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (x === 0 || x === this.width - 1 || y === 0 || y === this.height - 1) {
          nextGrid[y][x] = 1;
          continue;
        }

        const wallCount = this.countSurroundingWalls(x, y);
        if (wallCount > 4) {
          nextGrid[y][x] = 1;
        } else if (wallCount < 4) {
          nextGrid[y][x] = 0;
        } else {
          nextGrid[y][x] = this.grid[y][x];
        }
      }
    }

    this.grid = nextGrid;
  }

  private countSurroundingWalls(gridX: number, gridY: number): number {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = gridX + dx;
        const ny = gridY + dy;
        if (nx < 0 || nx >= this.width || ny < 0 || ny >= this.height) {
          count++;
        } else if (this.grid[ny][nx] === 1) {
          count++;
        }
      }
    }
    return count;
  }

  private ensureConnectivity(): void {
    const visited = Array.from({ length: this.height }, () => new Array(this.width).fill(false));
    const rooms: Array<Array<[number, number]>> = [];

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.grid[y][x] === 0 && !visited[y][x]) {
          const room: Array<[number, number]> = [];
          const queue: Array<[number, number]> = [[x, y]];
          visited[y][x] = true;

          while (queue.length > 0) {
            const [cx, cy] = queue.shift()!;
            room.push([cx, cy]);

            const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
            for (const [dx, dy] of dirs) {
              const nx = cx + dx;
              const ny = cy + dy;
              if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height) {
                if (this.grid[ny][nx] === 0 && !visited[ny][nx]) {
                  visited[ny][nx] = true;
                  queue.push([nx, ny]);
                }
              }
            }
          }

          if (room.length > 10) {
            rooms.push(room);
          } else {
            // Fill tiny unreachable holes
            for (const [rx, ry] of room) {
              this.grid[ry][rx] = 1;
            }
          }
        }
      }
    }

    // Connect separate rooms with tunnels
    for (let i = 0; i < rooms.length - 1; i++) {
      const roomA = rooms[i];
      const roomB = rooms[i + 1];
      const ptA = roomA[Math.floor(roomA.length / 2)];
      const ptB = roomB[Math.floor(roomB.length / 2)];

      this.carveTunnel(ptA[0], ptA[1], ptB[0], ptB[1]);
    }
  }

  private carveTunnel(x0: number, y0: number, x1: number, y1: number): void {
    let x = x0;
    let y = y0;

    while (x !== x1) {
      this.grid[y][x] = 0;
      if (y + 1 < this.height - 1) this.grid[y + 1][x] = 0;
      x += x < x1 ? 1 : -1;
    }
    while (y !== y1) {
      this.grid[y][x] = 0;
      if (x + 1 < this.width - 1) this.grid[y][x + 1] = 0;
      y += y < y1 ? 1 : -1;
    }
  }
}
