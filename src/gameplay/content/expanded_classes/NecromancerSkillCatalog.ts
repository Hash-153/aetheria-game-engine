/**
 * NecromancerSkillCatalog.ts
 * Deep abilities, talents, and mechanics for Blood, Bone, and Plague Necromancer specs.
 */

import { SkillConfig } from '../../skills/Skill';

export class NecromancerSkillCatalog {
  public static readonly BONE_SKILLS: SkillConfig[] = [
    {
      id: 'nec_bone_spear',
      name: 'Bone Spear',
      description: 'Conjures a piercing spear of solid bone from the ground, piercing all enemies in a line.',
      manaCost: 25,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.2,
      range: 500,
      icon: '🦴'
    },
    {
      id: 'nec_bone_storm',
      name: 'Bone Storm',
      description: 'A swirling gale of bone fragments surrounds you and your golem, dealing physical damage to enemies over 10s.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 60.0,
      castTime: 0,
      range: 150,
      icon: '🌪️🦴'
    },
    {
      id: 'nec_bone_prison',
      name: 'Bone Prison',
      description: 'Entombs the target in a ring of calcified bones with high health for 6s.',
      manaCost: 30,
      staminaCost: 0,
      cooldown: 18.0,
      castTime: 0,
      range: 350,
      icon: '🏛️'
    }
  ];

  public static readonly PLAGUE_SKILLS: SkillConfig[] = [
    {
      id: 'nec_corpse_explosion',
      name: 'Corpse Explosion',
      description: 'Detonates target corpse, dealing 150% physical and poison damage to all surrounding enemies.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 0,
      castTime: 0,
      range: 400,
      icon: '💥💀'
    },
    {
      id: 'nec_blight',
      name: 'Defiling Blight',
      description: 'Unleashes concentrated blight that leaves a defiled pool, dealing dark shadow damage over 6s.',
      manaCost: 25,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.0,
      range: 450,
      icon: '☣️'
    },
    {
      id: 'nec_army_of_the_dead',
      name: 'Army of the Dead',
      description: 'Call forth the legions of the buried: raises 10 volatile skeleton warriors that charge and self-detonate.',
      manaCost: 50,
      staminaCost: 0,
      cooldown: 90.0,
      castTime: 1.5,
      range: 300,
      icon: '💀⚔️'
    }
  ];
}
