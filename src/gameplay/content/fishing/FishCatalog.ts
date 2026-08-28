/**
 * FishCatalog.ts & BaitAndLuresCatalog.ts
 * Comprehensive Marine Species, Depth Layer Catch Conditions, and Specialized Lure Modifiers.
 */

import { ItemRarity } from '../../../procgen/LootTableGenerator';

export interface FishSpecies {
  id: string;
  name: string;
  rarity: ItemRarity;
  minDepth: number;
  maxDepth: number;
  timeOfDay: 'ANY' | 'DAY' | 'NIGHT';
  requiredBaitId?: string;
  baseWeightKg: number;
  goldValue: number;
}

export class FishCatalog {
  public static readonly SPECIES: FishSpecies[] = [
    {
      id: 'fish_golden_koi',
      name: 'Imperial Golden Koi',
      rarity: ItemRarity.RARE,
      minDepth: 2,
      maxDepth: 10,
      timeOfDay: 'DAY',
      requiredBaitId: 'bait_spark_beetle',
      baseWeightKg: 4.5,
      goldValue: 120
    },
    {
      id: 'fish_abyssal_angler',
      name: 'Abyssal Bioluminescent Angler',
      rarity: ItemRarity.EPIC,
      minDepth: 50,
      maxDepth: 120,
      timeOfDay: 'NIGHT',
      requiredBaitId: 'bait_glowing_maggot',
      baseWeightKg: 18.0,
      goldValue: 350
    },
    {
      id: 'fish_leviathan_scale_trout',
      name: 'Prismatic Leviathan Trout',
      rarity: ItemRarity.LEGENDARY,
      minDepth: 80,
      maxDepth: 200,
      timeOfDay: 'ANY',
      requiredBaitId: 'bait_starlight_lure',
      baseWeightKg: 42.0,
      goldValue: 900
    }
  ];
}

export interface BaitDefinition {
  id: string;
  name: string;
  biteRateBonusPct: number;
  attractedRarity: ItemRarity;
}

export class BaitAndLuresCatalog {
  public static readonly BAITS: BaitDefinition[] = [
    { id: 'bait_spark_beetle', name: 'Spark Beetle Grub', biteRateBonusPct: 0.35, attractedRarity: ItemRarity.RARE },
    { id: 'bait_glowing_maggot', name: 'Glowing Cave Maggot', biteRateBonusPct: 0.5, attractedRarity: ItemRarity.EPIC },
    { id: 'bait_starlight_lure', name: 'Celestial Starlight Lure', biteRateBonusPct: 0.8, attractedRarity: ItemRarity.LEGENDARY }
  ];
}
