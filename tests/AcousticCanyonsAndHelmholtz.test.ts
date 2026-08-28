/**
 * AcousticCanyonsAndHelmholtz.test.ts & AcousticLutherieAndInstruments.test.ts
 * Tests for Acoustic Canyons procgen, Helmholtz resonance cavity math, Resonant lyres, and Lutherie crafts.
 */

import { AcousticCanyonsGenerator, HelmholtzResonanceAndDopplerAcousticPhysics } from '../src/procgen/acoustic_canyons/AcousticCanyonsGenerator';
import { AcousticInstrumentsCatalog, LuthierWoodCarvingWorkbench } from '../src/gameplay/content/acoustic_lutherie/AcousticInstrumentsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runAcousticAndLutherieTests(): void {
  console.log('--- Running Acoustic Canyons & Lutherie Tests ---');

  // 1. Acoustic Canyons Generator Test
  const canyons = AcousticCanyonsGenerator.generateCanyons(8);
  Assert.isTrue(canyons.pipes.length === 8, 'Canyons failed to generate 8 resonant pipes');
  Assert.isTrue(canyons.props.some(p => p.type === 'prop_giant_quartz_tuning_fork'), 'Canyons missing central quartz tuning fork');

  // 2. Helmholtz Resonator Frequency Physics Test (Neck area 0.05 m2, Volume 1.2 m3, Neck length 0.4m -> ~17.6 Hz)
  const fHelmholtz = HelmholtzResonanceAndDopplerAcousticPhysics.computeHelmholtzFrequencyHz(0.05, 1.2, 0.4);
  Assert.isTrue(fHelmholtz > 15.0 && fHelmholtz < 22.0, 'Helmholtz resonance frequency calculation mismatch');

  // 3. Acoustic Instruments Catalog Test
  const sirenLyre = AcousticInstrumentsCatalog.INSTRUMENTS.find(i => i.id === 'wep_lyre_sirens_call')!;
  Assert.isTrue(sirenLyre !== undefined && sirenLyre.stats?.attack === 85, 'Siren lyre attack stats mismatch');

  // 4. Lutherie Wood Carving Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_siren_lyre',
    name: 'Siren Lyre',
    spruceAndGutIngredients: [{ itemId: 'mat_alpine_resonance_spruce', count: 3 }],
    resultingInstrument: sirenLyre,
    tapTuningFrequencyHz: 440
  };

  Assert.isTrue(!LuthierWoodCarvingWorkbench.carveInstrument(testRecipe, inv), 'Carving should fail with missing resonance spruce');

  inv.addItem({ id: 'mat_alpine_resonance_spruce', name: 'Alpine Resonance Spruce Plank', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 110, sellPrice: 55, icon: '🪵' }, 3);
  Assert.isTrue(LuthierWoodCarvingWorkbench.carveInstrument(testRecipe, inv), 'Carving failed with valid resonance spruce');
  Assert.isTrue(inv.getItemCount('wep_lyre_sirens_call') === 1, 'Carved lyre artifact not found in inventory');

  console.log('✓ All Acoustic Canyons & Lutherie tests passed successfully.');
}
