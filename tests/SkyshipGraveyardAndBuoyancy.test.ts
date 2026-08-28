/**
 * SkyshipGraveyardAndBuoyancy.test.ts & AeronautRiggingAndGliders.test.ts
 * Tests for Skyship Graveyard procgen, Aerostat Archimedes lift physics, Glider gear, and Rigging crafts.
 */

import { SkyshipGraveyardGenerator, AerostatLiftAndRupturePhysics } from '../src/procgen/skyship_graveyard/SkyshipGraveyardGenerator';
import { AeronautGearCatalog, AeronautRiggingStation } from '../src/gameplay/content/aeronaut_rigging/AeronautGearCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSkyshipAndAeronautTests(): void {
  console.log('--- Running Skyship Graveyard & Aeronaut Tests ---');

  // 1. Skyship Graveyard Generator Test
  const graveyard = SkyshipGraveyardGenerator.generateGraveyard(5);
  Assert.isTrue(graveyard.hulks.length === 5, 'Skyship graveyard failed to generate 5 airship hulks');
  Assert.isTrue(graveyard.props.some(p => p.type === 'prop_sunken_dreadnought_bridge'), 'Graveyard missing central dreadnought bridge');

  // 2. Aerostat Buoyant Lift Force Physics Test (10000 m3 helium gas lifting 5000 kg structure)
  const netLift = AerostatLiftAndRupturePhysics.computeNetBuoyantLiftNewtons(10000, 5000);
  Assert.isTrue(netLift > 40000, 'Aerostat net buoyant lift calculation mismatch (expected positive upward lift)');

  // 3. Aeronaut Gear Catalog Test
  const wings = AeronautGearCatalog.GEAR.find(g => g.id === 'arm_stratosphere_wings')!;
  Assert.isTrue(wings !== undefined && wings.stats?.speed === 40, 'Stratosphere wings stats mismatch');

  // 4. Aeronaut Rigging Station Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_stratosphere_wings',
    name: 'Stratosphere Wings',
    silkAndStrutIngredients: [{ itemId: 'mat_void_silk', count: 6 }],
    resultingGear: wings,
    windTunnelBalanceScore: 97
  };

  Assert.isTrue(!AeronautRiggingStation.craftAeronautGear(testRecipe, inv), 'Crafting should fail with missing void silk');

  inv.addItem({ id: 'mat_void_silk', name: 'Void Silk Spool', description: '', category: 3, rarity: 'Legendary' as any, maxStack: 99, buyPrice: 50, sellPrice: 25, icon: '🧵' }, 6);
  Assert.isTrue(AeronautRiggingStation.craftAeronautGear(testRecipe, inv), 'Crafting failed with valid void silk');
  Assert.isTrue(inv.getItemCount('arm_stratosphere_wings') === 1, 'Crafted wings not found in inventory');

  console.log('✓ All Skyship Graveyard & Aeronaut tests passed successfully.');
}
