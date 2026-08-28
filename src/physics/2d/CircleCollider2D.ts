/**
 * CircleCollider2D.ts
 * 2D Circle collider shape.
 */

import { Collider2D, ColliderType2D } from './Collider2D';
import { Vector2 } from '../../core/math/Vector2';

export class CircleCollider2D extends Collider2D {
  public radius: number;

  constructor(radius: number = 16, offset: Vector2 = new Vector2()) {
    super(ColliderType2D.CIRCLE);
    this.radius = radius;
    this.offset.copy(offset);
  }

  public getCenter(bodyPos: Vector2, bodyRot: number): Vector2 {
    return bodyPos.clone().add(this.offset.clone().rotate(bodyRot));
  }

  public getAABB(bodyPos: Vector2, bodyRot: number, outMin: Vector2, outMax: Vector2): void {
    const center = this.getCenter(bodyPos, bodyRot);
    outMin.set(center.x - this.radius, center.y - this.radius);
    outMax.set(center.x + this.radius, center.y + this.radius);
  }

  public computeInertia(mass: number): number {
    // Moment of inertia for solid circle: I = (1/2) * m * r^2
    return 0.5 * mass * this.radius * this.radius;
  }
}
