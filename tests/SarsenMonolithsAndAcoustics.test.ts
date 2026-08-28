/**
 * SarsenMonolithsAndAcoustics.test.ts & MegalithicRunesAndTalismans.test.ts
 * Tests for Megalithic Stone Circles, Helmholtz Acoustic Resonance, Sarsen Talismans, and Masonry Anvils.
 */

import { SarsenMonolithGenerator, MegalithicAcousticResonancePhysics } from '../src/procgen/sarsen_monoliths/SarsenMonolithGenerator';
import { MegalithicTalismansCatalog, MegalithicMasonryAnvil } from '../src/gameplay/content/megalithic_runes/MegalithicTalismansCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSarsenAndMegalithTests(): void {
  console.log('--- Running Sarsen Monoliths & Megalithic Runes Tests ---');

  // 1. Sarsen Stone Circle Generator Test
  const circle = SarsenMonolithGenerator.generateStoneCircle(30.0, 12);
  Assert.isTrue(circle.monoliths.length === 12, 'Stone circle failed to generate 12 standing stones');
  Assert.isTrue(circle.props.some(p => p.type === 'prop_central_dolmen_altar'), 'Circle missing central dolmen altar');

  // 2. Megalithic Helmholtz Resonance Frequency Physics Test (Chamber 500m3, Opening 4m2 -> ~2.8 Hz)
  const freqHz = MegalithicAcousticResonancePhysics.computeEnclosureResonanceHz(4.0, 500.0, 3.0, 343.0);
  Assert.isTrue(freqHz > 1.5 && freqHz < 5.0, 'Megalithic Helmholtz resonance calculation mismatch (infrasonic range expected)');

  // 3. Megalithic Talismans Catalog Test
  const sarsenTalisman = MegalithicTalismansCatalog.TALISMANS.find(t => t.id === 'acc_sarsen_standing_stone')!;
  Assert.isTrue(sarsenTalisman !== undefined && sarsenTalisman.stats?.defense === 110, 'Sarsen talisman defense stats mismatch');

  // 4. Megalithic Masonry Anvil Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_sarsen_talisman',
    name: 'Sarsen Talisman',
    graniteAndRuneIngredients: [{ itemId: 'mat_sarsen_granite_block', count: 2 }],
    resultingTalisman: sarsenTalisman,
    oghamChiselPrecisionScore: 94
  };

  Assert.isTrue(!MegalithicMasonryAnvil.craftMegalithicTalisman(testRecipe, inv), 'Crafting should fail with missing granite blocks');

  inv.addItem({ id: 'mat_sarsen_granite_block', name: 'Sarsen Granite Block', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 70, sellPrice: 35, icon: '🪨' }, 2);
  Assert.isTrue(MegalithicMasonryAnvil.craftMegalithicTalisman(testRecipe, inv), 'Crafting failed with valid granite blocks');
  Assert.isTrue(inv.getItemCount('acc_sarsen_standing_stone') === 1, 'Crafted talisman not found in inventory');

  console.log('✓ All Sarsen Monoliths & Megalithic Runes tests passed successfully.');
}
