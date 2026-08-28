/**
 * NecroSpireAndGargoyles.test.ts & HemomancyAndBloodAlchemy.test.ts
 * Tests for Necro-Spire procgen, Gargoyle dive aerodynamics, Hemomancy items, and Distillation.
 */

import { NecroSpireGenerator, GargoylePerchAerodynamicsPhysics } from '../src/procgen/necro_spire/NecroSpireGenerator';
import { BloodVialsCatalog, HemomancyDistilleryStation } from '../src/gameplay/content/hemomancy/BloodVialsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSpireAndHemomancyTests(): void {
  console.log('--- Running Necro-Spire & Hemomancy Tests ---');

  // 1. Necro-Spire Generator Test
  const spire = NecroSpireGenerator.generateSpire(8, 25.0);
  Assert.isTrue(spire.floors.length === 8, 'Necro-spire failed to generate 8 spiral floors');
  Assert.isTrue(spire.props.some(p => p.type === 'prop_lich_summoning_altar'), 'Spire missing central lich altar');

  // 2. Gargoyle Dive Aerodynamic Drag Physics Test (50 m/s dive, 1.8 m2 frontal area)
  const dragForce = GargoylePerchAerodynamicsPhysics.computeGargoyleDiveDragNewtons(50.0, 1.8, 0.45);
  Assert.isTrue(dragForce > 1000, 'Gargoyle dive drag force calculation mismatch');

  // 3. Blood Vials Catalog Test
  const kris = BloodVialsCatalog.VIALS.find(v => v.id === 'wep_blood_forged_kris')!;
  Assert.isTrue(kris !== undefined && kris.stats?.attack === 95, 'Blood kris attack stats mismatch');

  // 4. Hemomancy Distillery Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_vampire_phial',
    name: 'Vampire Lord Phial',
    bloodIngredients: [{ itemId: 'mat_vampire_blood_vial', count: 3 }],
    resultingProduct: BloodVialsCatalog.VIALS[0],
    distillationPurityScore: 99
  };

  Assert.isTrue(!HemomancyDistilleryStation.distillBloodPotion(testRecipe, inv), 'Distillation should fail with missing blood vials');

  inv.addItem({ id: 'mat_vampire_blood_vial', name: 'Vampire Blood Vial', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 50, sellPrice: 25, icon: '🩸' }, 3);
  Assert.isTrue(HemomancyDistilleryStation.distillBloodPotion(testRecipe, inv), 'Distillation failed with valid blood vials');
  Assert.isTrue(inv.getItemCount('con_vampire_lord_phial') === 1, 'Distilled potion not found in inventory');

  console.log('✓ All Necro-Spire & Hemomancy tests passed successfully.');
}
