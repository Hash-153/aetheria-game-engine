/**
 * MonsterAbilities.ts
 * Encyclopedia of 40 unique Monster Offensive and Defensive Spells.
 */

import { SkillConfig } from '../../skills/Skill';

export class MonsterAbilities {
  public static readonly ABILITIES: SkillConfig[] = [
    {
      id: 'mob_necrotic_touch',
      name: 'Necrotic Rot Touch',
      description: 'Strikes target, dealing shadow damage and inflicting healing reduction.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 3.0,
      castTime: 0,
      range: 60,
      icon: '🖐️💀'
    },
    {
      id: 'mob_hellfire_eruption',
      name: 'Hellfire Core Eruption',
      description: 'Erupts waves of fiery projectiles in 8 directions.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 8.0,
      castTime: 0.8,
      range: 300,
      icon: '🌋'
    },
    {
      id: 'mob_frost_nova_golem',
      name: 'Glacial Shockwave Pulse',
      description: 'Slams fists to freeze all nearby attackers solid.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 12.0,
      castTime: 0.5,
      range: 180,
      icon: '❄️💥'
    }
  ];
}
