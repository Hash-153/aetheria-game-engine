/**
 * Collider2D.ts
 * Abstract base collider component for 2D physics and collision detection.
 */

import { Component } from '../../core/ecs/Component';
import { Vector2 } from '../../core/math/Vector2';
import { PhysicsMaterial2D } from './PhysicsMaterial2D';

export enum ColliderType2D {
  CIRCLE,
  BOX,
  POLYGON
}

export abstract class Collider2D implements Component {
  public type: ColliderType2D;
  public offset: Vector2 = new Vector2();
  public isTrigger: boolean = false;
  public collisionLayer: number = 1;
  public collisionMask: number = 0xffffffff;
  public material: PhysicsMaterial2D = PhysicsMaterial2D.DEFAULT;

  constructor(type: ColliderType2D) {
    this.type = type;
  }

  public abstract getAABB(bodyPos: Vector2, bodyRot: number, outMin: Vector2, outMax: Vector2): void;
  public abstract computeInertia(mass: number): number;
}
