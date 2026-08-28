/**
 * DamageSystem.ts
 * ECS system processing collisions between Hitboxes and Hurtboxes, applying damage and poise breaks.
 */

import { System } from '../../core/ecs/System';
import { World } from '../../core/ecs/World';
import { Hitbox, Hurtbox } from './Hitbox';
import { CharacterStats } from '../stats/CharacterStats';
import { StatFormulas } from '../stats/StatFormulas';
import { RigidBody2D } from '../../physics/2d/RigidBody2D';
import { Vector2 } from '../../core/math/Vector2';
import { EventBus } from '../../core/events/EventBus';

export class DamageSystem extends System {
  public update(deltaTime: number): void {
    const hitboxQuery = this.world.createQuery({ all: [Hitbox, RigidBody2D] });
    const hurtboxQuery = this.world.createQuery({ all: [Hurtbox, CharacterStats, RigidBody2D] });

    const hitboxes = hitboxQuery.getEntities();
    const hurtboxes = hurtboxQuery.getEntities();

    for (let i = 0; i < hitboxes.length; i++) {
      const hId = hitboxes[i];
      const hitbox = this.world.getComponent(hId, Hitbox);
      const hBody = this.world.getComponent(hId, RigidBody2D);
      if (!hitbox || !hBody) continue;

      hitbox.duration -= deltaTime;
      if (hitbox.duration <= 0) {
        this.world.destroyEntity(hId);
        continue;
      }

      for (let j = 0; j < hurtboxes.length; j++) {
        const tId = hurtboxes[j];
        if (hitbox.ownerId === tId || hitbox.hitEntities.has(tId)) continue;

        const hurtbox = this.world.getComponent(tId, Hurtbox);
        const targetStats = this.world.getComponent(tId, CharacterStats);
        const tBody = this.world.getComponent(tId, RigidBody2D);

        if (!hurtbox || !targetStats || !tBody) continue;
        if (hurtbox.isInvulnerable || targetStats.isDead) continue;

        // AABB overlap test
        const hPos = hBody.position.clone().add(hitbox.offset);
        const tPos = tBody.position.clone().add(hurtbox.offset);

        const dx = Math.abs(hPos.x - tPos.x);
        const dy = Math.abs(hPos.y - tPos.y);

        if (dx < (hitbox.size.x + hurtbox.size.x) * 0.5 && dy < (hitbox.size.y + hurtbox.size.y) * 0.5) {
          // Hit detected!
          hitbox.hitEntities.add(tId);

          const isCrit = Math.random() < 0.15;
          const { damage } = StatFormulas.calculateDamage(hitbox.damage, targetStats.defensePower, isCrit);

          targetStats.takeDamage(damage);

          // Apply poise damage
          targetStats.poise -= hitbox.poiseDamage;
          if (targetStats.poise <= 0) {
            targetStats.isStaggered = true;
            targetStats.staggerTimer = targetStats.staggerDuration;
          }

          // Apply knockback
          const knockbackDir = Vector2.subtract(tBody.position, hBody.position).normalize();
          tBody.applyLinearImpulse(knockbackDir.scale(hitbox.knockbackForce));

          EventBus.global.emit('audio:play_sfx', { name: 'hit' });
        }
      }
    }
  }
}
