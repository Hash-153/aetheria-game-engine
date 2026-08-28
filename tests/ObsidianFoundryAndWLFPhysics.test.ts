/**
 * ObsidianFoundryAndWLFPhysics.test.ts & ObsidianCraftingAndGlass.test.ts
 * Tests for Obsidian Foundry procgen, WLF glass viscosity physics, Obsidian daggers, and Annealing lehr crafts.
 */

import { ObsidianFoundryGenerator, GlassTransitionAndThermalShockFracturePhysics } from '../src/procgen/obsidian_foundry/ObsidianFoundryGenerator';
import { ObsidianGlassCatalog, ObsidianAnnealingLehrStation } from '../src/gameplay/content/obsidian_crafting/ObsidianGlassCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runObsidianFoundryTests(): void {
  console.log('--- Running Obsidian Foundry & Glass Crafting Tests ---');

  // 1. Obsidian Foundry Generator Test
  const foundry = ObsidianFoundryGenerator.generateFoundry(7);
  Assert.isTrue(foundry.furnaces.length === 7, 'Foundry failed to generate 7 glass furnaces');
  Assert.isTrue(foundry.props.some(p => p.type === 'prop_master_obsidian_smelting_crucible'), 'Foundry missing central smelting crucible');

  // 2. WLF Glass Transition Shift Factor Physics Test (T=850K, Tg=800K -> deltaT=50K -> log10(aT) ~= -8.58)
  const logShift = GlassTransitionAndThermalShockFracturePhysics.computeWlfShiftFactor(850.0, 800.0);
  Assert.isTrue(logShift < -5.0 && logShift > -12.0, 'WLF shift factor calculation mismatch');

  // 3. Obsidian Glass Catalog Test
  const razorDagger = ObsidianGlassCatalog.GLASS_ITEMS.find(i => i.id === 'wep_dagger_obsidian_razor')!;
  Assert.isTrue(razorDagger !== undefined && razorDagger.stats?.attack === 112, 'Obsidian razor dagger attack stats mismatch');

  // 4. Annealing Lehr Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_obsidian_dagger',
    name: 'Obsidian Razor Dagger',
    obsidianAndSilverIngredients: [{ itemId: 'mat_raw_volcanic_obsidian_block', count: 2 }],
    resultingProduct: razorDagger,
    annealingCoolingRateDegPerMin: 1.0
  };

  Assert.isTrue(!ObsidianAnnealingLehrStation.annealGlassProduct(testRecipe, inv), 'Annealing should fail with missing obsidian blocks');

  inv.addItem({ id: 'mat_raw_volcanic_obsidian_block', name: 'Raw Volcanic Obsidian Block', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 120, sellPrice: 60, icon: '🖤' }, 2);
  Assert.isTrue(ObsidianAnnealingLehrStation.annealGlassProduct(testRecipe, inv), 'Annealing failed with valid obsidian blocks');
  Assert.isTrue(inv.getItemCount('wep_dagger_obsidian_razor') === 1, 'Annealed dagger artifact not found in inventory');

  console.log('✓ All Obsidian Foundry & Glass Crafting tests passed successfully.');
}
