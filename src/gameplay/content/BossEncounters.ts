/**
 * BossEncounters.ts
 * Boss battle scripts with phase mechanics, bullet-hell spiral patterns, telegraph zones, and enrage timers.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { RigidBody2D, BodyType2D } from '../../physics/2d/RigidBody2D';
import { Hitbox } from '../combat/Hitbox';
import { DamageType } from '../combat/DamageType';
import { CharacterStats } from '../stats/CharacterStats';
import { EventBus } from '../../core/events/EventBus';

export enum BossPhase {
  PHASE_1_CASTER = 1,
  PHASE_2_SUMMONING = 2,
  PHASE_3_ENRAGED = 3
}

export class BossEncounterController {
  public bossEntityId: EntityId;
  public phase: BossPhase = BossPhase.PHASE_1_CASTER;
  public patternTimer: number = 0;
  public enrageTimer: number = 180; // 3 minute enrage limit

  constructor(bossEntityId: EntityId) {
    this.bossEntityId = bossEntityId;
  }

  public update(world: World, deltaTime: number, playerPos: Vector2): void {
    const bossBody = world.getComponent(this.bossEntityId, RigidBody2D);
    const bossStats = world.getComponent(this.bossEntityId, CharacterStats);

    if (!bossBody || !bossStats || bossStats.isDead) return;

    this.enrageTimer -= deltaTime;
    this.patternTimer += deltaTime;

    const hpRatio = bossStats.health / bossStats.maxHealth;

    // Phase Transitions
    if (hpRatio < 0.35 && this.phase !== BossPhase.PHASE_3_ENRAGED) {
      this.phase = BossPhase.PHASE_3_ENRAGED;
      bossStats.attackPower *= 1.5;
      bossStats.moveSpeed *= 1.4;
      EventBus.global.emit('boss:phase_change', { phase: 3, name: 'ENRAGE: Primordial Nova' });
    } else if (hpRatio < 0.7 && this.phase === BossPhase.PHASE_1_CASTER) {
      this.phase = BossPhase.PHASE_2_SUMMONING;
      EventBus.global.emit('boss:phase_change', { phase: 2, name: 'Minion Horde Summon' });
    }

    // Execute Attacks Based on Phase
    if (this.phase === BossPhase.PHASE_1_CASTER) {
      if (this.patternTimer >= 2.0) {
        this.patternTimer = 0;
        this.fireSpiralOrbs(world, bossBody.position, 8);
      }
    } else if (this.phase === BossPhase.PHASE_2_SUMMONING) {
      if (this.patternTimer >= 1.5) {
        this.patternTimer = 0;
        this.fireSpiralOrbs(world, bossBody.position, 12);
      }
    } else if (this.phase === BossPhase.PHASE_3_ENRAGED) {
      if (this.patternTimer >= 0.8) {
        this.patternTimer = 0;
        this.fireSpiralOrbs(world, bossBody.position, 16);
      }
    }
  }

  private fireSpiralOrbs(world: World, centerPos: Vector2, count: number): void {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Date.now() * 0.002;
      const dir = new Vector2(Math.cos(angle), Math.sin(angle));

      const projId = world.createEntity();
      const body = new RigidBody2D(BodyType2D.DYNAMIC, 0.1);
      body.position.copy(centerPos).add(dir.clone().scale(25));
      body.linearVelocity.copy(dir).scale(180);
      body.gravityScale = 0;

      const hitbox = new Hitbox(this.bossEntityId, 30, 4.0);
      hitbox.damageType = DamageType.VOID;
      hitbox.poiseDamage = 20;

      world.addComponent(projId, body);
      world.addComponent(projId, hitbox);
    }

    EventBus.global.emit('audio:play_sfx', { name: 'laser' });
  }
}
