/**
 * ChthonicUnderworldAndStyx.test.ts & ChthonicRelicsAndMinting.test.ts
 * Tests for River Styx underworld caverns, Spectral drag physics, Obol relics, and Soul Coin Minting.
 */

import { ChthonicUnderworldGenerator, RiverStyxBuoyancyPhysics } from '../src/procgen/chthonic_underworld/ChthonicUnderworldGenerator';
import { ChthonicRelicsCatalog, SoulCoinMintingForge } from '../src/gameplay/content/chthonic_relics/ChthonicRelicsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runChthonicAndRelicTests(): void {
  console.log('--- Running Chthonic Underworld & Relics Tests ---');

  // 1. Underworld Cavern Generator Test
  const underworld = ChthonicUnderworldGenerator.generateUnderworld(200.0);
  Assert.isTrue(underworld.docks.length === 2, 'Underworld failed to spawn 2 Styx ferry docks');
  Assert.isTrue(underworld.props.some(p => p.type === 'prop_chthonic_judge_tribunal'), 'Underworld missing judgment tribunal');

  // 2. River Styx Viscous Soul Drag Physics Test
  const dragForce = RiverStyxBuoyancyPhysics.computeSpectralDragForceNewtons(3.0, 5.0, 2.5);
  Assert.isTrue(dragForce > 1000, 'Spectral drag force calculation mismatch in River Styx');

  // 3. Chthonic Relics Catalog Test
  const helm = ChthonicRelicsCatalog.RELICS.find(r => r.id === 'arm_helm_of_hades')!;
  Assert.isTrue(helm !== undefined && helm.stats?.defense === 120, 'Helm of Hades defense stats mismatch');

  // 4. Soul Coin Minting Forge Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_hades_helm',
    name: 'Helm of Hades',
    spectralGoldIngredients: [{ itemId: 'mat_spectral_gold', count: 5 }],
    resultingRelic: helm,
    mintingStampingPressureTons: 150
  };

  Assert.isTrue(!SoulCoinMintingForge.mintSoulCoin(testRecipe, inv), 'Minting should fail with missing spectral gold');

  inv.addItem({ id: 'mat_spectral_gold', name: 'Spectral Gold Ingot', description: '', category: 3, rarity: 'Mythic' as any, maxStack: 99, buyPrice: 200, sellPrice: 100, icon: '🪙' }, 5);
  Assert.isTrue(SoulCoinMintingForge.mintSoulCoin(testRecipe, inv), 'Minting failed with valid spectral gold');
  Assert.isTrue(inv.getItemCount('arm_helm_of_hades') === 1, 'Minted relic not found in inventory');

  console.log('✓ All Chthonic Underworld & Relics tests passed successfully.');
}
