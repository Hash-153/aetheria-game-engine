/**
 * Item.ts
 * Item data model and item slot representation.
 */

import { ItemRarity } from '../../procgen/LootTableGenerator';

export enum ItemCategory {
  WEAPON = 'Weapon',
  ARMOR = 'Armor',
  CONSUMABLE = 'Consumable',
  MATERIAL = 'Material',
  RUNE = 'Rune'
}

export interface ItemStats {
  attack?: number;
  defense?: number;
  health?: number;
  mana?: number;
  speed?: number;
  critical?: number;
}

export interface ItemDefinition {
  id: string;
  name: string;
  description: string;
  category: ItemCategory;
  rarity: ItemRarity;
  maxStack: number;
  buyPrice: number;
  sellPrice: number;
  icon: string;
  stats?: ItemStats;
  onUse?: (user: any) => boolean;
}

export interface ItemStack {
  item: ItemDefinition;
  quantity: number;
}
