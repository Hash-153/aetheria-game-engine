/**
 * QuadTree.ts
 * 2D Hierarchical Spatial Partitioning QuadTree with recursive subdivision,
 * boundary intersection, point containment, and range queries.
 */

import { Vector2 } from '../math/Vector2';

export interface QuadRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface QuadEntry<T> {
  point: Vector2;
  data: T;
}

export class QuadTree<T> {
  public boundary: QuadRect;
  public capacity: number;
  public entries: QuadEntry<T>[] = [];
  public divided: boolean = false;

  public northWest?: QuadTree<T>;
  public northEast?: QuadTree<T>;
  public southWest?: QuadTree<T>;
  public southEast?: QuadTree<T>;

  constructor(boundary: QuadRect, capacity: number = 8) {
    this.boundary = boundary;
    this.capacity = capacity;
  }

  public containsPoint(rect: QuadRect, p: Vector2): boolean {
    return (
      p.x >= rect.x &&
      p.x <= rect.x + rect.width &&
      p.y >= rect.y &&
      p.y <= rect.y + rect.height
    );
  }

  public intersects(r1: QuadRect, r2: QuadRect): boolean {
    return !(
      r2.x > r1.x + r1.width ||
      r2.x + r2.width < r1.x ||
      r2.y > r1.y + r1.height ||
      r2.y + r2.height < r1.y
    );
  }

  public subdivide(): void {
    const x = this.boundary.x;
    const y = this.boundary.y;
    const w = this.boundary.width * 0.5;
    const h = this.boundary.height * 0.5;

    this.northWest = new QuadTree<T>({ x: x, y: y, width: w, height: h }, this.capacity);
    this.northEast = new QuadTree<T>({ x: x + w, y: y, width: w, height: h }, this.capacity);
    this.southWest = new QuadTree<T>({ x: x, y: y + h, width: w, height: h }, this.capacity);
    this.southEast = new QuadTree<T>({ x: x + w, y: y + h, width: w, height: h }, this.capacity);

    this.divided = true;
  }

  public insert(entry: QuadEntry<T>): boolean {
    if (!this.containsPoint(this.boundary, entry.point)) {
      return false;
    }

    if (this.entries.length < this.capacity && !this.divided) {
      this.entries.push(entry);
      return true;
    }

    if (!this.divided) {
      this.subdivide();
      // Redistribute existing entries into children
      for (const e of this.entries) {
        this.insertIntoChildren(e);
      }
      this.entries.length = 0;
    }

    return this.insertIntoChildren(entry);
  }

  private insertIntoChildren(entry: QuadEntry<T>): boolean {
    return (
      this.northWest!.insert(entry) ||
      this.northEast!.insert(entry) ||
      this.southWest!.insert(entry) ||
      this.southEast!.insert(entry)
    );
  }

  public queryRange(range: QuadRect, found: T[] = []): T[] {
    if (!this.intersects(this.boundary, range)) {
      return found;
    }

    for (let i = 0; i < this.entries.length; i++) {
      if (this.containsPoint(range, this.entries[i].point)) {
        found.push(this.entries[i].data);
      }
    }

    if (this.divided) {
      this.northWest!.queryRange(range, found);
      this.northEast!.queryRange(range, found);
      this.southWest!.queryRange(range, found);
      this.southEast!.queryRange(range, found);
    }

    return found;
  }

  public clear(): void {
    this.entries.length = 0;
    this.divided = false;
    this.northWest = undefined;
    this.northEast = undefined;
    this.southWest = undefined;
    this.southEast = undefined;
  }
}
