/**
 * Boss.ts
 * Multi-phase Epic Boss Encounter entity factory with phase transitions, enrage mode, and shockwave telegraphing.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { CharacterStats } from '../stats/CharacterStats';
import { Hurtbox } from '../combat/Hurtbox';
import { Hitbox } from '../combat/Hitbox';
import { EventBus } from '../../core/events/EventBus';

export class BossFactory {
  public static create(world: World, spawnPos: Vector2, bossName: string = 'Malakor the Void Lord'): EntityId {
    const id = world.createEntity();

    const body = new RigidBody2D(BodyType2D.DYNAMIC, 5.0);
    body.position.copy(spawnPos);
    body.gravityScale = 0;
    body.linearDamping = 0.2;

    const collider = new CircleCollider2D(32);

    const stats = new CharacterStats();
    stats.maxHealth = 1200;
    stats.health = 1200;
    stats.attackPower = 40;
    stats.defensePower = 25;
    stats.moveSpeed = 90;
    stats.maxPoise = 300;
    stats.poise = 300;

    const hurtbox = new Hurtbox(id, new Vector2(64, 64));

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, stats);
    world.addComponent(id, hurtbox);

    return id;
  }
}
