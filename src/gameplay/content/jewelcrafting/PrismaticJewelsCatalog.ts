/**
 * PrismaticJewelsCatalog.ts & JewelCutRecipes.ts
 * Socketable Cut Jewels, Percentage Stat Scaling, and Lapidary Faceting Techniques.
 */

import { ItemDefinition, ItemCategory } from '../../inventory/Item';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class PrismaticJewelsCatalog {
  public static readonly JEWELS: ItemDefinition[] = [
    {
      id: 'jwl_ruby_quickness',
      name: 'Flawless Ruby of Quickness',
      description: '+15% Attack Speed and +25 Fire Damage on hit.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 600,
      sellPrice: 300,
      icon: '💎🔥',
      stats: { attack: 25, speed: 15 }
    },
    {
      id: 'jwl_sapphire_surge',
      name: 'Cerulean Sapphire of Arcane Surge',
      description: '+20% Mana Regeneration and +10% Spell Critical Strike chance.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.EPIC,
      maxStack: 1,
      buyPrice: 650,
      sellPrice: 325,
      icon: '💎💧',
      stats: { mana: 150, critical: 10 }
    },
    {
      id: 'jwl_diamond_protection',
      name: 'Brilliant Diamond of Divine Bulwark',
      description: '+18% All Elemental Resistances and +80 Physical Armor.',
      category: ItemCategory.MISC,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 1200,
      sellPrice: 600,
      icon: '💎✨',
      stats: { defense: 80, health: 120 }
    }
  ];
}

export interface LapidaryRecipe {
  id: string;
  name: string;
  uncutGemId: string;
  resultingJewelId: string;
  facetsCount: number;
  requiredSkillLevel: number;
}

export class JewelCutRecipes {
  public static readonly RECIPES: LapidaryRecipe[] = [
    {
      id: 'cut_brilliant_diamond',
      name: '57-Facet Brilliant Diamond Cut',
      uncutGemId: 'gem_raw_diamond',
      resultingJewelId: 'jwl_diamond_protection',
      facetsCount: 57,
      requiredSkillLevel: 75
    },
    {
      id: 'cut_marquise_ruby',
      name: 'Marquise Flame Ruby Cut',
      uncutGemId: 'gem_raw_ruby',
      resultingJewelId: 'jwl_ruby_quickness',
      facetsCount: 42,
      requiredSkillLevel: 50
    }
  ];
}
