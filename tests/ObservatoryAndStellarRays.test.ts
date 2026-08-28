/**
 * ObservatoryAndStellarRays.test.ts & MasonryAndStatues.test.ts
 * Tests for Observatory domes, Snell's Law Diamond Ray Refraction, Monument crafting, and Buff auras.
 */

import { ObservatoryDomeGenerator, StellarRefractionPhysics } from '../src/procgen/observatory/ObservatoryDomeGenerator';
import { StoneSculpturesCatalog, MasonryChiselWorkbench } from '../src/gameplay/content/masonry/StoneSculpturesCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runObservatoryAndMasonryTests(): void {
  console.log('--- Running Observatory & Masonry Tests ---');

  // 1. Observatory Dome Generator Test
  const obs = ObservatoryDomeGenerator.generateObservatory(25.0);
  Assert.isTrue(obs.lenses.length === 1 && obs.lenses[0].refractiveIndex === 2.42, 'Observatory diamond lens setup mismatch');
  Assert.isTrue(obs.props.some(p => p.type === 'prop_grand_brass_telescope'), 'Observatory missing brass telescope');

  // 2. Snell's Law Optical Refraction Test (Air n=1.0 to Diamond n=2.42 at 30 deg incidence)
  const theta1 = (30 * Math.PI) / 180;
  const theta2 = StellarRefractionPhysics.computeRefractedAngleRad(theta1, 1.0, 2.42);
  Assert.isTrue(theta2 !== null && theta2 < theta1, 'Snell law refraction angle calculation mismatch');

  // 3. Stone Sculptures Catalog Test
  const paladinMon = StoneSculpturesCatalog.MONUMENTS.find(m => m.id === 'mon_victorious_paladin')!;
  Assert.isTrue(paladinMon !== undefined && paladinMon.auraRadiusMeters === 50.0, 'Paladin monument aura radius mismatch');

  // 4. Masonry Chisel Workbench Carving Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_paladin_mon',
    name: 'Paladin Monument',
    stoneBlocks: [{ itemId: 'mat_white_marble', count: 6 }],
    resultingMonument: paladinMon,
    carvingPrecisionScore: 95
  };

  Assert.isTrue(!MasonryChiselWorkbench.carveMonument(testRecipe, inv), 'Carving should fail with missing marble blocks');

  inv.addItem({ id: 'mat_white_marble', name: 'White Marble Block', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 40, sellPrice: 20, icon: '🏛️' }, 6);
  Assert.isTrue(MasonryChiselWorkbench.carveMonument(testRecipe, inv), 'Carving failed with valid marble blocks');
  Assert.isTrue(inv.getItemCount('mon_paladin_item') === 1, 'Carved monument not found in inventory');

  console.log('✓ All Observatory & Masonry tests passed successfully.');
}
