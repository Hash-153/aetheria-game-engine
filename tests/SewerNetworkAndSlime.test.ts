/**
 * SewerNetworkAndSlime.test.ts & JewelcraftingFacets.test.ts
 * Tests for Sewer Conduits, Slime acid hazards, Prismatic jewel attributes, and Lapidary recipes.
 */

import { SewerNetworkGenerator, SlimeHazardMechanics } from '../src/procgen/sewers/SewerNetworkGenerator';
import { PrismaticJewelsCatalog, JewelCutRecipes } from '../src/gameplay/content/jewelcrafting/PrismaticJewelsCatalog';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSewerAndJewelTests(): void {
  console.log('--- Running Sewer Network & Jewelcrafting Tests ---');

  // 1. Sewer Network Conduits Test
  const sewers = SewerNetworkGenerator.generateSewers(4, 20);
  Assert.isTrue(sewers.conduits.length > 10, 'Sewer generator produced too few conduits');
  Assert.isTrue(sewers.props.some(p => p.type === 'prop_iron_drain_grate'), 'Sewer missing iron drain grates');

  // 2. Slime Acid Hazard Test
  Assert.isTrue(SlimeHazardMechanics.CAUSTIC_SLIME.damagePerSec === 25, 'Caustic slime damage mismatch');

  // 3. Prismatic Jewel Catalog Test
  const ruby = PrismaticJewelsCatalog.JEWELS.find(j => j.id === 'jwl_ruby_quickness');
  Assert.isTrue(ruby !== undefined && ruby.stats?.speed === 15, 'Ruby of quickness stats mismatch');

  // 4. Jewel Cut Lapidary Recipes Test
  const diamondRecipe = JewelCutRecipes.RECIPES.find(r => r.id === 'cut_brilliant_diamond');
  Assert.isTrue(diamondRecipe !== undefined && diamondRecipe.facetsCount === 57, 'Brilliant diamond recipe facets count mismatch');

  console.log('✓ All Sewer Network & Jewelcrafting tests passed successfully.');
}
