/**
 * WarriorSkillCatalog.ts
 * Deep abilities, talents, and mechanics for Arms, Fury, and Protection Warrior specs.
 */

import { SkillConfig } from '../../skills/Skill';

export class WarriorSkillCatalog {
  public static readonly ARMS_SKILLS: SkillConfig[] = [
    {
      id: 'war_mortal_strike',
      name: 'Mortal Strike',
      description: 'A vicious strike that deals 220% weapon damage and reduces target healing by 50% for 6s.',
      manaCost: 0,
      staminaCost: 30,
      cooldown: 5.0,
      castTime: 0,
      range: 60,
      icon: '⚔️'
    },
    {
      id: 'war_colossus_smash',
      name: 'Colossus Smash',
      description: 'Smashes enemy armor, causing all attacks to bypass 70% of physical defense for 10s.',
      manaCost: 0,
      staminaCost: 20,
      cooldown: 20.0,
      castTime: 0,
      range: 60,
      icon: '💥'
    },
    {
      id: 'war_bladestorm',
      name: 'Bladestorm',
      description: 'Become an unstoppable storm of destructive force, striking all nearby enemies every 0.5s for 6s.',
      manaCost: 0,
      staminaCost: 40,
      cooldown: 45.0,
      castTime: 0,
      range: 120,
      icon: '🌪️'
    },
    {
      id: 'war_overpower',
      name: 'Overpower',
      description: 'Overpower the enemy, cannot be dodged, blocked, or parried. Increases next Mortal Strike damage by 20%.',
      manaCost: 0,
      staminaCost: 15,
      cooldown: 8.0,
      castTime: 0,
      range: 60,
      icon: '🗡️'
    }
  ];

  public static readonly FURY_SKILLS: SkillConfig[] = [
    {
      id: 'war_bloodthirst',
      name: 'Bloodthirst',
      description: 'Attack target in a blood frenzy, dealing 140% damage and restoring 4% maximum health.',
      manaCost: 0,
      staminaCost: 20,
      cooldown: 4.0,
      castTime: 0,
      range: 60,
      icon: '🩸'
    },
    {
      id: 'war_rampage',
      name: 'Rampage',
      description: 'Enrages you and unleashes a series of 4 brutal strikes dealing 320% total physical damage.',
      manaCost: 0,
      staminaCost: 80,
      cooldown: 0,
      castTime: 0,
      range: 60,
      icon: '🪓'
    },
    {
      id: 'war_raging_blow',
      name: 'Raging Blow',
      description: 'A mighty blow with both weapons generating 12 Rage and striking target twice.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 6.0,
      castTime: 0,
      range: 60,
      icon: '⚡🪓'
    }
  ];

  public static readonly PROTECTION_SKILLS: SkillConfig[] = [
    {
      id: 'war_shield_slam',
      name: 'Shield Slam',
      description: 'Slams target with shield, dealing heavy damage based on armor defense and generating high threat.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 6.0,
      castTime: 0,
      range: 50,
      icon: '🛡️'
    },
    {
      id: 'war_shield_block',
      name: 'Shield Block',
      description: 'Raise your shield, blocking 100% of incoming physical melee attacks for 6s.',
      manaCost: 0,
      staminaCost: 30,
      cooldown: 12.0,
      castTime: 0,
      range: 0,
      icon: '🛡️✨'
    },
    {
      id: 'war_avatar',
      name: 'Avatar of the Mountain',
      description: 'Transform into a colossal stone titan for 20s, gaining 20% damage and removing all movement impairs.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 90.0,
      castTime: 0,
      range: 0,
      icon: '🗿'
    }
  ];
}
