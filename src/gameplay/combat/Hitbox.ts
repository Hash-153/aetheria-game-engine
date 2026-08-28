/**
 * Hitbox.ts & Hurtbox.ts
 * Combat interaction volumes for dealing and receiving damage.
 */

import { Component } from '../../core/ecs/Component';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { DamageType } from './DamageType';

export class Hitbox implements Component {
  public ownerId: EntityId;
  public size: Vector2 = new Vector2(30, 30);
  public offset: Vector2 = new Vector2(25, 0);
  public damage: number = 20;
  public damageType: DamageType = DamageType.PHYSICAL;
  public poiseDamage: number = 25;
  public knockbackForce: number = 200;
  public duration: number = 0.2;
  public hitEntities = new Set<EntityId>();

  constructor(ownerId: EntityId, damage: number = 20, duration: number = 0.2) {
    this.ownerId = ownerId;
    this.damage = damage;
    this.duration = duration;
  }
}

export class Hurtbox implements Component {
  public ownerId: EntityId;
  public size: Vector2 = new Vector2(32, 48);
  public offset: Vector2 = new Vector2(0, 0);
  public isInvulnerable: boolean = false;

  constructor(ownerId: EntityId, size: Vector2 = new Vector2(32, 48)) {
    this.ownerId = ownerId;
    this.size.copy(size);
  }
}
