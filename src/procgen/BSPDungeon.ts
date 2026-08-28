/**
 * BSPDungeon.ts
 * Binary Space Partitioning (BSP) Dungeon Generator with room placement and corridor connections.
 */

import { MathUtils } from '../core/math/MathUtils';

export interface RoomRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

class BSPNode {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public left: BSPNode | null = null;
  public right: BSPNode | null = null;
  public room: RoomRect | null = null;

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  public split(minSize: number = 8): boolean {
    if (this.left || this.right) return false; // Already split

    let splitHorizontal = Math.random() > 0.5;
    if (this.width > this.height && this.width / this.height >= 1.25) {
      splitHorizontal = false;
    } else if (this.height > this.width && this.height / this.width >= 1.25) {
      splitHorizontal = true;
    }

    const max = (splitHorizontal ? this.height : this.width) - minSize;
    if (max <= minSize) return false; // Too small to split

    const splitPos = MathUtils.randomInt(minSize, max);

    if (splitHorizontal) {
      this.left = new BSPNode(this.x, this.y, this.width, splitPos);
      this.right = new BSPNode(this.x, this.y + splitPos, this.width, this.height - splitPos);
    } else {
      this.left = new BSPNode(this.x, this.y, splitPos, this.height);
      this.right = new BSPNode(this.x + splitPos, this.y, this.width - splitPos, this.height);
    }

    return true;
  }

  public createRooms(rooms: RoomRect[], minRoomSize: number = 6): void {
    if (this.left || this.right) {
      if (this.left) this.left.createRooms(rooms, minRoomSize);
      if (this.right) this.right.createRooms(rooms, minRoomSize);
    } else {
      // Leaf node: create room with padding
      const roomW = MathUtils.randomInt(minRoomSize, this.width - 2);
      const roomH = MathUtils.randomInt(minRoomSize, this.height - 2);
      const roomX = MathUtils.randomInt(this.x + 1, this.x + this.width - roomW - 1);
      const roomY = MathUtils.randomInt(this.y + 1, this.y + this.height - roomH - 1);

      this.room = { x: roomX, y: roomY, width: roomW, height: roomH };
      rooms.push(this.room);
    }
  }
}

export class BSPDungeon {
  public width: number;
  public height: number;
  public grid: number[][];
  public rooms: RoomRect[] = [];

  constructor(width: number = 64, height: number = 64) {
    this.width = width;
    this.height = height;
    this.grid = Array.from({ length: height }, () => new Array(width).fill(1));
  }

  public generate(maxSplits: number = 4): number[][] {
    this.rooms.length = 0;
    this.grid = Array.from({ length: this.height }, () => new Array(this.width).fill(1));

    const root = new BSPNode(0, 0, this.width, this.height);
    const nodes: BSPNode[] = [root];

    for (let i = 0; i < maxSplits; i++) {
      const len = nodes.length;
      for (let j = 0; j < len; j++) {
        const node = nodes[j];
        if (!node.left && !node.right) {
          if (node.split()) {
            nodes.push(node.left!);
            nodes.push(node.right!);
          }
        }
      }
    }

    root.createRooms(this.rooms);

    // Carve rooms into grid
    for (const r of this.rooms) {
      for (let y = r.y; y < r.y + r.height; y++) {
        for (let x = r.x; x < r.x + r.width; x++) {
          this.grid[y][x] = 0;
        }
      }
    }

    // Connect adjacent rooms with corridors
    for (let i = 0; i < this.rooms.length - 1; i++) {
      const r1 = this.rooms[i];
      const r2 = this.rooms[i + 1];

      const cx1 = Math.floor(r1.x + r1.width / 2);
      const cy1 = Math.floor(r1.y + r1.height / 2);
      const cx2 = Math.floor(r2.x + r2.width / 2);
      const cy2 = Math.floor(r2.y + r2.height / 2);

      this.carveCorridor(cx1, cy1, cx2, cy2);
    }

    return this.grid;
  }

  private carveCorridor(x1: number, y1: number, x2: number, y2: number): void {
    let x = x1;
    let y = y1;

    while (x !== x2) {
      this.grid[y][x] = 0;
      x += x < x2 ? 1 : -1;
    }
    while (y !== y2) {
      this.grid[y][x] = 0;
      y += y < y2 ? 1 : -1;
    }
  }
}
