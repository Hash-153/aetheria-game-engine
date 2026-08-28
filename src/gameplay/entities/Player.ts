/**
 * Player.ts
 * Player Entity Factory configuring all combat, stats, physics, inventory, and skills components.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { CircleCollider2D } from '../../physics/2d/CircleCollider2D';
import { CharacterStats } from '../stats/CharacterStats';
import { ExperienceSystem } from '../stats/ExperienceSystem';
import { SpellCaster } from '../skills/SpellCaster';
import { Inventory } from '../inventory/Inventory';
import { Equipment } from '../inventory/Equipment';
import { QuestManager } from '../quest/QuestManager';
import { ComboCounter } from '../combat/ComboCounter';
import { Hurtbox } from '../combat/Hurtbox';
import { StatusEffectManager } from '../combat/StatusEffects';
import { FireballSkill, WhirlwindSkill, FrostNovaSkill } from '../skills/SkillDefinitions';

export class PlayerFactory {
  public static create(world: World, spawnPos: Vector2): EntityId {
    const id = world.createEntity();

    // 1. Physics & Collision
    const body = new RigidBody2D(BodyType2D.DYNAMIC, 1.0);
    body.position.copy(spawnPos);
    body.gravityScale = 0; // Top-down Action-RPG
    body.linearDamping = 0.15;

    const collider = new CircleCollider2D(14);

    // 2. Stats & Progression
    const stats = new CharacterStats();
    stats.maxHealth = 150;
    stats.health = 150;
    stats.maxMana = 80;
    stats.mana = 80;
    stats.attackPower = 25;
    stats.defensePower = 10;
    stats.moveSpeed = 180;

    const exp = new ExperienceSystem();

    // 3. Combat & Skills
    const caster = new SpellCaster();
    caster.equipSkill(0, new FireballSkill());
    caster.equipSkill(1, new WhirlwindSkill());
    caster.equipSkill(2, new FrostNovaSkill());

    const combo = new ComboCounter();
    const hurtbox = new Hurtbox(id, new Vector2(28, 28));
    const statusEffects = new StatusEffectManager();

    // 4. Inventory & Quests
    const inventory = new Inventory(32);
    inventory.gold = 100;
    const equipment = new Equipment();
    const questManager = new QuestManager();

    world.addComponent(id, body);
    world.addComponent(id, collider);
    world.addComponent(id, stats);
    world.addComponent(id, exp);
    world.addComponent(id, caster);
    world.addComponent(id, combo);
    world.addComponent(id, hurtbox);
    world.addComponent(id, statusEffects);
    world.addComponent(id, inventory);
    world.addComponent(id, equipment);
    world.addComponent(id, questManager);

    return id;
  }
}
