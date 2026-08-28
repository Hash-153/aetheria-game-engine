/**
 * PyromancyGrimoire.ts
 * Encyclopedia of 25 Pyromancy Spells, Magma Invocations, and Solar Incantations.
 */

import { SkillConfig } from '../../skills/Skill';

export class PyromancyGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'pyro_cinder_spark',
      name: 'Cinder Spark',
      description: 'Fires a rapid spark of elemental fire that ignites target.',
      manaCost: 8,
      staminaCost: 0,
      cooldown: 0.5,
      castTime: 0.1,
      range: 400,
      icon: '🔥'
    },
    {
      id: 'pyro_fireball',
      name: 'Pyroclastic Fireball',
      description: 'Hurls an explosive orb of molten magma that detonates on impact.',
      manaCost: 18,
      staminaCost: 0,
      cooldown: 2.0,
      castTime: 0.3,
      range: 450,
      icon: '☄️'
    },
    {
      id: 'pyro_fire_breath',
      name: "Dragon's Fire Breath",
      description: 'Channels a continuous 60-degree cone of intense dragonflame for 3s.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 6.0,
      castTime: 0,
      range: 200,
      icon: '🐲🔥'
    },
    {
      id: 'pyro_flame_pillar',
      name: 'Pillar of Flame',
      description: 'Summons an erupting column of fire beneath target area after a 0.5s delay.',
      manaCost: 40,
      staminaCost: 0,
      cooldown: 8.0,
      castTime: 0.4,
      range: 400,
      icon: '🌋'
    },
    {
      id: 'pyro_combustion_wave',
      name: 'Combustion Shockwave',
      description: 'Detonates all active burns on nearby enemies, dealing 200% remaining burn damage instantly.',
      manaCost: 25,
      staminaCost: 0,
      cooldown: 10.0,
      castTime: 0,
      range: 250,
      icon: '💥'
    },
    {
      id: 'pyro_molten_armor',
      name: 'Molten Obsidian Armor',
      description: 'Hardens skin into volcanic basalt, reflecting 30% of melee damage as fire for 15s.',
      manaCost: 30,
      staminaCost: 0,
      cooldown: 30.0,
      castTime: 0.2,
      range: 0,
      icon: '🛡️🔥'
    },
    {
      id: 'pyro_meteor_strike',
      name: 'Cataclysmic Meteor Strike',
      description: 'Calls down a colossal meteor that obliterates the target area with pure celestial magma.',
      manaCost: 90,
      staminaCost: 0,
      cooldown: 45.0,
      castTime: 1.5,
      range: 600,
      icon: '☄️💥'
    }
  ];
}
