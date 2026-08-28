/**
 * AbyssalCoralAndPhotonics.test.ts & CoralGraftingAndArmor.test.ts
 * Tests for Abyssal Coral procgen, Luciferin photonics physics, Living coral cuirasses, and Hydroponic grafting crafts.
 */

import { AbyssalCoralGenerator, BioluminescenceLuciferinKineticsAndPhotonicsPhysics } from '../src/procgen/abyssal_coral/AbyssalCoralGenerator';
import { LivingCoralCatalog, CoralGraftingHydroponicTable } from '../src/gameplay/content/coral_grafting/LivingCoralCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAbyssalCoralTests(): void {
  console.log('--- Running Abyssal Coral & Living Grafting Tests ---');

  // 1. Abyssal Coral Generator Test
  const reef = AbyssalCoralGenerator.generateReef(8);
  Assert.isTrue(reef.corals.length === 8, 'Reef failed to generate 8 coral polyp nodes');
  Assert.isTrue(reef.props.some(p => p.type === 'prop_grand_bioluminescent_mother_polyp'), 'Reef missing central mother polyp');

  // 2. Beer-Lambert Optical Irradiance Attenuation Physics Test (I0=500 W/m2, z=100m, Kd=0.045 -> I(100) ~= 5.55 W/m2)
  const irradiance = BioluminescenceLuciferinKineticsAndPhotonicsPhysics.computeOpticalIrradianceWattsM2(500.0, 100.0, 0.045);
  Assert.isTrue(irradiance > 4.5 && irradiance < 7.0, 'Beer-Lambert irradiance calculation mismatch');

  // 3. Living Coral Catalog Test
  const coralCuirass = LivingCoralCatalog.CORAL_ITEMS.find(i => i.id === 'arm_cuirass_living_coral')!;
  Assert.isTrue(coralCuirass !== undefined && coralCuirass.stats?.defense === 120, 'Living coral cuirass defense stats mismatch');

  // 4. Hydroponic Table Grafting Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_living_coral_cuirass',
    name: 'Living Coral Cuirass',
    polypAndCalciteIngredients: [{ itemId: 'mat_bioluminescent_polyp_cutting', count: 4 }],
    resultingProduct: coralCuirass,
    hydroponicCalciumBicarbonatePpm: 450
  };

  Assert.isTrue(!CoralGraftingHydroponicTable.graftLivingCoral(testRecipe, inv), 'Grafting should fail with missing polyp cuttings');

  inv.addItem({ id: 'mat_bioluminescent_polyp_cutting', name: 'Bioluminescent Polyp Cutting', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 110, sellPrice: 55, icon: '🪸' }, 4);
  Assert.isTrue(CoralGraftingHydroponicTable.graftLivingCoral(testRecipe, inv), 'Grafting failed with valid polyp cuttings');
  Assert.isTrue(inv.getItemCount('arm_cuirass_living_coral') === 1, 'Grafted coral cuirass artifact not found in inventory');

  console.log('✓ All Abyssal Coral & Living Grafting tests passed successfully.');
}
