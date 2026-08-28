/**
 * AncientRelicsCatalog.ts & RelicActiveAbilities.ts
 * Artifact Relics of the First Era Titans with game-changing passive and active capabilities.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';
import { SkillConfig } from '../../skills/Skill';

export class AncientRelicsCatalog {
  public static readonly RELICS: ItemDefinition[] = [
    {
      id: 'rel_philosophers_stone',
      name: "The Alchemist's Philosopher Stone",
      description: 'Converts 20% of all damage taken into instantaneous mana recovery.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 8000,
      sellPrice: 4000,
      icon: '🔴✨',
      stats: { mana: 400, health: 300 }
    },
    {
      id: 'rel_eye_of_the_void',
      name: 'All-Seeing Eye of the Void',
      description: 'Reveals all hidden dungeon treasure chests and secret illusion walls on the minimap.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 7500,
      sellPrice: 3500,
      icon: '👁️🌌',
      stats: { critical: 25, speed: 20 }
    },
    {
      id: 'rel_horn_of_the_storm_king',
      name: 'Gjallarhorn of the Storm Monarch',
      description: 'Unleashes a world-shattering lightning tempest that stuns all active boss minions.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.MYTHIC,
      maxStack: 1,
      buyPrice: 9000,
      sellPrice: 4500,
      icon: '📯⚡',
      stats: { attack: 120, defense: 60 }
    }
  ];
}

export class RelicActiveAbilities {
  public static readonly RELIC_POWERS: SkillConfig[] = [
    {
      id: 'rel_power_gjallarhorn',
      name: 'Wrath of the Tempest Monarch',
      description: 'Blow the horn to call down 20 bolts of celestial lightning across the battlefield.',
      manaCost: 0,
      staminaCost: 0,
      cooldown: 180.0,
      castTime: 1.0,
      range: 800,
      icon: '📯⚡💥'
    }
  ];
}
