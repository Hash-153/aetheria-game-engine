/**
 * FungalCavernsAndSpores.test.ts & MycologyAndSporeCrafting.test.ts
 * Tests for Fungal Caverns procgen, Stoke's spore settling physics, Fungal artifacts, and Inoculation.
 */

import { FungalCavernsGenerator, SporeDispersalAndPuffballPhysics } from '../src/procgen/fungal_caverns/FungalCavernsGenerator';
import { FungalArtifactsCatalog, MycologyInoculationStation } from '../src/gameplay/content/mycology/FungalArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runFungalAndMycologyTests(): void {
  console.log('--- Running Fungal Caverns & Mycology Tests ---');

  // 1. Fungal Caverns Generator Test
  const caverns = FungalCavernsGenerator.generateCaverns(8);
  Assert.isTrue(caverns.mushrooms.length === 8, 'Caverns failed to generate 8 mushroom nodes');
  Assert.isTrue(caverns.props.some(p => p.type === 'prop_mycelium_heart_shrine'), 'Caverns missing central mycelium heart shrine');

  // 2. Stoke's Law Spore Settling Velocity Physics Test (5 um spore -> ~0.0033 m/s)
  const settlingSpeed = SporeDispersalAndPuffballPhysics.computeSporeSettlingVelocityMps(0.000005, 1100.0, 0.0000181);
  Assert.isTrue(settlingSpeed > 0.001 && settlingSpeed < 0.01, 'Stoke\'s spore settling speed calculation mismatch');

  // 3. Fungal Artifacts Catalog Test
  const mycologistCap = FungalArtifactsCatalog.ARTIFACTS.find(a => a.id === 'arm_cap_titan_mycologist')!;
  Assert.isTrue(mycologistCap !== undefined && mycologistCap.stats?.defense === 70, 'Mycologist cap defense stats mismatch');

  // 4. Mycology Inoculation Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_mycologist_cap',
    name: 'Mycologist Cap',
    sporeAndAgarIngredients: [{ itemId: 'mat_bioluminescent_spore_vial', count: 3 }],
    resultingArtifact: mycologistCap,
    myceliumColonizationScore: 96
  };

  Assert.isTrue(!MycologyInoculationStation.inoculateCulture(testRecipe, inv), 'Inoculation should fail with missing spore vials');

  inv.addItem({ id: 'mat_bioluminescent_spore_vial', name: 'Bioluminescent Spore Vial', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 60, sellPrice: 30, icon: '🧪' }, 3);
  Assert.isTrue(MycologyInoculationStation.inoculateCulture(testRecipe, inv), 'Inoculation failed with valid spore vials');
  Assert.isTrue(inv.getItemCount('arm_cap_titan_mycologist') === 1, 'Inoculated cap artifact not found in inventory');

  console.log('✓ All Fungal Caverns & Mycology tests passed successfully.');
}
