/**
 * ItemDatabase.ts
 * Pre-defined catalog of game items (Weapons, Armor, Consumables, Runes, Materials).
 */

import { ItemDefinition, ItemCategory } from './Item';
import { ItemRarity } from '../../procgen/LootTableGenerator';

export class ItemDatabase {
  private static items = new Map<string, ItemDefinition>();

  public static initialize(): void {
    this.register({
      id: 'iron_sword',
      name: 'Iron Broadsword',
      description: 'A sturdy iron blade forged in the bastion.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.COMMON,
      maxStack: 1,
      buyPrice: 50,
      sellPrice: 20,
      icon: '🗡️',
      stats: { attack: 15 }
    });

    this.register({
      id: 'astral_blade',
      name: 'Astral Voidblade',
      description: 'Glows with the pulsing energy of fallen stars.',
      category: ItemCategory.WEAPON,
      rarity: ItemRarity.LEGENDARY,
      maxStack: 1,
      buyPrice: 800,
      sellPrice: 400,
      icon: '✨🗡️',
      stats: { attack: 85, critical: 15, speed: 10 }
    });

    this.register({
      id: 'health_potion',
      name: 'Crimson Elixir',
      description: 'Restores 60 Health points over 2 seconds.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.COMMON,
      maxStack: 20,
      buyPrice: 25,
      sellPrice: 10,
      icon: '🧪',
      onUse: (stats) => {
        if (stats.heal) {
          stats.heal(60);
          return true;
        }
        return false;
      }
    });

    this.register({
      id: 'mana_potion',
      name: 'Cerulean Draught',
      description: 'Restores 40 Mana points.',
      category: ItemCategory.CONSUMABLE,
      rarity: ItemRarity.COMMON,
      maxStack: 20,
      buyPrice: 30,
      sellPrice: 12,
      icon: '🧴',
      onUse: (stats) => {
        stats.mana = Math.min(stats.maxMana, stats.mana + 40);
        return true;
      }
    });

    this.register({
      id: 'void_essence',
      name: 'Void Essence',
      description: 'Concentrated essence extracted from abyssal horrors.',
      category: ItemCategory.MATERIAL,
      rarity: ItemRarity.RARE,
      maxStack: 99,
      buyPrice: 100,
      sellPrice: 45,
      icon: '🔮'
    });
  }

  public static register(item: ItemDefinition): void {
    this.items.set(item.id, item);
  }

  public static get(id: string): ItemDefinition | undefined {
    return this.items.get(id);
  }
}
