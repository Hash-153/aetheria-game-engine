/**
 * Octree.ts
 * 3D Hierarchical Spatial Partitioning Octree.
 * Divides 3D space into 8 octants for fast spatial queries, frustum culling, and point search.
 */

import { Vector3 } from '../math/Vector3';
import { BoundingBox } from '../math/BoundingBox';
import { BoundingSphere } from '../math/BoundingSphere';
import { Ray } from '../math/Ray';

export interface OctreeEntry<T> {
  point: Vector3;
  data: T;
}

export class Octree<T> {
  public box: BoundingBox;
  public maxDepth: number;
  public depth: number;
  public capacity: number;
  public entries: OctreeEntry<T>[] = [];
  public children: Octree<T>[] = [];
  public divided: boolean = false;

  constructor(box: BoundingBox, maxDepth: number = 6, depth: number = 0, capacity: number = 8) {
    this.box = box;
    this.maxDepth = maxDepth;
    this.depth = depth;
    this.capacity = capacity;
  }

  public subdivide(): void {
    const min = this.box.min;
    const max = this.box.max;
    const mid = this.box.getCenter();

    // Create 8 sub-bounding boxes
    const subBoxes = [
      new BoundingBox(new Vector3(min.x, min.y, min.z), new Vector3(mid.x, mid.y, mid.z)),
      new BoundingBox(new Vector3(mid.x, min.y, min.z), new Vector3(max.x, mid.y, mid.z)),
      new BoundingBox(new Vector3(min.x, mid.y, min.z), new Vector3(mid.x, max.y, mid.z)),
      new BoundingBox(new Vector3(mid.x, mid.y, min.z), new Vector3(max.x, max.y, mid.z)),
      new BoundingBox(new Vector3(min.x, min.y, mid.z), new Vector3(mid.x, mid.y, max.z)),
      new BoundingBox(new Vector3(mid.x, min.y, mid.z), new Vector3(max.x, mid.y, max.z)),
      new BoundingBox(new Vector3(min.x, mid.y, mid.z), new Vector3(mid.x, max.y, max.z)),
      new BoundingBox(new Vector3(mid.x, mid.y, mid.z), new Vector3(max.x, max.y, max.z))
    ];

    for (let i = 0; i < 8; i++) {
      this.children.push(new Octree<T>(subBoxes[i], this.maxDepth, this.depth + 1, this.capacity));
    }

    this.divided = true;
  }

  public insert(entry: OctreeEntry<T>): boolean {
    if (!this.box.containsPoint(entry.point)) {
      return false;
    }

    if (this.entries.length < this.capacity || this.depth >= this.maxDepth) {
      this.entries.push(entry);
      return true;
    }

    if (!this.divided) {
      this.subdivide();
      for (const e of this.entries) {
        this.insertIntoChildren(e);
      }
      this.entries.length = 0;
    }

    return this.insertIntoChildren(entry);
  }

  private insertIntoChildren(entry: OctreeEntry<T>): boolean {
    for (let i = 0; i < 8; i++) {
      if (this.children[i].insert(entry)) {
        return true;
      }
    }
    return false;
  }

  public querySphere(sphere: BoundingSphere, found: T[] = []): T[] {
    // Test if sphere intersects node AABB
    const closest = this.box.clampPoint(sphere.center);
    if (closest.distanceToSquared(sphere.center) > sphere.radius * sphere.radius) {
      return found;
    }

    for (let i = 0; i < this.entries.length; i++) {
      if (sphere.containsPoint(this.entries[i].point)) {
        found.push(this.entries[i].data);
      }
    }

    if (this.divided) {
      for (let i = 0; i < 8; i++) {
        this.children[i].querySphere(sphere, found);
      }
    }

    return found;
  }

  public clear(): void {
    this.entries.length = 0;
    this.children.length = 0;
    this.divided = false;
  }
}
