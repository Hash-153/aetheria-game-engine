/**
 * WorldTreeCanopyAndWind.test.ts & LivingBonsaiAndCultivation.test.ts
 * Tests for World Tree Canopies, Harmonic branch sway physics, Living Bonsai catalogs, and Cultivation recipes.
 */

import { WorldTreeCanopyGenerator, CanopySwayAndWindPhysics } from '../src/procgen/world_tree/WorldTreeCanopyGenerator';
import { LivingBonsaiCatalog, BonsaiPruningStation } from '../src/gameplay/content/living_bonsai/LivingBonsaiCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runWorldTreeAndBonsaiTests(): void {
  console.log('--- Running World Tree & Living Bonsai Tests ---');

  // 1. World Tree Canopy Generator Test
  const tree = WorldTreeCanopyGenerator.generateCanopy(300.0, 6);
  Assert.isTrue(tree.boughs.length === 6, 'World tree failed to spawn 6 bough platforms');
  Assert.isTrue(tree.props.some(p => p.type === 'prop_world_tree_heart_altar'), 'World tree missing heart altar');

  // 2. Harmonic Branch Sway Displacement Physics Test
  const displacement = CanopySwayAndWindPhysics.computeBranchDisplacementMeters(20.0, 1.0, 0.25, 0.05);
  Assert.isTrue(Math.abs(displacement) > 0, 'Branch displacement physics calculation failed');

  // 3. Living Bonsai Catalog Test
  const celestialBonsai = LivingBonsaiCatalog.TREES.find(b => b.id === 'bon_celestial_blossom')!;
  Assert.isTrue(celestialBonsai !== undefined && celestialBonsai.dailyYieldCount === 3, 'Celestial blossom bonsai stats mismatch');

  // 4. Bonsai Cultivation Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_celestial_bonsai',
    name: 'Celestial Bonsai',
    saplingAndSoilIngredients: [{ itemId: 'mat_star_sapling', count: 1 }],
    resultingBonsai: celestialBonsai,
    wireCurvatureScore: 93
  };

  Assert.isTrue(!BonsaiPruningStation.cultivateBonsai(testRecipe, inv), 'Cultivation should fail with missing sapling');

  inv.addItem({ id: 'mat_star_sapling', name: 'Star Sapling', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 100, sellPrice: 50, icon: '🌱' }, 1);
  Assert.isTrue(BonsaiPruningStation.cultivateBonsai(testRecipe, inv), 'Cultivation failed with valid sapling');
  Assert.isTrue(inv.getItemCount('bon_celestial_blossom_item') === 1, 'Cultivated bonsai not found in inventory');

  console.log('✓ All World Tree & Living Bonsai tests passed successfully.');
}
