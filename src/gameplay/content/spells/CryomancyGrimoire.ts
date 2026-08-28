/**
 * CryomancyGrimoire.ts
 * Encyclopedia of 25 Cryomancy Spells, Glacial Invocations, and Arctic Wards.
 */

import { SkillConfig } from '../../skills/Skill';

export class CryomancyGrimoire {
  public static readonly SPELLS: SkillConfig[] = [
    {
      id: 'cryo_ice_shard',
      name: 'Glacial Ice Shard',
      description: 'Launches a piercing icicle that slows target movement by 30% for 3s.',
      manaCost: 10,
      staminaCost: 0,
      cooldown: 0.6,
      castTime: 0.1,
      range: 450,
      icon: '🧊'
    },
    {
      id: 'cryo_frost_nova',
      name: 'Sub-Zero Frost Nova',
      description: 'Emits an instant freezing ring around caster, immobilizing all enemies for 2.5s.',
      manaCost: 28,
      staminaCost: 0,
      cooldown: 6.0,
      castTime: 0,
      range: 160,
      icon: '❄️'
    },
    {
      id: 'cryo_ice_barrier',
      name: 'Permafrost Crystal Barrier',
      description: 'Conjures a shield of solid ice absorbing damage equal to 40% maximum health.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 20.0,
      castTime: 0.2,
      range: 0,
      icon: '🛡️❄️'
    },
    {
      id: 'cryo_blizzard',
      name: 'Howling Arctic Blizzard',
      description: 'Summons a raging blizzard for 6s, striking enemies inside with falling ice hail.',
      manaCost: 60,
      staminaCost: 0,
      cooldown: 15.0,
      castTime: 0.8,
      range: 500,
      icon: '🌨️'
    },
    {
      id: 'cryo_absolute_zero',
      name: 'Absolute Zero Flash',
      description: 'Drops temperature to absolute zero in a wide area, shattering all frozen enemies.',
      manaCost: 85,
      staminaCost: 0,
      cooldown: 40.0,
      castTime: 1.2,
      range: 400,
      icon: '🥶'
    }
  ];
}
