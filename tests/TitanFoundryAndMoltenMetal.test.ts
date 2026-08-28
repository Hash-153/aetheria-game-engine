/**
 * TitanFoundryAndMoltenMetal.test.ts & SaddleryAndMountGear.test.ts
 * Tests for Titan Foundry blast furnaces, Molten metal radiant heat loss, Saddlery gear catalogs, and Leather crafting.
 */

import { TitanFoundryGenerator, MoltenMetalFluidPhysics } from '../src/procgen/titan_foundry/TitanFoundryGenerator';
import { SaddleryCatalog, SaddleCraftingBench } from '../src/gameplay/content/saddlery/SaddleryCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runFoundryAndSaddleryTests(): void {
  console.log('--- Running Titan Foundry & Saddlery Tests ---');

  // 1. Titan Foundry Generator Test
  const foundry = TitanFoundryGenerator.generateFoundry(4);
  Assert.isTrue(foundry.crucibles.length === 4, 'Titan foundry failed to generate 4 blast furnace crucibles');
  Assert.isTrue(foundry.props.some(p => p.type === 'prop_hydraulic_titan_hammer'), 'Foundry missing hydraulic hammer');

  // 2. Stefan-Boltzmann Radiant Heat Loss Physics Test
  const heatLossWatts = MoltenMetalFluidPhysics.computeRadiantHeatLossWatts(10.0, 1538.0, 25.0);
  Assert.isTrue(heatLossWatts > 100000, 'Molten iron radiant heat loss calculation mismatch');

  // 3. Saddlery Catalog Test
  const pegasusSaddle = SaddleryCatalog.SADDLES.find(s => s.id === 'eqp_pegasus_swift_saddle')!;
  Assert.isTrue(pegasusSaddle !== undefined && pegasusSaddle.stats?.speed === 40, 'Pegasus swift saddle speed stats mismatch');

  // 4. Saddle Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_pegasus_saddle',
    name: 'Pegasus Saddle',
    heavyLeatherIngredients: [{ itemId: 'mat_heavy_leather', count: 5 }],
    resultingSaddle: pegasusSaddle,
    strappingTensionScore: 88
  };

  Assert.isTrue(!SaddleCraftingBench.craftSaddle(testRecipe, inv), 'Crafting should fail when heavy leather is missing');

  inv.addItem({ id: 'mat_heavy_leather', name: 'Heavy Leather', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 20, sellPrice: 10, icon: '🟫' }, 5);
  Assert.isTrue(SaddleCraftingBench.craftSaddle(testRecipe, inv), 'Crafting failed with valid heavy leather');
  Assert.isTrue(inv.getItemCount('eqp_pegasus_swift_saddle') === 1, 'Crafted saddle not found in inventory');

  console.log('✓ All Titan Foundry & Saddlery tests passed successfully.');
}
