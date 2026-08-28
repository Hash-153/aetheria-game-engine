/**
 * MegalithicQuarryAndCranes.test.ts & HeavyMasonryAndKeystones.test.ts
 * Tests for Megalithic Quarry procgen, Pulley mechanical advantage physics, Keystones, and Masonry chisel crafts.
 */

import { MegalithicQuarryGenerator, QuarryCraneAndRollingFrictionPhysics } from '../src/procgen/megalithic_quarry/MegalithicQuarryGenerator';
import { KeystoneBlocksCatalog, MasonryChiselWorkbench } from '../src/gameplay/content/heavy_masonry/KeystoneBlocksCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runQuarryAndMasonryTests(): void {
  console.log('--- Running Megalithic Quarry & Heavy Masonry Tests ---');

  // 1. Quarry Generator Test
  const quarry = MegalithicQuarryGenerator.generateQuarry(6);
  Assert.isTrue(quarry.terraces.length === 6, 'Quarry failed to generate 6 terrace steps');
  Assert.isTrue(quarry.props.some(p => p.type === 'prop_master_derrick_crane'), 'Quarry missing master derrick crane');

  // 2. Pulley Mechanical Advantage & Rolling Friction Physics Test
  const effortNewtons = QuarryCraneAndRollingFrictionPhysics.computePulleyEffortNewtons(80000, 3); // 80 kN / 2^3 = 10 kN
  Assert.isTrue(effortNewtons === 10000, 'Pulley mechanical advantage calculation mismatch');

  const rollingDrag = QuarryCraneAndRollingFrictionPhysics.computeRollingResistanceNewtons(20000, 0.15, 0.005);
  Assert.isTrue(rollingDrag > 5000 && rollingDrag < 8000, 'Rolling resistance calculation mismatch');

  // 3. Keystone Blocks Catalog Test
  const keystone = KeystoneBlocksCatalog.BLOCKS.find(b => b.id === 'mat_keystone_fortress_titan')!;
  Assert.isTrue(keystone !== undefined && keystone.buyPrice === 3200, 'Keystone fortress block stats mismatch');

  // 4. Masonry Chisel Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_fortress_keystone',
    name: 'Fortress Keystone',
    graniteAndMortarIngredients: [{ itemId: 'mat_quarried_granite_block', count: 2 }],
    resultingProduct: keystone,
    ashlarDressingPrecisionScore: 97
  };

  Assert.isTrue(!MasonryChiselWorkbench.dressKeystone(testRecipe, inv), 'Dressing should fail with missing granite blocks');

  inv.addItem({ id: 'mat_quarried_granite_block', name: 'Quarried Granite Block', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 150, sellPrice: 75, icon: '🧱' }, 2);
  Assert.isTrue(MasonryChiselWorkbench.dressKeystone(testRecipe, inv), 'Dressing failed with valid granite blocks');
  Assert.isTrue(inv.getItemCount('mat_keystone_fortress_titan') === 1, 'Dressed keystone not found in inventory');

  console.log('✓ All Megalithic Quarry & Heavy Masonry tests passed successfully.');
}
