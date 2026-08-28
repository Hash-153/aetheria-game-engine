/**
 * DragonGraveyardAndExcavation.test.ts & PaleontologyAndMuseumDisplays.test.ts
 * Tests for Dragon Graveyard procgen, Pickaxe excavation physics, Fossil catalog, and Reconstruction.
 */

import { DragonGraveyardGenerator, FossilDigExcavationPhysics } from '../src/procgen/dragon_graveyard/DragonGraveyardGenerator';
import { FossilDisplaysCatalog, FossilReconstructionWorkbench } from '../src/gameplay/content/paleontology/FossilDisplaysCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDragonGraveyardAndPaleoTests(): void {
  console.log('--- Running Dragon Graveyard & Paleontology Tests ---');

  // 1. Dragon Graveyard Generator Test
  const graveyard = DragonGraveyardGenerator.generateGraveyard(75.0);
  Assert.isTrue(graveyard.sites.length > 0, 'Dragon graveyard failed to spawn excavation sites');
  Assert.isTrue(graveyard.props.some(p => p.type === 'prop_giant_dragon_skull'), 'Graveyard missing central dragon skull');

  // 2. Fossil Dig Excavation Physics (Safe force vs excessive force damage)
  const safeDig = FossilDigExcavationPhysics.computeExcavationProgress(300, 6.0);
  Assert.isTrue(safeDig.excavationProgressPct > 0 && safeDig.fossilDamagePct === 0, 'Safe excavation should progress with 0 damage');

  const dangerousDig = FossilDigExcavationPhysics.computeExcavationProgress(600, 6.0);
  Assert.isTrue(dangerousDig.fossilDamagePct > 0, 'Excessive strike force should deal damage to fragile fossil');

  // 3. Fossil Displays Catalog Test
  const dreadwing = FossilDisplaysCatalog.FOSSILS.find(f => f.id === 'fos_primordial_dreadwing')!;
  Assert.isTrue(dreadwing !== undefined && dreadwing.buyPrice === 12000, 'Dreadwing fossil display stats mismatch');

  // 4. Fossil Reconstruction Bench Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_dreadwing_fossil',
    name: 'Dreadwing Fossil',
    boneFragmentIngredients: [{ itemId: 'mat_fossil_dragon_rib', count: 4 }],
    resultingDisplay: dreadwing,
    plasterCastIntegrityScore: 98
  };

  Assert.isTrue(!FossilReconstructionWorkbench.reassembleFossil(testRecipe, inv), 'Reassembly should fail with missing fossil bones');

  inv.addItem({ id: 'mat_fossil_dragon_rib', name: 'Fossilized Dragon Rib', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 150, sellPrice: 75, icon: '🦴' }, 4);
  Assert.isTrue(FossilReconstructionWorkbench.reassembleFossil(testRecipe, inv), 'Reassembly failed with valid fossil bones');
  Assert.isTrue(inv.getItemCount('fos_primordial_dreadwing') === 1, 'Reconstructed display not found in inventory');

  console.log('✓ All Dragon Graveyard & Paleontology tests passed successfully.');
}
