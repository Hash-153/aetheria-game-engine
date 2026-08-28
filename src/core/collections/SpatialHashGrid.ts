/**
 * SpatialHashGrid.ts
 * 2D Spatial Hash Grid for high-performance dynamic broadphase collision detection and neighbor queries.
 * Provides constant-time O(1) insertion, removal, and range queries.
 */

import { Vector2 } from '../math/Vector2';

export interface SpatialItem2D<T> {
  id: T;
  x: number;
  y: number;
  radius: number;
}

export class SpatialHashGrid<T> {
  private cellSize: number;
  private invCellSize: number;
  private cells = new Map<string, SpatialItem2D<T>[]>();
  private itemMap = new Map<T, { item: SpatialItem2D<T>; cellKeys: string[] }>();

  constructor(cellSize: number = 64) {
    this.cellSize = cellSize;
    this.invCellSize = 1.0 / cellSize;
  }

  private hashCoords(cx: number, cy: number): string {
    return `${cx},${cy}`;
  }

  private getCellKeys(x: number, y: number, radius: number): string[] {
    const minX = Math.floor((x - radius) * this.invCellSize);
    const maxX = Math.floor((x + radius) * this.invCellSize);
    const minY = Math.floor((y - radius) * this.invCellSize);
    const maxY = Math.floor((y + radius) * this.invCellSize);

    const keys: string[] = [];
    for (let cy = minY; cy <= maxY; cy++) {
      for (let cx = minX; cx <= maxX; cx++) {
        keys.push(this.hashCoords(cx, cy));
      }
    }
    return keys;
  }

  public insert(item: SpatialItem2D<T>): void {
    this.remove(item.id);

    const keys = this.getCellKeys(item.x, item.y, item.radius);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      let cell = this.cells.get(key);
      if (!cell) {
        cell = [];
        this.cells.set(key, cell);
      }
      cell.push(item);
    }

    this.itemMap.set(item.id, { item, cellKeys: keys });
  }

  public update(id: T, x: number, y: number, radius?: number): void {
    const entry = this.itemMap.get(id);
    if (!entry) return;

    entry.item.x = x;
    entry.item.y = y;
    if (radius !== undefined) entry.item.radius = radius;

    this.insert(entry.item);
  }

  public remove(id: T): boolean {
    const entry = this.itemMap.get(id);
    if (!entry) return false;

    for (let i = 0; i < entry.cellKeys.length; i++) {
      const cell = this.cells.get(entry.cellKeys[i]);
      if (cell) {
        const idx = cell.findIndex(it => it.id === id);
        if (idx !== -1) {
          cell.splice(idx, 1);
        }
        if (cell.length === 0) {
          this.cells.delete(entry.cellKeys[i]);
        }
      }
    }

    this.itemMap.delete(id);
    return true;
  }

  /** Queries all items within radius of point (x, y) */
  public queryRadius(x: number, y: number, radius: number): T[] {
    const keys = this.getCellKeys(x, y, radius);
    const results: T[] = [];
    const visited = new Set<T>();
    const radiusSq = radius * radius;

    for (let i = 0; i < keys.length; i++) {
      const cell = this.cells.get(keys[i]);
      if (!cell) continue;

      for (let j = 0; j < cell.length; j++) {
        const item = cell[j];
        if (visited.has(item.id)) continue;
        visited.add(item.id);

        const dx = item.x - x;
        const dy = item.y - y;
        const maxDist = radius + item.radius;

        if (dx * dx + dy * dy <= maxDist * maxDist) {
          results.push(item.id);
        }
      }
    }

    return results;
  }

  public clear(): void {
    this.cells.clear();
    this.itemMap.clear();
  }

  public get count(): number {
    return this.itemMap.size;
  }
}
