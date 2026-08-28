/**
 * WaveFunctionCollapse.ts
 * 2D Tile Constraint Satisfaction Wave Function Collapse (WFC) algorithm.
 * Evaluates lowest entropy cells and propagates adjacency constraints.
 */

export interface WFCTile {
  id: number;
  name: string;
  weight: number;
  allowedNeighbors: {
    up: number[];
    right: number[];
    down: number[];
    left: number[];
  };
}

export class WaveFunctionCollapse {
  public width: number;
  public height: number;
  public tiles: WFCTile[];
  public grid: number[][]; // Collapsed state or -1 if in superposition
  private wave: Set<number>[][]; // Superposition possibilities

  constructor(width: number, height: number, tiles: WFCTile[]) {
    this.width = width;
    this.height = height;
    this.tiles = tiles;
    this.grid = Array.from({ length: height }, () => new Array(width).fill(-1));
    this.wave = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => new Set(tiles.map(t => t.id)))
    );
  }

  public run(): boolean {
    const allTileIds = this.tiles.map(t => t.id);

    // Reset
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        this.grid[y][x] = -1;
        this.wave[y][x] = new Set(allTileIds);
      }
    }

    while (!this.isCollapsed()) {
      const cell = this.findLowestEntropyCell();
      if (!cell) break;

      const [cx, cy] = cell;
      const possibilities = Array.from(this.wave[cy][cx]);
      if (possibilities.length === 0) {
        return false; // Contradiction encountered
      }

      // Pick random choice based on weights
      const chosenTileId = possibilities[Math.floor(Math.random() * possibilities.length)];
      this.wave[cy][cx] = new Set([chosenTileId]);
      this.grid[cy][cx] = chosenTileId;

      this.propagate(cx, cy);
    }

    return true;
  }

  private isCollapsed(): boolean {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.wave[y][x].size > 1) return false;
      }
    }
    return true;
  }

  private findLowestEntropyCell(): [number, number] | null {
    let minEntropy = Infinity;
    let bestCell: [number, number] | null = null;

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const size = this.wave[y][x].size;
        if (size > 1 && size < minEntropy) {
          minEntropy = size;
          bestCell = [x, y];
        }
      }
    }

    return bestCell;
  }

  private propagate(startX: number, startY: number): void {
    const stack: [number, number][] = [[startX, startY]];

    while (stack.length > 0) {
      const [cx, cy] = stack.pop()!;
      const currentPossible = this.wave[cy][cx];

      const dirs = [
        { dx: 0, dy: -1, dir: 'up', opposite: 'down' },
        { dx: 1, dy: 0, dir: 'right', opposite: 'left' },
        { dx: 0, dy: 1, dir: 'down', opposite: 'up' },
        { dx: -1, dy: 0, dir: 'left', opposite: 'right' }
      ] as const;

      for (const { dx, dy, dir } of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || nx >= this.width || ny < 0 || ny >= this.height) continue;

        const neighborWave = this.wave[ny][nx];
        if (neighborWave.size <= 1) continue;

        // Collect all allowed tile IDs in direction
        const allowedInDir = new Set<number>();
        for (const tileId of currentPossible) {
          const tile = this.tiles.find(t => t.id === tileId);
          if (tile) {
            const neighbors = (tile.allowedNeighbors as any)[dir];
            for (const n of neighbors) allowedInDir.add(n);
          }
        }

        // Intersect
        let changed = false;
        for (const nId of Array.from(neighborWave)) {
          if (!allowedInDir.has(nId)) {
            neighborWave.delete(nId);
            changed = true;
          }
        }

        if (changed) {
          stack.push([nx, ny]);
        }
      }
    }
  }
}
