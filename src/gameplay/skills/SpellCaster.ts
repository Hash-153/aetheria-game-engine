/**
 * SpellCaster.ts
 * ECS component managing active ability loadout, cooldown timers, and casting state.
 */

import { Component } from '../../core/ecs/Component';
import { Skill } from './Skill';
import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';
import { CharacterStats } from '../stats/CharacterStats';

export class SpellCaster implements Component {
  public equippedSkills: (Skill | null)[] = [null, null, null, null];
  public cooldowns: Map<string, number> = new Map();

  public equipSkill(slot: number, skill: Skill): void {
    if (slot >= 0 && slot < 4) {
      this.equippedSkills[slot] = skill;
    }
  }

  public castSkill(slot: number, world: World, casterId: EntityId, targetPos: Vector2): boolean {
    const skill = this.equippedSkills[slot];
    if (!skill) return false;

    // Check cooldown
    const currentCd = this.cooldowns.get(skill.config.id) || 0;
    if (currentCd > 0) return false;

    // Check mana / stamina
    const stats = world.getComponent(casterId, CharacterStats);
    if (stats) {
      if (stats.mana < skill.config.manaCost || stats.stamina < skill.config.staminaCost) {
        return false;
      }
      stats.mana -= skill.config.manaCost;
      stats.stamina -= skill.config.staminaCost;
    }

    const success = skill.execute(world, casterId, targetPos);
    if (success) {
      this.cooldowns.set(skill.config.id, skill.config.cooldown);
    }
    return success;
  }

  public update(deltaTime: number): void {
    for (const [id, cd] of this.cooldowns) {
      if (cd > 0) {
        const nextCd = Math.max(0, cd - deltaTime);
        this.cooldowns.set(id, nextCd);
      }
    }
  }

  public getCooldownPercent(skillId: string, maxCooldown: number): number {
    const cd = this.cooldowns.get(skillId) || 0;
    if (maxCooldown <= 0) return 0;
    return cd / maxCooldown;
  }
}
