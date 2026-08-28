/**
 * PolygonCollider2D.ts
 * Convex 2D Polygon Collider with counterclockwise vertex winding.
 */

import { Collider2D, ColliderType2D } from './Collider2D';
import { Vector2 } from '../../core/math/Vector2';

export class PolygonCollider2D extends Collider2D {
  public localVertices: Vector2[];

  constructor(localVertices: Vector2[], offset: Vector2 = new Vector2()) {
    super(ColliderType2D.POLYGON);
    this.localVertices = localVertices.map(v => v.clone());
    this.offset.copy(offset);
  }

  public getTransformedVertices(bodyPos: Vector2, bodyRot: number): Vector2[] {
    const center = bodyPos.clone().add(this.offset.clone().rotate(bodyRot));
    return this.localVertices.map(v => v.clone().rotate(bodyRot).add(center));
  }

  public getAABB(bodyPos: Vector2, bodyRot: number, outMin: Vector2, outMax: Vector2): void {
    const verts = this.getTransformedVertices(bodyPos, bodyRot);
    outMin.set(Infinity, Infinity);
    outMax.set(-Infinity, -Infinity);

    for (let i = 0; i < verts.length; i++) {
      const v = verts[i];
      outMin.x = Math.min(outMin.x, v.x);
      outMin.y = Math.min(outMin.y, v.y);
      outMax.x = Math.max(outMax.x, v.x);
      outMax.y = Math.max(outMax.y, v.y);
    }
  }

  public computeInertia(mass: number): number {
    let numerator = 0;
    let denominator = 0;

    for (let i = 0; i < this.localVertices.length; i++) {
      const j = (i + 1) % this.localVertices.length;
      const p1 = this.localVertices[i];
      const p2 = this.localVertices[j];

      const cross = Math.abs(p1.cross(p2));
      numerator += cross * (p1.dot(p1) + p1.dot(p2) + p2.dot(p2));
      denominator += cross;
    }

    if (denominator === 0) return 1;
    return (mass / 6.0) * (numerator / denominator);
  }
}
