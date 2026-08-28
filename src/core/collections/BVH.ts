/**
 * BVH.ts
 * Bounding Volume Hierarchy (BVH) for accelerated 3D raycasting and collision queries.
 * Built using Surface Area Heuristic (SAH) approximation.
 */

import { BoundingBox } from '../math/BoundingBox';
import { Ray } from '../math/Ray';
import { Vector3 } from '../math/Vector3';

export interface BVHPrimitive {
  box: BoundingBox;
  id: number;
}

export interface BVHRayHit {
  primitiveId: number;
  distance: number;
  point: Vector3;
}

export class BVHNode {
  public box: BoundingBox = new BoundingBox();
  public left?: BVHNode;
  public right?: BVHNode;
  public primitives: BVHPrimitive[] = [];

  public isLeaf(): boolean {
    return !this.left && !this.right;
  }
}

export class BVH {
  public root: BVHNode | null = null;
  public maxLeafSize: number;

  constructor(maxLeafSize: number = 4) {
    this.maxLeafSize = maxLeafSize;
  }

  public build(primitives: BVHPrimitive[]): void {
    if (primitives.length === 0) {
      this.root = null;
      return;
    }
    this.root = this.buildRecursive(primitives);
  }

  private buildRecursive(primitives: BVHPrimitive[]): BVHNode {
    const node = new BVHNode();

    // Compute bounding box for this node
    for (const prim of primitives) {
      node.box.union(prim.box);
    }

    if (primitives.length <= this.maxLeafSize) {
      node.primitives = primitives.slice();
      return node;
    }

    // Split along the longest axis
    const size = node.box.getSize();
    let axis: 'x' | 'y' | 'z' = 'x';
    if (size.y > size.x && size.y > size.z) axis = 'y';
    else if (size.z > size.x && size.z > size.y) axis = 'z';

    // Sort primitives along chosen axis center
    primitives.sort((a, b) => {
      const ca = a.box.getCenter()[axis];
      const cb = b.box.getCenter()[axis];
      return ca - cb;
    });

    const mid = Math.floor(primitives.length / 2);
    const leftPrims = primitives.slice(0, mid);
    const rightPrims = primitives.slice(mid);

    node.left = this.buildRecursive(leftPrims);
    node.right = this.buildRecursive(rightPrims);

    return node;
  }

  public raycast(ray: Ray): BVHRayHit | null {
    if (!this.root) return null;
    return this.raycastRecursive(this.root, ray);
  }

  private raycastRecursive(node: BVHNode, ray: Ray): BVHRayHit | null {
    const boxHit = ray.intersectBox(node.box);
    if (boxHit === null) return null;

    if (node.isLeaf()) {
      let closestHit: BVHRayHit | null = null;
      let minDistance = Infinity;

      for (const prim of node.primitives) {
        const d = ray.intersectBox(prim.box);
        if (d !== null && d < minDistance) {
          minDistance = d;
          closestHit = {
            primitiveId: prim.id,
            distance: d,
            point: ray.at(d)
          };
        }
      }
      return closestHit;
    }

    const leftHit = node.left ? this.raycastRecursive(node.left, ray) : null;
    const rightHit = node.right ? this.raycastRecursive(node.right, ray) : null;

    if (!leftHit) return rightHit;
    if (!rightHit) return leftHit;

    return leftHit.distance < rightHit.distance ? leftHit : rightHit;
  }
}
