/**
 * PaladinSkillCatalog.ts
 * Deep abilities, talents, and mechanics for Holy, Protection, and Retribution Paladin specs.
 */

import { SkillConfig } from '../../skills/Skill';

export class PaladinSkillCatalog {
  public static readonly RETRIBUTION_SKILLS: SkillConfig[] = [
    {
      id: 'pal_templars_verdict',
      name: "Templar's Verdict",
      description: 'A powerful holy strike that deals 340% Holy damage. Consumes 3 Holy Power.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 0,
      castTime: 0,
      range: 60,
      icon: '✨⚔️'
    },
    {
      id: 'pal_blade_of_justice',
      name: 'Blade of Justice',
      description: 'Pierces an enemy with a blade of light, dealing 160% Physical damage and generating 2 Holy Power.',
      manaCost: 0,
      staminaCost: 20,
      cooldown: 8.0,
      castTime: 0,
      range: 120,
      icon: '🗡️✨'
    },
    {
      id: 'pal_avenging_wrath',
      name: 'Avenging Wrath',
      description: 'Call upon the Light to become an avatar of retribution, increasing damage, healing, and crit by 20% for 20s.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 120.0,
      castTime: 0,
      range: 0,
      icon: '👼'
    }
  ];

  public static readonly HOLY_SKILLS: SkillConfig[] = [
    {
      id: 'pal_holy_shock',
      name: 'Holy Shock',
      description: 'Triggers a burst of light on target, dealing Holy damage to an enemy or healing an ally. Generates 1 Holy Power.',
      manaCost: 16,
      staminaCost: 0,
      cooldown: 7.5,
      castTime: 0,
      range: 400,
      icon: '⚡✨'
    },
    {
      id: 'pal_flash_of_light',
      name: 'Flash of Light',
      description: 'A quick, luminous beam that restores a large amount of health to target ally.',
      manaCost: 22,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.4,
      range: 400,
      icon: '✨'
    },
    {
      id: 'pal_lay_on_hands',
      name: 'Lay on Hands',
      description: 'Heals a friendly target for an amount equal to your maximum health.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 300.0,
      castTime: 0,
      range: 400,
      icon: '🙌'
    }
  ];
}
