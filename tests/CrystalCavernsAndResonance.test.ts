/**
 * CrystalCavernsAndResonance.test.ts & WoodworkingAndBows.test.ts
 * Tests for Crystal Caverns, Sonic frequency resonance shatter, Woodworking catalogs, and Carpentry crafting.
 */

import { CrystalCavernGenerator, CrystalResonancePhysics } from '../src/procgen/crystals/CrystalCavernGenerator';
import { BowsAndStavesCraftingCatalog, CarpentryWorkbenchStation } from '../src/gameplay/content/woodworking/BowsAndStavesCraftingCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCrystalAndWoodworkingTests(): void {
  console.log('--- Running Crystal Cavern & Woodworking Tests ---');

  // 1. Crystal Cavern Generation Test
  const cavern = CrystalCavernGenerator.generateCavern(50.0);
  Assert.isTrue(cavern.spires.length > 8, 'Crystal cavern generated too few crystal spires');
  Assert.isTrue(cavern.props.some(p => p.type === 'prop_crystal_geode_cluster'), 'Cavern missing geode clusters');

  // 2. Sonic Frequency Resonance Shatter Test
  const spire = cavern.spires[0];
  spire.resonantFrequencyHz = 440; // A4 pitch

  // Off-pitch frequency does not shatter
  const resWrong = CrystalResonancePhysics.testResonanceShatter(300, spire, 5.0);
  Assert.isTrue(!resWrong.shattered, 'Crystal should not shatter on non-resonant frequency');

  // Matching frequency shatters crystal
  const resMatch = CrystalResonancePhysics.testResonanceShatter(442, spire, 5.0);
  Assert.isTrue(resMatch.shattered && spire.isShattered, 'Crystal failed to shatter on resonant pitch');
  Assert.isTrue(resMatch.shrapnelDamage === 180, 'Resonance shatter damage mismatch');

  // 3. Woodworking Weapons Catalog Test
  const bow = BowsAndStavesCraftingCatalog.WEAPONS.find(w => w.id === 'bow_windrunner_longbow');
  Assert.isTrue(bow !== undefined && bow.stats?.attack === 280, 'Windrunner longbow attack stats mismatch');

  // 4. Carpentry Crafting Test
  const inv = new Inventory(10);
  const bowRecipe = {
    id: 'rcp_yew_bow',
    name: 'Yew Bow',
    woodIngredients: [{ itemId: 'mat_ancient_yew', count: 3 }],
    resultingItem: bow!,
    drawWeightLbs: 70
  };

  Assert.isTrue(!CarpentryWorkbenchStation.craftWoodenItem(bowRecipe, inv), 'Crafting should fail when yew wood is missing');

  inv.addItem({ id: 'mat_ancient_yew', name: 'Ancient Yew', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 40, sellPrice: 20, icon: '🪵' }, 3);
  Assert.isTrue(CarpentryWorkbenchStation.craftWoodenItem(bowRecipe, inv), 'Crafting failed with valid yew wood');
  Assert.isTrue(inv.getItemCount('bow_windrunner_longbow') === 1, 'Crafted longbow not found in inventory');

  console.log('✓ All Crystal Cavern & Woodworking tests passed successfully.');
}
