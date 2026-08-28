/**
 * InsectoidHiveAndAcid.test.ts & ChitinCraftingAndArmor.test.ts
 * Tests for Insectoid Hive procgen, Non-Newtonian acid viscosity, Chitin items, and Molding.
 */

import { InsectoidHiveGenerator, ChitinFluidViscosityAndAcidPhysics } from '../src/procgen/insectoid_hive/InsectoidHiveGenerator';
import { ChitinPlatesCatalog, ChitinMoldingFurnace } from '../src/gameplay/content/chitin_crafting/ChitinPlatesCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runHiveAndChitinTests(): void {
  console.log('--- Running Insectoid Hive & Chitin Crafting Tests ---');

  // 1. Insectoid Hive Generator Test
  const hive = InsectoidHiveGenerator.generateHive(7);
  Assert.isTrue(hive.chambers.length === 7, 'Hive failed to generate 7 honeycomb chambers');
  Assert.isTrue(hive.props.some(p => p.type === 'prop_hive_queen_brood_throne'), 'Hive missing queen brood throne');

  // 2. Non-Newtonian Power-Law Acid Viscosity Physics Test (Shear rate 100 s^-1, K=4.5, n=0.65 -> tau = 4.5 * 100^0.65 ~= 89.8 Pa)
  const shearStress = ChitinFluidViscosityAndAcidPhysics.computeAcidShearStressPa(100.0, 4.5, 0.65);
  Assert.isTrue(shearStress > 80.0 && shearStress < 100.0, 'Non-Newtonian acid shear stress calculation mismatch');

  // 3. Chitin Plates Catalog Test
  const carapace = ChitinPlatesCatalog.PLATES.find(p => p.id === 'arm_hive_colossus_carapace')!;
  Assert.isTrue(carapace !== undefined && carapace.stats?.defense === 120, 'Hive colossus carapace defense mismatch');

  // 4. Chitin Molding Furnace Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_hive_carapace',
    name: 'Hive Colossus Carapace',
    chitinAndResinIngredients: [{ itemId: 'mat_hardened_chitin_plate', count: 5 }],
    resultingGear: carapace,
    moldingPressureTons: 200
  };

  Assert.isTrue(!ChitinMoldingFurnace.moldChitinArmor(testRecipe, inv), 'Molding should fail with missing chitin plates');

  inv.addItem({ id: 'mat_hardened_chitin_plate', name: 'Hardened Chitin Plate', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 100, sellPrice: 50, icon: '🪲' }, 5);
  Assert.isTrue(ChitinMoldingFurnace.moldChitinArmor(testRecipe, inv), 'Molding failed with valid chitin plates');
  Assert.isTrue(inv.getItemCount('arm_hive_colossus_carapace') === 1, 'Molded carapace not found in inventory');

  console.log('✓ All Insectoid Hive & Chitin Crafting tests passed successfully.');
}
