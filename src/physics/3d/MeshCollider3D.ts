/**
 * MeshCollider3D.ts
 * Convex/Concave 3D Triangle Mesh collider backed by Bounding Volume Hierarchy (BVH).
 */

import { Collider3D, ColliderType3D } from './Collider3D';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { BoundingBox } from '../../core/math/BoundingBox';
import { BVH, BVHPrimitive } from '../../core/collections/BVH';

export class MeshCollider3D extends Collider3D {
  public vertices: Vector3[];
  public indices: Uint32Array;
  public bvh: BVH;

  constructor(vertices: Vector3[], indices: Uint32Array, offset: Vector3 = new Vector3()) {
    super(ColliderType3D.MESH);
    this.vertices = vertices;
    this.indices = indices;
    this.offset.copy(offset);
    this.bvh = new BVH();

    this.buildBVH();
  }

  private buildBVH(): void {
    const primitives: BVHPrimitive[] = [];
    const triCount = Math.floor(this.indices.length / 3);

    for (let i = 0; i < triCount; i++) {
      const i0 = this.indices[i * 3];
      const i1 = this.indices[i * 3 + 1];
      const i2 = this.indices[i * 3 + 2];

      const box = new BoundingBox().setFromPoints([
        this.vertices[i0],
        this.vertices[i1],
        this.vertices[i2]
      ]);

      primitives.push({ id: i, box });
    }

    this.bvh.build(primitives);
  }

  public getSupportPoint(direction: Vector3, position: Vector3, rotation: Quaternion): Vector3 {
    let maxDot = -Infinity;
    let bestPoint = this.vertices[0] || new Vector3();

    const invRot = rotation.clone().invert();
    const localDir = invRot.rotateVector3(direction);

    for (let i = 0; i < this.vertices.length; i++) {
      const v = this.vertices[i];
      const dot = v.dot(localDir);
      if (dot > maxDot) {
        maxDot = dot;
        bestPoint = v;
      }
    }

    return rotation.rotateVector3(bestPoint.clone().add(this.offset)).add(position);
  }

  public getAABB(position: Vector3, rotation: Quaternion, outBox: BoundingBox): BoundingBox {
    outBox.makeEmpty();
    for (let i = 0; i < this.vertices.length; i++) {
      const worldVert = rotation.rotateVector3(this.vertices[i].clone().add(this.offset)).add(position);
      outBox.expandByPoint(worldVert);
    }
    return outBox;
  }
}
