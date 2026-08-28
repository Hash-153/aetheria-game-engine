/**
 * MageSkillCatalog.ts
 * Deep abilities, talents, and mechanics for Fire, Frost, and Arcane Mage specs.
 */

import { SkillConfig } from '../../skills/Skill';

export class MageSkillCatalog {
  public static readonly FIRE_SKILLS: SkillConfig[] = [
    {
      id: 'mag_pyroblast',
      name: 'Pyroblast',
      description: 'Hurls an immense fiery boulder that causes immense fire damage and applies a heavy burning DoT.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 0,
      castTime: 2.0,
      range: 500,
      icon: '🔥'
    },
    {
      id: 'mag_combustion',
      name: 'Combustion',
      description: 'Engulfs you in flames for 10s, granting 100% Critical Strike Chance and doubling fire haste.',
      manaCost: 20,
      staminaCost: 0,
      cooldown: 90.0,
      castTime: 0,
      range: 0,
      icon: '💥🔥'
    },
    {
      id: 'mag_scorch',
      name: 'Scorch',
      description: 'Scorches an enemy for minor fire damage. Castable while moving.',
      manaCost: 8,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.0,
      range: 450,
      icon: '✨🔥'
    }
  ];

  public static readonly FROST_SKILLS: SkillConfig[] = [
    {
      id: 'mag_flurry',
      name: 'Flurry',
      description: 'Unleashes a flurry of 3 glacial ice shards that snare target by 70% and apply Winter’s Chill.',
      manaCost: 20,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.2,
      range: 500,
      icon: '❄️'
    },
    {
      id: 'mag_ice_lance',
      name: 'Ice Lance',
      description: 'Quickly flings a shard of ice dealing triple damage to frozen targets.',
      manaCost: 10,
      staminaCost: 0,
      cooldown: 0,
      castTime: 0,
      range: 500,
      icon: '🧊'
    },
    {
      id: 'mag_ice_block',
      name: 'Ice Block',
      description: 'Encases you in a block of ice, protecting you from all physical attacks and spells for 10s.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 180.0,
      castTime: 0,
      range: 0,
      icon: '🧊🛡️'
    }
  ];

  public static readonly ARCANE_SKILLS: SkillConfig[] = [
    {
      id: 'mag_arcane_blast',
      name: 'Arcane Blast',
      description: 'Blasts target with raw arcane energy. Generates an Arcane Charge, increasing damage by 60% and mana cost by 100%.',
      manaCost: 15,
      staminaCost: 0,
      cooldown: 0,
      castTime: 1.5,
      range: 500,
      icon: '🔮'
    },
    {
      id: 'mag_arcane_barrage',
      name: 'Arcane Barrage',
      description: 'Launches bolts of arcane power at target, consuming all Arcane Charges to strike up to 4 nearby targets.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 3.0,
      castTime: 0,
      range: 500,
      icon: '✨'
    },
    {
      id: 'mag_evocation',
      name: 'Evocation',
      description: 'Channels high-frequency astral mana, restoring 100% of maximum mana pool over 4s.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 120.0,
      castTime: 4.0,
      range: 0,
      icon: '🌀'
    }
  ];
}
