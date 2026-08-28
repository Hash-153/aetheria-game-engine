/**
 * CryoTrenchAndGlenFlow.test.ts & CryoCarvingAndIvory.test.ts
 * Tests for Cryo Trench procgen, Glen's Flow Law ice creep, Carved ivory items, and Scrimshaw crafts.
 */

import { CryoTrenchGenerator, GlacialCreepAndIceFracturePhysics } from '../src/procgen/cryo_trench/CryoTrenchGenerator';
import { CryoArtifactsCatalog, IvoryCarvingScrimshawBench } from '../src/gameplay/content/cryo_carving/CryoArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCryoAndIvoryTests(): void {
  console.log('--- Running Cryo Trench & Scrimshaw Ivory Tests ---');

  // 1. Cryo Trench Generator Test
  const trench = CryoTrenchGenerator.generateTrench(7);
  Assert.isTrue(trench.crevasses.length === 7, 'Trench failed to generate 7 glacial crevasses');
  Assert.isTrue(trench.props.some(p => p.type === 'prop_cryo_titan_frozen_monolith'), 'Trench missing frozen monolith');

  // 2. Glen's Flow Law Glacial Creep Physics Test (100 kPa shear stress -> ~2.4e-9 s^-1 strain rate)
  const creepRate = GlacialCreepAndIceFracturePhysics.computeGlacialCreepStrainRatePerSec(100000);
  Assert.isTrue(creepRate > 1e-12 && creepRate < 1e-6, 'Glen\'s flow law glacial creep calculation mismatch');

  // 3. Cryo Artifacts Catalog Test
  const glacialBow = CryoArtifactsCatalog.ARTIFACTS.find(a => a.id === 'wep_bow_glacial_hunter')!;
  Assert.isTrue(glacialBow !== undefined && glacialBow.stats?.attack === 115, 'Glacial bow attack stats mismatch');

  // 4. Scrimshaw Bench Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_glacial_bow',
    name: 'Glacial Hunter Bow',
    ivoryAndSinewIngredients: [{ itemId: 'mat_fossil_mammoth_tusk', count: 2 }],
    resultingArtifact: glacialBow,
    scrimshawDetailScore: 98
  };

  Assert.isTrue(!IvoryCarvingScrimshawBench.carveIvoryArtifact(testRecipe, inv), 'Carving should fail with missing mammoth tusks');

  inv.addItem({ id: 'mat_fossil_mammoth_tusk', name: 'Fossil Mammoth Tusk', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 150, sellPrice: 75, icon: '🦴' }, 2);
  Assert.isTrue(IvoryCarvingScrimshawBench.carveIvoryArtifact(testRecipe, inv), 'Carving failed with valid mammoth tusks');
  Assert.isTrue(inv.getItemCount('wep_bow_glacial_hunter') === 1, 'Carved bow artifact not found in inventory');

  console.log('✓ All Cryo Trench & Scrimshaw Ivory tests passed successfully.');
}
