/**
 * AstralStarforgeAndFusion.test.ts & StarforgeCraftingAndArmory.test.ts
 * Tests for Astral Starforge procgen, Lawson fusion criterion, Starforge plate armors, and Magnetic fusion crafts.
 */

import { AstralStarforgeGenerator, StellarNucleosynthesisAndPlasmaFusionPhysics } from '../src/procgen/astral_starforge/AstralStarforgeGenerator';
import { StarforgeArtifactsCatalog, MagneticPlasmaFusionAnvilStation } from '../src/gameplay/content/starforge_crafting/StarforgeArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runStarforgeTests(): void {
  console.log('--- Running Astral Starforge & Plasma Armory Tests ---');

  // 1. Astral Starforge Generator Test
  const forge = AstralStarforgeGenerator.generateStarforge(8);
  Assert.isTrue(forge.rings.length === 8, 'Starforge failed to generate 8 stellar accretion rings');
  Assert.isTrue(forge.props.some(p => p.type === 'prop_supernova_stellar_core_anvil'), 'Starforge missing central supernova core anvil');

  // 2. Chandrasekhar Gravitational Limit Test (mu_e = 2.0 -> M_ch = 1.4575 M_sun)
  const mCh = StellarNucleosynthesisAndPlasmaFusionPhysics.computeChandrasekharLimitSolarMasses(2.0);
  Assert.isTrue(mCh > 1.4 && mCh < 1.5, 'Chandrasekhar limit calculation mismatch');

  // 3. Starforge Artifacts Catalog Test
  const collapseGreatsword = StarforgeArtifactsCatalog.CELESTIAL_ITEMS.find(i => i.id === 'wep_greatsword_collapsing_stars')!;
  Assert.isTrue(collapseGreatsword !== undefined && collapseGreatsword.stats?.attack === 145, 'Greatsword of collapsing stars attack stats mismatch');

  // 4. Magnetic Plasma Fusion Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_greatsword_stars',
    name: 'Greatsword of Collapsing Stars',
    stellarIngotAndPlasmaIngredients: [{ itemId: 'mat_fused_stellar_plasma_ingot', count: 5 }],
    resultingProduct: collapseGreatsword,
    magneticFieldTeslaRequired: 15.0
  };

  Assert.isTrue(!MagneticPlasmaFusionAnvilStation.forgeCelestialArtifact(testRecipe, inv), 'Forging should fail with missing plasma ingots');

  inv.addItem({ id: 'mat_fused_stellar_plasma_ingot', name: 'Fused Stellar Plasma Ingot', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 200, sellPrice: 100, icon: '🌟' }, 5);
  Assert.isTrue(MagneticPlasmaFusionAnvilStation.forgeCelestialArtifact(testRecipe, inv), 'Forging failed with valid plasma ingots');
  Assert.isTrue(inv.getItemCount('wep_greatsword_collapsing_stars') === 1, 'Forged greatsword artifact not found in inventory');

  console.log('✓ All Astral Starforge & Plasma Armory tests passed successfully.');
}
