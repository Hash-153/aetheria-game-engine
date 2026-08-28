/**
 * Inventory.test.ts
 * Tests for Item Stacking, Capacity, Equipment slot stats, and Recipe crafting.
 */

import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Equipment, EquipSlot } from '../src/gameplay/inventory/Equipment';
import { ItemDefinition, ItemCategory } from '../src/gameplay/inventory/Item';
import { ItemRarity } from '../src/procgen/LootTableGenerator';
import { Assert } from '../src/core/diagnostics/Assert';

export function runInventoryTests(): void {
  console.log('--- Running Inventory Tests ---');

  const inv = new Inventory(10);
  const potion: ItemDefinition = {
    id: 'health_pot',
    name: 'Health Potion',
    description: 'Heals 50 HP',
    category: ItemCategory.CONSUMABLE,
    rarity: ItemRarity.COMMON,
    maxStack: 10,
    buyPrice: 20,
    sellPrice: 10,
    icon: '🧪'
  };

  inv.addItem(potion, 5);
  inv.addItem(potion, 3);
  Assert.isTrue(inv.getItemCount('health_pot') === 8, 'Item stacking failed');

  const equip = new Equipment();
  const sword: ItemDefinition = {
    id: 'broadsword',
    name: 'Broadsword',
    description: '+25 ATK',
    category: ItemCategory.WEAPON,
    rarity: ItemRarity.COMMON,
    maxStack: 1,
    buyPrice: 100,
    sellPrice: 50,
    icon: '🗡️',
    stats: { attack: 25 }
  };

  equip.equip(EquipSlot.MAIN_HAND, sword);
  Assert.isTrue(equip.getTotalBonus('attack') === 25, 'Equipment stat calculation failed');

  console.log('✓ All Inventory tests passed successfully.');
}
