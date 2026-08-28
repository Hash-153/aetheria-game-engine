/**
 * SkillDefinitions.ts
 * Implementations of core character abilities (Fireball, FrostNova, Whirlwind, Blink).
 */

import { Skill } from './Skill';
import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { Hitbox } from '../combat/Hitbox';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { DamageType } from '../combat/DamageType';
import { EventBus } from '../../core/events/EventBus';

export class FireballSkill extends Skill {
  constructor() {
    super({
      id: 'skill_fireball',
      name: 'Pyroclastic Fireball',
      description: 'Hurls a fiery orb that explodes on impact dealing AoE Fire damage.',
      manaCost: 15,
      staminaCost: 0,
      cooldown: 2.0,
      castTime: 0.1,
      range: 400,
      icon: '🔥'
    });
  }

  public execute(world: World, casterId: EntityId, targetPos: Vector2): boolean {
    const casterBody = world.getComponent(casterId, RigidBody2D);
    if (!casterBody) return false;

    // Spawn projectile entity
    const projId = world.createEntity();
    const dir = Vector2.subtract(targetPos, casterBody.position).normalize();

    const body = new RigidBody2D(BodyType2D.DYNAMIC, 0.1);
    body.position.copy(casterBody.position).add(dir.clone().scale(20));
    body.linearVelocity.copy(dir).scale(350);
    body.gravityScale = 0;

    const collider = new CircleCollider2D(8);
    collider.isTrigger = true;

    const hitbox = new Hitbox(casterId, 45, 2.0);
    hitbox.damageType = DamageType.FIRE;
    hitbox.poiseDamage = 35;
    hitbox.knockbackForce = 250;

    world.addComponent(projId, body);
    world.addComponent(projId, collider);
    world.addComponent(projId, hitbox);

    EventBus.global.emit('audio:play_sfx', { name: 'spell' });
    return true;
  }
}

export class WhirlwindSkill extends Skill {
  constructor() {
    super({
      id: 'skill_whirlwind',
      name: 'Whirlwind Slash',
      description: 'Spins weapon 360 degrees, striking all nearby enemies in melee range.',
      manaCost: 0,
      staminaCost: 30,
      cooldown: 3.5,
      castTime: 0,
      range: 80,
      icon: '🌪️'
    });
  }

  public execute(world: World, casterId: EntityId, targetPos: Vector2): boolean {
    const casterBody = world.getComponent(casterId, RigidBody2D);
    if (!casterBody) return false;

    const aoeId = world.createEntity();
    const body = new RigidBody2D(BodyType2D.KINEMATIC, 1.0);
    body.position.copy(casterBody.position);

    const hitbox = new Hitbox(casterId, 60, 0.3);
    hitbox.size.set(100, 100);
    hitbox.damageType = DamageType.PHYSICAL;
    hitbox.poiseDamage = 60;
    hitbox.knockbackForce = 350;

    world.addComponent(aoeId, body);
    world.addComponent(aoeId, hitbox);

    EventBus.global.emit('audio:play_sfx', { name: 'laser' });
    return true;
  }
}

export class FrostNovaSkill extends Skill {
  constructor() {
    super({
      id: 'skill_frost_nova',
      name: 'Frost Nova',
      description: 'Freezes the ground around caster, dealing Ice damage and slowing enemies.',
      manaCost: 25,
      staminaCost: 0,
      cooldown: 5.0,
      castTime: 0.1,
      range: 120,
      icon: '❄️'
    });
  }

  public execute(world: World, casterId: EntityId, targetPos: Vector2): boolean {
    const casterBody = world.getComponent(casterId, RigidBody2D);
    if (!casterBody) return false;

    const novaId = world.createEntity();
    const body = new RigidBody2D(BodyType2D.KINEMATIC, 1.0);
    body.position.copy(casterBody.position);

    const hitbox = new Hitbox(casterId, 30, 0.4);
    hitbox.size.set(160, 160);
    hitbox.damageType = DamageType.ICE;
    hitbox.poiseDamage = 40;

    world.addComponent(novaId, body);
    world.addComponent(novaId, hitbox);

    EventBus.global.emit('audio:play_sfx', { name: 'spell' });
    return true;
  }
}
