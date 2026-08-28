/**
 * OssuaryAndBoneAcoustics.test.ts & MarrowAlchemyAndInfusions.test.ts
 * Tests for Skull-Mosaic Ossuaries, Vault Acoustic Resonance, Marrow Elixirs, and Centrifuge extraction.
 */

import { OssuaryCatacombGenerator, BoneFractureAcousticsPhysics } from '../src/procgen/ossuary/OssuaryCatacombGenerator';
import { SkeletalInfusionsCatalog, MarrowExtractionCentrifuge } from '../src/gameplay/content/marrow_alchemy/SkeletalInfusionsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runOssuaryAndMarrowTests(): void {
  console.log('--- Running Ossuary Catacombs & Marrow Alchemy Tests ---');

  // 1. Ossuary Catacombs Generator Test
  const ossuary = OssuaryCatacombGenerator.generateOssuary(80.0);
  Assert.isTrue(ossuary.niches.length >= 4, 'Ossuary failed to spawn bone wall niches');
  Assert.isTrue(ossuary.props.some(p => p.type === 'prop_ossuary_bone_altar'), 'Ossuary missing central bone altar');

  // 2. Vault Acoustic Resonance Physics Test (Reverb 3.5s in 2500m3 vault -> Gain > 0 dB)
  const acousticGain = BoneFractureAcousticsPhysics.computeVaultAcousticGainDb(3.5, 2500);
  Assert.isTrue(acousticGain > 0, 'Vault acoustic gain calculation mismatch');

  // 3. Marrow Elixirs Catalog Test
  const ironSkel = SkeletalInfusionsCatalog.ELIXIRS.find(e => e.id === 'con_elixir_iron_skeleton')!;
  Assert.isTrue(ironSkel !== undefined && ironSkel.stats?.defense === 90, 'Iron skeleton elixir defense mismatch');

  // 4. Centrifuge Marrow Extraction Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_iron_skeleton',
    name: 'Iron Skeleton Elixir',
    boneIngredients: [{ itemId: 'mat_dragon_bone', count: 2 }],
    centrifugeRpm: 4000,
    resultingElixir: ironSkel
  };

  Assert.isTrue(!MarrowExtractionCentrifuge.extractMarrowElixir(testRecipe, inv), 'Extraction should fail with missing dragon bones');

  inv.addItem({ id: 'mat_dragon_bone', name: 'Dragon Bone', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 60, sellPrice: 30, icon: '🦴' }, 2);
  Assert.isTrue(MarrowExtractionCentrifuge.extractMarrowElixir(testRecipe, inv), 'Extraction failed with valid dragon bones');
  Assert.isTrue(inv.getItemCount('con_elixir_iron_skeleton') === 1, 'Extracted marrow elixir not found in inventory');

  console.log('✓ All Ossuary Catacombs & Marrow Alchemy tests passed successfully.');
}
