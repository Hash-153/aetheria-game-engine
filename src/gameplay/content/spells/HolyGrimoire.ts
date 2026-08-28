/**
 * HolyGrimoire.ts
 * Celestial Incantations of Radiant Light, Divine Healing, and Protection.
 */

import { SkillConfig } from '../../skills/Skill';

export class HolyGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'holy_smite',
      name: 'Radiant Holy Smite',
      description: 'Calls down a beam of pure celestial light dealing heavy Holy damage, dealing double against Undead.',
      manaCost: 15,
      staminaCost: 0,
      cooldown: 1.0,
      castTime: 0.2,
      range: 450,
      icon: '✨'
    },
    {
      id: 'holy_divine_heal',
      name: 'Grace of the Seraph',
      description: 'Restores a massive portion of health to target ally and purges negative status effects.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 4.0,
      castTime: 1.0,
      range: 400,
      icon: '💖'
    },
    {
      id: 'holy_sanctuary_aura',
      name: 'Sanctified Aura of Peace',
      description: 'Consecrates the ground in a 300 unit radius, healing allies and damaging undead fiends.',
      manaCost: 50,
      staminaCost: 0,
      cooldown: 25.0,
      castTime: 0.4,
      range: 300,
      icon: '🕊️'
    }
  ];
}
