/**
 * LavaTubesAndThermalPhysics.test.ts & VolcanicMetallurgyAndWeapons.test.ts
 * Tests for Lava Tubes procgen, Stefan-Boltzmann thermal radiation, Volcanic weapons, and Blast Forges.
 */

import { LavaTubesGenerator, LavaFluidViscosityAndRadiationPhysics } from '../src/procgen/lava_tubes/LavaTubesGenerator';
import { VolcanicWeaponsCatalog, VolcanicBlastForgeStation } from '../src/gameplay/content/volcanic_metallurgy/VolcanicWeaponsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runLavaAndVolcanicTests(): void {
  console.log('--- Running Lava Tubes & Volcanic Metallurgy Tests ---');

  // 1. Lava Tubes Generator Test
  const tubes = LavaTubesGenerator.generateTubes(6);
  Assert.isTrue(tubes.basins.length === 6, 'Lava tubes failed to generate 6 magma basins');
  Assert.isTrue(tubes.props.some(p => p.type === 'prop_magma_colossus_altar'), 'Caldera missing central magma altar');

  // 2. Stefan-Boltzmann Radiative Cooling Physics Test (1200 deg C lava, 50 m2 area -> ~12.6 Megawatts)
  const heatWatts = LavaFluidViscosityAndRadiationPhysics.computeRadiativeHeatLossWatts(50.0, 1473.15, 300.0);
  Assert.isTrue(heatWatts > 10000000, 'Stefan-Boltzmann radiative heat loss calculation mismatch');

  // 3. Volcanic Weapons Catalog Test
  const magmaAxe = VolcanicWeaponsCatalog.WEAPONS.find(w => w.id === 'wep_magma_behemoth_axe')!;
  Assert.isTrue(magmaAxe !== undefined && magmaAxe.stats?.attack === 135, 'Magma axe attack stats mismatch');

  // 4. Volcanic Blast Forge Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_magma_axe',
    name: 'Magma Behemoth Axe',
    magmaAndObsidianIngredients: [{ itemId: 'mat_solidified_magma_core', count: 4 }],
    resultingGear: magmaAxe,
    crucibleHeatKelvin: 1600
  };

  Assert.isTrue(!VolcanicBlastForgeStation.forgeVolcanicWeapon(testRecipe, inv), 'Forging should fail with missing magma cores');

  inv.addItem({ id: 'mat_solidified_magma_core', name: 'Solidified Magma Core', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 120, sellPrice: 60, icon: '🔥' }, 4);
  Assert.isTrue(VolcanicBlastForgeStation.forgeVolcanicWeapon(testRecipe, inv), 'Forging failed with valid magma cores');
  Assert.isTrue(inv.getItemCount('wep_magma_behemoth_axe') === 1, 'Forged axe not found in inventory');

  console.log('✓ All Lava Tubes & Volcanic Metallurgy tests passed successfully.');
}
