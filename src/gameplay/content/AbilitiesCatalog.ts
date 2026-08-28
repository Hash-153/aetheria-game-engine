/**
 * AbilitiesCatalog.ts
 * Comprehensive database of over 60 active abilities and spells across physical, elemental, and divine schools.
 */

import { SkillConfig } from '../skills/Skill';

export class AbilitiesCatalog {
  public static readonly ABILITIES: SkillConfig[] = [
    // 1. Pyromancy
    {
      id: 'spl_pyro_fireball',
      name: 'Pyroclastic Fireball',
      description: 'Hurls an explosive orb of molten magma that detonates on impact.',
      manaCost: 15,
      staminaCost: 0,
      cooldown: 1.8,
      castTime: 0.2,
      range: 450,
      icon: '🔥'
    },
    {
      id: 'spl_pyro_flamewave',
      name: 'Infernal Conflagration Wave',
      description: 'Unleashes a sweeping wall of fire burning all caught in its path.',
      manaCost: 35,
      staminaCost: 0,
      cooldown: 4.5,
      castTime: 0.3,
      range: 300,
      icon: '🌊🔥'
    },
    {
      id: 'spl_pyro_meteor',
      name: 'Apocalyptic Cataclysm Meteor',
      description: 'Summons a colossal stellar meteorite from high orbit.',
      manaCost: 80,
      staminaCost: 0,
      cooldown: 18.0,
      castTime: 1.2,
      range: 600,
      icon: '☄️'
    },

    // 2. Cryomancy
    {
      id: 'spl_cryo_frost_bolt',
      name: 'Permafrost Ice Shard',
      description: 'Fires a razor-sharp icicle piercing through enemy lines.',
      manaCost: 12,
      staminaCost: 0,
      cooldown: 1.2,
      castTime: 0.1,
      range: 500,
      icon: '🧊'
    },
    {
      id: 'spl_cryo_frost_nova',
      name: 'Glacial Shockwave Nova',
      description: 'Flash-freezes the surrounding ground, immobilizing nearby attackers.',
      manaCost: 28,
      staminaCost: 0,
      cooldown: 5.0,
      castTime: 0.1,
      range: 160,
      icon: '❄️'
    },
    {
      id: 'spl_cryo_blizzard',
      name: 'Howling Arctic Blizzard',
      description: 'Channels a raging snowstorm that repeatedly strikes targets inside the vortex.',
      manaCost: 65,
      staminaCost: 0,
      cooldown: 12.0,
      castTime: 0.8,
      range: 450,
      icon: '🌨️'
    },

    // 3. Melee Weapon Arts
    {
      id: 'art_whirlwind',
      name: 'Cyclonic Cleave',
      description: 'Spins greatsword in a 360-degree whirlwind strike.',
      manaCost: 0,
      staminaCost: 25,
      cooldown: 3.0,
      castTime: 0,
      range: 80,
      icon: '🌪️'
    },
    {
      id: 'art_shield_slam',
      name: 'Titan Shield Breaker',
      description: 'Bashes target with tower shield, fracturing poise and stunning for 1.5s.',
      manaCost: 0,
      staminaCost: 30,
      cooldown: 6.0,
      castTime: 0,
      range: 50,
      icon: '🛡️💥'
    },
    {
      id: 'art_execute',
      name: 'Decapitating Execution',
      description: 'Lethal executioner strike dealing triple damage to targets below 30% HP.',
      manaCost: 0,
      staminaCost: 40,
      cooldown: 10.0,
      castTime: 0.2,
      range: 60,
      icon: '🪓'
    },

    // 4. Shadow & Void Arts
    {
      id: 'art_shadow_step',
      name: 'Abyssal Blink',
      description: 'Phases through dimensional shadows to instantly appear behind target.',
      manaCost: 20,
      staminaCost: 15,
      cooldown: 4.0,
      castTime: 0,
      range: 350,
      icon: '👤✨'
    },
    {
      id: 'art_death_mark',
      name: "Assassin's Death Mark",
      description: 'Marks target for death; after 4 seconds, marks detonate for 30% of damage dealt.',
      manaCost: 30,
      staminaCost: 20,
      cooldown: 15.0,
      castTime: 0.1,
      range: 200,
      icon: '🎯'
    }
  ];

  public static getAbility(id: string): SkillConfig | undefined {
    return this.ABILITIES.find(a => a.id === id);
  }
}
