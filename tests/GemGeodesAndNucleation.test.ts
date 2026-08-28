/**
 * GemGeodesAndNucleation.test.ts & LapidaryCraftingAndGems.test.ts
 * Tests for Gem Geodes procgen, Gibbs crystal nucleation barrier, Faceted gems, and Lapidary dop crafts.
 */

import { GemGeodesGenerator, CrystalLatticeAndHydrothermalGrowthPhysics } from '../src/procgen/gem_geodes/GemGeodesGenerator';
import { FacetedGemsCatalog, LapidaryFacetingDopBench } from '../src/gameplay/content/lapidary_crafting/FacetedGemsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGeodeAndLapidaryTests(): void {
  console.log('--- Running Gem Geodes & Lapidary Crafting Tests ---');

  // 1. Gem Geodes Generator Test
  const geodes = GemGeodesGenerator.generateGeodes(7);
  Assert.isTrue(geodes.geodes.length === 7, 'Geodes failed to generate 7 hollow geode nodes');
  Assert.isTrue(geodes.props.some(p => p.type === 'prop_hydrothermal_mother_vug'), 'Geodes missing hydrothermal mother vug');

  // 2. Gibbs Free Energy Nucleation Barrier Test
  const deltaGStar = CrystalLatticeAndHydrothermalGrowthPhysics.computeNucleationBarrierJoules(0.25, 0.000022, 5.0e-20);
  Assert.isTrue(deltaGStar > 0.000001, 'Gibbs crystal nucleation barrier calculation mismatch');

  // 3. Faceted Gems Catalog Test
  const diamond = FacetedGemsCatalog.GEMS.find(g => g.id === 'mat_diamond_prismatic_titan')!;
  Assert.isTrue(diamond !== undefined && diamond.buyPrice === 3300, 'Prismatic titan diamond buy price mismatch');

  // 4. Lapidary Faceting Bench Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_prismatic_diamond',
    name: 'Prismatic Diamond',
    roughCrystalIngredients: [{ itemId: 'mat_rough_octahedral_diamond', count: 3 }],
    resultingGem: diamond,
    facetingPrecisionAngleScore: 99
  };

  Assert.isTrue(!LapidaryFacetingDopBench.facetRoughGem(testRecipe, inv), 'Faceting should fail with missing rough diamonds');

  inv.addItem({ id: 'mat_rough_octahedral_diamond', name: 'Rough Octahedral Diamond', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 150, sellPrice: 75, icon: '💎' }, 3);
  Assert.isTrue(LapidaryFacetingDopBench.facetRoughGem(testRecipe, inv), 'Faceting failed with valid rough diamonds');
  Assert.isTrue(inv.getItemCount('mat_diamond_prismatic_titan') === 1, 'Faceted diamond gem not found in inventory');

  console.log('✓ All Gem Geodes & Lapidary Crafting tests passed successfully.');
}
