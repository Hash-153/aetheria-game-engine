/**
 * PyramidChambersAndQuicksand.test.ts & MythicFusionAndCircles.test.ts
 * Tests for Egyptian Pyramid Labyrinths, Quicksand Sink Rates, 3-Item Mythic Fusions, and Transmutation Circles.
 */

import { PyramidChamberGenerator, SandQuicksandPhysics } from '../src/procgen/necropolis/PyramidChamberGenerator';
import { MythicFusionCatalog, AlchemicalTransmutationCircle } from '../src/gameplay/content/mythic_fusion/MythicFusionCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runPyramidAndFusionTests(): void {
  console.log('--- Running Pyramid Necropolis & Mythic Fusion Tests ---');

  // 1. Pyramid Chamber Generator Test
  const pyramid = PyramidChamberGenerator.generatePyramid(80.0);
  Assert.isTrue(pyramid.corridors.length === 4, 'Pyramid should have 4 perimeter concentric corridors');
  Assert.isTrue(pyramid.props.some(p => p.type === 'prop_gold_pharaoh_throne'), 'Pyramid missing gold pharaoh throne');

  // 2. Quicksand Viscous Sink Physics Test
  const sinkNormal = SandQuicksandPhysics.computeSinkRate(1.0, false);
  const sinkStruggling = SandQuicksandPhysics.computeSinkRate(1.0, true);
  Assert.isTrue(sinkStruggling > sinkNormal * 2, 'Struggling in quicksand should accelerate sink rate');

  // 3. Mythic Item Catalog Test
  const trident = MythicFusionCatalog.MYTHIC_ITEMS.find(m => m.id === 'wpn_neptune_sunken_trident')!;
  Assert.isTrue(trident !== undefined && trident.stats?.attack === 450, 'Neptune trident stats mismatch');

  // 4. Mythic Fusion Transmutation Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'fus_trident',
    name: 'Fusion of the Sea Sovereign',
    requiredItemIds: ['wpn_harpoon', 'wpn_dagger', 'wpn_shield'] as [string, string, string],
    catalystItemId: 'mat_astral_catalyst',
    resultingMythicItem: trident,
    instabilityRiskPct: 0.0 // 100% guarantee for test
  };

  // Missing items should fail
  Assert.isTrue(!AlchemicalTransmutationCircle.attemptFusion(testRecipe, inv).success, 'Fusion should fail with missing ingredients');

  // Add required items
  inv.addItem({ id: 'wpn_harpoon', name: 'Harpoon', description: '', category: 0, rarity: 'Legendary' as any, maxStack: 1, buyPrice: 100, sellPrice: 50, icon: '🔱' }, 1);
  inv.addItem({ id: 'wpn_dagger', name: 'Dagger', description: '', category: 0, rarity: 'Legendary' as any, maxStack: 1, buyPrice: 100, sellPrice: 50, icon: '🗡️' }, 1);
  inv.addItem({ id: 'wpn_shield', name: 'Shield', description: '', category: 1, rarity: 'Legendary' as any, maxStack: 1, buyPrice: 100, sellPrice: 50, icon: '🛡️' }, 1);
  inv.addItem({ id: 'mat_astral_catalyst', name: 'Astral Catalyst', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 500, sellPrice: 250, icon: '🔮' }, 1);

  const fusionRes = AlchemicalTransmutationCircle.attemptFusion(testRecipe, inv);
  Assert.isTrue(fusionRes.success && !fusionRes.backfired, 'Mythic fusion failed with valid materials');
  Assert.isTrue(inv.getItemCount('wpn_neptune_sunken_trident') === 1, 'Resulting mythic item not added to inventory');
  Assert.isTrue(inv.getItemCount('wpn_harpoon') === 0, 'Base ingredients were not consumed');

  console.log('✓ All Pyramid Necropolis & Mythic Fusion tests passed successfully.');
}
