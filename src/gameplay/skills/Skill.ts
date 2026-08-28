/**
 * Skill.ts
 * Ability definition with resource cost, cooldown, range, and execution callbacks.
 */

import { World } from '../../core/ecs/World';
import { EntityId } from '../../core/ecs/Entity';
import { Vector2 } from '../../core/math/Vector2';

export interface SkillConfig {
  id: string;
  name: string;
  description: string;
  manaCost: number;
  staminaCost: number;
  cooldown: number; // In seconds
  castTime: number;
  range: number;
  icon: string;
}

export abstract class Skill {
  public config: SkillConfig;

  constructor(config: SkillConfig) {
    this.config = config;
  }

  public abstract execute(world: World, casterId: EntityId, targetPos: Vector2): boolean;
}
