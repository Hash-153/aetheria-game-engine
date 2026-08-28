/**
 * TitanGlacierAndIceFriction.test.ts & FurrierAndWinterGear.test.ts
 * Tests for Titan Glacier crevasses, Ultra-low ice friction, Furrier gear catalogs, and Winter parka crafting.
 */

import { TitanGlacierGenerator, IceFrictionAndAvalanchePhysics } from '../src/procgen/titan_glacier/TitanGlacierGenerator';
import { WinterFurGarmentsCatalog, FurriersTanningFrameStation } from '../src/gameplay/content/furrier/WinterFurGarmentsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGlacierAndFurrierTests(): void {
  console.log('--- Running Titan Glacier & Furrier Tests ---');

  // 1. Glacier Generator Test
  const glacier = TitanGlacierGenerator.generateGlacier(60.0);
  Assert.isTrue(glacier.crevasses.length > 0, 'Glacier failed to spawn crevasse chasms');
  Assert.isTrue(glacier.props.some(p => p.type === 'prop_frost_giant_throne'), 'Glacier missing frost giant throne');

  // 2. Ultra-Low Ice Friction Sliding Physics Test (v0 = 10 m/s after 2s on ice mu_k=0.03)
  const vSliding = IceFrictionAndAvalanchePhysics.computeIceSlidingVelocity(10.0, 2.0);
  Assert.isTrue(vSliding > 9.0 && vSliding < 10.0, 'Ice sliding velocity calculation mismatch (expected minimal drag)');

  // 3. Winter Fur Garments Catalog Test
  const parka = WinterFurGarmentsCatalog.GARMENTS.find(g => g.id === 'arm_yeti_pelt_parka')!;
  Assert.isTrue(parka !== undefined && parka.stats?.defense === 85, 'Yeti parka defense stats mismatch');

  // 4. Furrier Tanning Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_yeti_parka',
    name: 'Yeti Parka',
    peltIngredients: [{ itemId: 'mat_yeti_pelt', count: 4 }],
    resultingGarment: parka,
    fleshingScrapeScore: 91
  };

  Assert.isTrue(!FurriersTanningFrameStation.craftWinterGarment(testRecipe, inv), 'Crafting should fail with missing yeti pelts');

  inv.addItem({ id: 'mat_yeti_pelt', name: 'Thick Yeti Pelt', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 40, sellPrice: 20, icon: '🟫' }, 4);
  Assert.isTrue(FurriersTanningFrameStation.craftWinterGarment(testRecipe, inv), 'Crafting failed with valid yeti pelts');
  Assert.isTrue(inv.getItemCount('arm_yeti_pelt_parka') === 1, 'Crafted parka not found in inventory');

  console.log('✓ All Titan Glacier & Furrier tests passed successfully.');
}
