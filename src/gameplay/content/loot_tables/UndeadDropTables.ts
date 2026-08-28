/**
 * UndeadDropTables.ts & DemonDropTables.ts
 * Detailed Weighted Loot Drop Tables for Undead and Demon Monster Families.
 */

import { LootTable, LootDrop } from '../../../procgen/LootTableGenerator';
import { ItemRarity } from '../../../procgen/LootTableGenerator';

export class UndeadDropTables {
  public static getSkeletonLootTable(): LootTable {
    const table = new LootTable('loot_undead_low', 1, 2);
    table.addEntry({
      itemId: 'mat_bone_fragment',
      rarity: ItemRarity.COMMON,
      minQuantity: 1,
      maxQuantity: 3,
      weight: 60
    });
    table.addEntry({
      itemId: 'swd_rusty_gladius',
      rarity: ItemRarity.COMMON,
      minQuantity: 1,
      maxQuantity: 1,
      weight: 25
    });
    table.addEntry({
      itemId: 'con_minor_health_pot',
      rarity: ItemRarity.UNCOMMON,
      minQuantity: 1,
      maxQuantity: 1,
      weight: 15
    });
    return table;
  }

  public static getLichLootTable(): LootTable {
    const table = new LootTable('loot_boss_lich', 2, 4);
    table.addEntry({
      itemId: 'hlm_crown_of_the_undying',
      rarity: ItemRarity.LEGENDARY,
      minQuantity: 1,
      maxQuantity: 1,
      weight: 35
    });
    table.addEntry({
      itemId: 'stf_archmage_astral_staff',
      rarity: ItemRarity.LEGENDARY,
      minQuantity: 1,
      maxQuantity: 1,
      weight: 35
    });
    table.addEntry({
      itemId: 'mat_void_essence',
      rarity: ItemRarity.MYTHIC,
      minQuantity: 2,
      maxQuantity: 5,
      weight: 30
    });
    return table;
  }
}

export class DemonDropTables {
  public static getBrimstoneImpTable(): LootTable {
    const table = new LootTable('loot_demon_low', 1, 2);
    table.addEntry({
      itemId: 'mat_sulfur_powder',
      rarity: ItemRarity.COMMON,
      minQuantity: 1,
      maxQuantity: 4,
      weight: 65
    });
    table.addEntry({
      itemId: 'con_elixir_of_fury',
      rarity: ItemRarity.RARE,
      minQuantity: 1,
      maxQuantity: 1,
      weight: 20
    });
    return table;
  }
}
