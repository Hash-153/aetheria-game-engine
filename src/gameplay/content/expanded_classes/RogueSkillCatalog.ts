/**
 * RogueSkillCatalog.ts
 * Deep abilities, talents, and mechanics for Assassination, Outlaw, and Subtlety Rogue specs.
 */

import { SkillConfig } from '../../skills/Skill';

export class RogueSkillCatalog {
  public static readonly ASSASSINATION_SKILLS: SkillConfig[] = [
    {
      id: 'rog_mutilate',
      name: 'Mutilate',
      description: 'Attack with both weapons, dealing 200% physical damage and applying deadly poison.',
      manaCost: 0,
      staminaCost: 45,
      cooldown: 0,
      castTime: 0,
      range: 50,
      icon: '🗡️'
    },
    {
      id: 'rog_envenom',
      name: 'Envenom',
      description: 'Finishing move that drives poisoned blades deep, causing instant Poison damage based on combo points.',
      manaCost: 0,
      staminaCost: 35,
      cooldown: 0,
      castTime: 0,
      range: 50,
      icon: '🧪🗡️'
    },
    {
      id: 'rog_garrote',
      name: 'Garrote',
      description: 'Silences the enemy for 3s and inflicts heavy Bleed damage over 18s. Generates 1 Combo Point.',
      manaCost: 0,
      staminaCost: 30,
      cooldown: 6.0,
      castTime: 0,
      range: 50,
      icon: '🩸'
    }
  ];

  public static readonly SUBTLETY_SKILLS: SkillConfig[] = [
    {
      id: 'rog_shadowstrike',
      name: 'Shadowstrike',
      description: 'Strike through the shadows to teleport behind the target and deal 280% weapon damage.',
      manaCost: 0,
      staminaCost: 40,
      cooldown: 0,
      castTime: 0,
      range: 300,
      icon: '👤🗡️'
    },
    {
      id: 'rog_eviscerate',
      name: 'Eviscerate',
      description: 'Finishing move that disembowels target, dealing massive physical damage per combo point.',
      manaCost: 0,
      staminaCost: 35,
      cooldown: 0,
      castTime: 0,
      range: 50,
      icon: '💥🗡️'
    },
    {
      id: 'rog_shadow_dance',
      name: 'Shadow Dance',
      description: 'Allows use of all Stealth abilities and grants the combat benefits of Stealth for 8s.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 60.0,
      castTime: 0,
      range: 0,
      icon: '🕺'
    }
  ];
}
