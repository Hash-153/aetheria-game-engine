/**
 * NecromancyGrimoire.ts
 * Dark Invocations of Bone, Blood, Soul Stealing, and Plagues.
 */

import { SkillConfig } from '../../skills/Skill';

export class NecromancyGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'necro_life_drain',
      name: 'Vampiric Soul Siphon',
      description: 'Drains life essence from target, healing caster for 100% of damage inflicted.',
      manaCost: 20,
      staminaCost: 0,
      cooldown: 2.0,
      castTime: 0,
      range: 400,
      icon: '🩸'
    },
    {
      id: 'necro_raise_skeleton',
      name: 'Raise Skeletal Minion',
      description: 'Animates a fallen foe or bone shard into a loyal skeleton warrior.',
      manaCost: 30,
      staminaCost: 0,
      cooldown: 5.0,
      castTime: 0.5,
      range: 200,
      icon: '💀'
    },
    {
      id: 'necro_curse_of_frailty',
      name: 'Curse of Frailty',
      description: 'Afflicts enemies in an area, increasing all physical and magic damage they take by 25%.',
      manaCost: 25,
      staminaCost: 0,
      cooldown: 8.0,
      castTime: 0,
      range: 450,
      icon: '🔮💀'
    },
    {
      id: 'necro_death_and_decay',
      name: 'Death and Decay',
      description: 'Corrupts the earth with necrotic plague, dealing continuous shadow damage to all standing within.',
      manaCost: 55,
      staminaCost: 0,
      cooldown: 20.0,
      castTime: 0.5,
      range: 450,
      icon: '☣️'
    }
  ];
}
