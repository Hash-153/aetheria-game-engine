/**
 * MagneticAbyssAndLorentz.test.ts & MagnetiteCraftingAndPolarity.test.ts
 * Tests for Magnetic Abyss procgen, Lorentz magnetic force vector physics, Magnetite armors, and Induction crafts.
 */

import { MagneticAbyssGenerator, LorentzMagneticForceAndLevitationPhysics } from '../src/procgen/magnetic_abyss/MagneticAbyssGenerator';
import { MagnetiteArtifactsCatalog, MagneticPolarityInductionBench } from '../src/gameplay/content/magnetite_crafting/MagnetiteArtifactsCatalog';
import { Vector3 } from '../src/core/math/Vector3';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMagneticAndLorentzTests(): void {
  console.log('--- Running Magnetic Abyss & Magnetite Crafting Tests ---');

  // 1. Magnetic Abyss Generator Test
  const abyss = MagneticAbyssGenerator.generateAbyss(8);
  Assert.isTrue(abyss.monoliths.length === 8, 'Abyss failed to generate 8 floating monoliths');
  Assert.isTrue(abyss.props.some(p => p.type === 'prop_superconducting_lodestone_core'), 'Abyss missing superconducting lodestone core');

  // 2. Lorentz Force Vector Physics Test (v = (0, 10, 0), B = (0, 0, 2), q = 1 -> vxB = (20, 0, 0))
  const fLorentz = LorentzMagneticForceAndLevitationPhysics.computeLorentzForce(
    1.0,
    new Vector3(0, 0, 0),
    new Vector3(0, 10, 0),
    new Vector3(0, 0, 2)
  );
  Assert.isTrue(fLorentz.x === 20 && fLorentz.y === 0 && fLorentz.z === 0, 'Lorentz force vector cross product mismatch');

  // 3. Magnetite Artifacts Catalog Test
  const juggernautPlate = MagnetiteArtifactsCatalog.ARTIFACTS.find(a => a.id === 'arm_plate_magnetic_juggernaut')!;
  Assert.isTrue(juggernautPlate !== undefined && juggernautPlate.stats?.defense === 130, 'Juggernaut plate defense stats mismatch');

  // 4. Magnetic Induction Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_juggernaut_plate',
    name: 'Magnetic Juggernaut Plate',
    lodestoneAndCopperIngredients: [{ itemId: 'mat_polarized_lodestone_ore', count: 4 }],
    resultingArtifact: juggernautPlate,
    coilInductionFrequencyKhz: 150
  };

  Assert.isTrue(!MagneticPolarityInductionBench.polarizeMagnetiteGear(testRecipe, inv), 'Induction should fail with missing lodestone ores');

  inv.addItem({ id: 'mat_polarized_lodestone_ore', name: 'Polarized Lodestone Ore', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 140, sellPrice: 70, icon: '🧲' }, 4);
  Assert.isTrue(MagneticPolarityInductionBench.polarizeMagnetiteGear(testRecipe, inv), 'Induction failed with valid lodestone ores');
  Assert.isTrue(inv.getItemCount('arm_plate_magnetic_juggernaut') === 1, 'Polarized plate artifact not found in inventory');

  console.log('✓ All Magnetic Abyss & Magnetite Crafting tests passed successfully.');
}
