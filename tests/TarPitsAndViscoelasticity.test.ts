/**
 * TarPitsAndViscoelasticity.test.ts & PitchCraftingAndNaphtha.test.ts
 * Tests for Tar Pits procgen, Maxwell viscoelasticity, Pitch armors, and Retort distillation crafts.
 */

import { TarPitsGenerator, BitumenViscoelasticityAndCombustionPhysics } from '../src/procgen/tar_pits/TarPitsGenerator';
import { PitchArtifactsCatalog, BitumenDistillationStation } from '../src/gameplay/content/pitch_crafting/PitchArtifactsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runTarAndPitchTests(): void {
  console.log('--- Running Tar Pits & Pitch Crafting Tests ---');

  // 1. Tar Pits Generator Test
  const pits = TarPitsGenerator.generatePits(7);
  Assert.isTrue(pits.cauldrons.length === 7, 'Tar pits failed to generate 7 asphalt cauldrons');
  Assert.isTrue(pits.props.some(p => p.type === 'prop_megalodon_fossil_scaffold'), 'Tar pits missing megalodon scaffold');

  // 2. Maxwell Viscoelastic Stress Relaxation Physics Test (sigma0=50 kPa, t=10s, tau=25s -> sigma(10) ~= 33.5 kPa)
  const stressPa = BitumenViscoelasticityAndCombustionPhysics.computeStressRelaxationPa(50000, 10, 25);
  Assert.isTrue(stressPa > 30000 && stressPa < 36000, 'Maxwell stress relaxation calculation mismatch');

  // 3. Pitch Artifacts Catalog Test
  const greekFire = PitchArtifactsCatalog.ARTIFACTS.find(a => a.id === 'con_flask_eternal_greek_fire')!;
  Assert.isTrue(greekFire !== undefined && greekFire.stats?.attack === 90, 'Greek fire flask attack stats mismatch');

  // 4. Bitumen Distillation Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_greek_fire',
    name: 'Eternal Greek Fire',
    bitumenAndSulfurIngredients: [{ itemId: 'mat_distilled_naphtha_flask', count: 3 }],
    resultingProduct: greekFire,
    retortCondenserTempCelsius: 350
  };

  Assert.isTrue(!BitumenDistillationStation.distillPitchFlask(testRecipe, inv), 'Distillation should fail with missing naphtha flasks');

  inv.addItem({ id: 'mat_distilled_naphtha_flask', name: 'Distilled Naphtha Flask', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 90, sellPrice: 45, icon: '🧪' }, 3);
  Assert.isTrue(BitumenDistillationStation.distillPitchFlask(testRecipe, inv), 'Distillation failed with valid naphtha flasks');
  Assert.isTrue(inv.getItemCount('con_flask_eternal_greek_fire') === 1, 'Distilled greek fire artifact not found in inventory');

  console.log('✓ All Tar Pits & Pitch Crafting tests passed successfully.');
}
