/**
 * BlackSmokersAndPlumePhysics.test.ts & SulfideCraftingAndAbyssalArmor.test.ts
 * Tests for Black Smokers procgen, MTT plume hydrodynamics, Sulfide armors, and Autoclave reaction chambers.
 */

import { BlackSmokersGenerator, PlumeHydrodynamicsAndBuoyancyPhysics } from '../src/procgen/black_smokers/BlackSmokersGenerator';
import { SulfideArtifactsCatalog, HydrothermalPressureReactionChamber } from '../src/gameplay/content/sulfide_crafting/SulfideArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSmokerAndSulfideTests(): void {
  console.log('--- Running Black Smokers & Sulfide Metallurgy Tests ---');

  // 1. Black Smokers Generator Test
  const trenches = BlackSmokersGenerator.generateTrenches(8);
  Assert.isTrue(trenches.chimneys.length === 8, 'Trenches failed to generate 8 hydrothermal chimneys');
  Assert.isTrue(trenches.props.some(p => p.type === 'prop_abyssal_hydrothermal_core'), 'Trenches missing central hydrothermal core');

  // 2. MTT Turbulent Plume Buoyancy Radius Physics Test (z=30m, alpha=0.1 -> b(30) = (6/5)*0.1*30 = 3.6m)
  const plumeRadius = PlumeHydrodynamicsAndBuoyancyPhysics.computePlumeRadiusMeters(30.0, 0.1);
  Assert.isTrue(Math.abs(plumeRadius - 3.6) < 1e-5, 'MTT plume radius calculation mismatch');

  // 3. Sulfide Artifacts Catalog Test
  const smokerCuirass = SulfideArtifactsCatalog.ARTIFACTS.find(a => a.id === 'arm_cuirass_abyssal_smoker')!;
  Assert.isTrue(smokerCuirass !== undefined && smokerCuirass.stats?.defense === 135, 'Smoker cuirass defense stats mismatch');

  // 4. Autoclave Reaction Chamber Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_smoker_cuirass',
    name: 'Abyssal Smoker Cuirass',
    chalcopyriteAndPyriteIngredients: [{ itemId: 'mat_hydrothermal_chalcopyrite_ingot', count: 4 }],
    resultingProduct: smokerCuirass,
    autoclavePressureAtm: 500
  };

  Assert.isTrue(!HydrothermalPressureReactionChamber.forgeSulfideAlloy(testRecipe, inv), 'Forging should fail with missing chalcopyrite ingots');

  inv.addItem({ id: 'mat_hydrothermal_chalcopyrite_ingot', name: 'Chalcopyrite Ingot', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 140, sellPrice: 70, icon: '🪨' }, 4);
  Assert.isTrue(HydrothermalPressureReactionChamber.forgeSulfideAlloy(testRecipe, inv), 'Forging failed with valid chalcopyrite ingots');
  Assert.isTrue(inv.getItemCount('arm_cuirass_abyssal_smoker') === 1, 'Forged cuirass artifact not found in inventory');

  console.log('✓ All Black Smokers & Sulfide Metallurgy tests passed successfully.');
}
