/**
 * BoxCollider2D.ts
 * 2D Box / Rectangle collider shape.
 */

import { Collider2D, ColliderType2D } from './Collider2D';
import { Vector2 } from '../../core/math/Vector2';

export class BoxCollider2D extends Collider2D {
  public width: number;
  public height: number;

  constructor(width: number = 32, height: number = 32, offset: Vector2 = new Vector2()) {
    super(ColliderType2D.BOX);
    this.width = width;
    this.height = height;
    this.offset.copy(offset);
  }

  public get halfWidth(): number {
    return this.width * 0.5;
  }

  public get halfHeight(): number {
    return this.height * 0.5;
  }

  public getVertices(bodyPos: Vector2, bodyRot: number): Vector2[] {
    const hw = this.halfWidth;
    const hh = this.halfHeight;
    const center = bodyPos.clone().add(this.offset.clone().rotate(bodyRot));

    const localCorners = [
      new Vector2(-hw, -hh),
      new Vector2(hw, -hh),
      new Vector2(hw, hh),
      new Vector2(-hw, hh)
    ];

    return localCorners.map(c => c.rotate(bodyRot).add(center));
  }

  public getAABB(bodyPos: Vector2, bodyRot: number, outMin: Vector2, outMax: Vector2): void {
    const verts = this.getVertices(bodyPos, bodyRot);
    outMin.set(Infinity, Infinity);
    outMax.set(-Infinity, -Infinity);

    for (let i = 0; i < 4; i++) {
      const v = verts[i];
      outMin.x = Math.min(outMin.x, v.x);
      outMin.y = Math.min(outMin.y, v.y);
      outMax.x = Math.max(outMax.x, v.x);
      outMax.y = Math.max(outMax.y, v.y);
    }
  }

  public computeInertia(mass: number): number {
    // Moment of inertia for solid box: I = (1/12) * m * (w^2 + h^2)
    return (1.0 / 12.0) * mass * (this.width * this.width + this.height * this.height);
  }
}
