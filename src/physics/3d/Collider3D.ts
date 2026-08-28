/**
 * Collider3D.ts
 * Base 3D collider component for spatial intersection and physics simulation.
 */

import { Component } from '../../core/ecs/Component';
import { Vector3 } from '../../core/math/Vector3';
import { Quaternion } from '../../core/math/Quaternion';
import { BoundingBox } from '../../core/math/BoundingBox';

export enum ColliderType3D {
  SPHERE,
  BOX,
  CAPSULE,
  MESH
}

export abstract class Collider3D implements Component {
  public type: ColliderType3D;
  public offset: Vector3 = new Vector3();
  public isTrigger: boolean = false;
  public collisionLayer: number = 1;
  public collisionMask: number = 0xffffffff;

  constructor(type: ColliderType3D) {
    this.type = type;
  }

  /** Support mapping function for GJK algorithm: returns furthest point on collider in direction d */
  public abstract getSupportPoint(direction: Vector3, position: Vector3, rotation: Quaternion): Vector3;
  public abstract getAABB(position: Vector3, rotation: Quaternion, outBox: BoundingBox): BoundingBox;
}
