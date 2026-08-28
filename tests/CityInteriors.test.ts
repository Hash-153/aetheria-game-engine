/**
 * CityInteriors.test.ts & RelicFusionAndTransmutation.test.ts
 * Tests for Procedural City Interior layouts, Relic Fusion, and Transmutation Recipes.
 */

import { TavernInteriorGenerator, BlacksmithShopGenerator } from '../src/procgen/city_interiors/TavernInteriorGenerator';
import { RelicFusionEngine, TransmutationCube } from '../src/gameplay/crafting/fusion/RelicFusionEngine';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runInteriorsAndFusionTests(): void {
  console.log('--- Running City Interiors & Relic Fusion Tests ---');

  // 1. Tavern Interior Props Test
  const tavernProps = TavernInteriorGenerator.generateTavern(14, 10);
  Assert.isTrue(tavernProps.length > 5, 'Tavern interior generator produced too few props');
  Assert.isTrue(tavernProps.some(p => p.type === 'prop_bar_counter'), 'Tavern missing essential bar counter');

  // 2. Blacksmith Shop Props Test
  const smithProps = BlacksmithShopGenerator.generateShop(10, 8);
  Assert.isTrue(smithProps.some(p => p.type === 'prop_heavy_anvil'), 'Blacksmith shop missing heavy anvil');

  // 3. Relic Gem Fusion Test
  const inv = new Inventory(20);
  inv.gold = 500;
  inv.addItem({ id: 'gem_flawed_ruby', name: 'Flawed Ruby', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 20, sellPrice: 10, icon: '💎' }, 3);

  const fused = RelicFusionEngine.fuseGems('gem_flawed_ruby', inv, 200);
  Assert.isTrue(fused !== null && fused.id === 'gem_flawless_ruby', 'Relic fusion failed to produce flawless gem');
  Assert.isTrue(inv.getItemCount('gem_flawed_ruby') === 0, 'Relic fusion failed to consume 3 flawed gems');
  Assert.isTrue(inv.gold === 300, 'Relic fusion failed to deduct 200 gold');

  // 4. Transmutation Cube Recipe Test
  TransmutationCube.registerRecipe({
    inputIds: ['mat_iron_ore', 'mat_clean_water'],
    outputItem: { id: 'mat_steel_ingot', name: 'Refined Steel Ingot', description: '', category: 3, rarity: 'Uncommon' as any, maxStack: 99, buyPrice: 50, sellPrice: 25, icon: '🪙' },
    goldCost: 50
  });

  const inv2 = new Inventory(10);
  inv2.gold = 100;
  inv2.addItem({ id: 'mat_iron_ore', name: 'Iron Ore', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 10, sellPrice: 5, icon: '🪨' }, 1);
  inv2.addItem({ id: 'mat_clean_water', name: 'Clean Water', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 5, sellPrice: 2, icon: '💧' }, 1);

  const transmuted = TransmutationCube.transmute(inv2, ['mat_iron_ore', 'mat_clean_water']);
  Assert.isTrue(transmuted !== null && transmuted.id === 'mat_steel_ingot', 'Transmutation Cube failed to transmute steel ingot');
  Assert.isTrue(inv2.gold === 50, 'Transmutation Cube failed to deduct gold fee');

  console.log('✓ All City Interiors & Relic Fusion tests passed successfully.');
}
