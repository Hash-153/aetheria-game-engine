/**
 * DragonEyrieAndFlight.test.ts & FalconryAndHuntingBeasts.test.ts
 * Tests for Dragon Eyrie generation, Wing flap aerodynamic lift physics, Falconry raptors, and Taming recipes.
 */

import { DragonEyrieGenerator, DragonFlightPhysics } from '../src/procgen/dragon_eyrie/DragonEyrieGenerator';
import { HuntingCompanionsCatalog, FalconryPerchWorkbench } from '../src/gameplay/content/falconry/HuntingCompanionsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runDragonAndFalconryTests(): void {
  console.log('--- Running Dragon Eyrie & Falconry Tests ---');

  // 1. Dragon Eyrie Generator Test
  const eyrie = DragonEyrieGenerator.generateEyrie(2500.0);
  Assert.isTrue(eyrie.nests.length === 1 && eyrie.nests[0].eggCount === 3, 'Dragon eyrie nest generation mismatch');
  Assert.isTrue(eyrie.props.some(p => p.type === 'prop_dragon_gold_hoard'), 'Eyrie missing dragon gold hoard');

  // 2. Dragon Wing Flap Aerodynamic Lift Physics Test (25m wingspan @ 40 m/s flight speed)
  const lift = DragonFlightPhysics.computeWingFlapLiftNewtons(25.0, 40.0, 30.0);
  Assert.isTrue(lift > 50000, 'Dragon wing flap lift calculation mismatch (expected > 50 kN)');

  // 3. Falconry Raptors Catalog Test
  const eagle = HuntingCompanionsCatalog.RAPTORS.find(r => r.id === 'rap_imperial_golden_eagle')!;
  Assert.isTrue(eagle !== undefined && eagle.keenSightRadiusMeters === 120.0, 'Golden eagle keen sight radius mismatch');

  // 4. Falconry Training Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_golden_eagle',
    name: 'Imperial Golden Eagle',
    leatherAndFeatherIngredients: [{ itemId: 'mat_eagle_feather', count: 4 }],
    resultingCompanion: eagle,
    tamingBondScore: 92
  };

  Assert.isTrue(!FalconryPerchWorkbench.trainCompanion(testRecipe, inv), 'Taming should fail with missing eagle feathers');

  inv.addItem({ id: 'mat_eagle_feather', name: 'Eagle Feather', description: '', category: 3, rarity: 'Rare' as any, maxStack: 99, buyPrice: 25, sellPrice: 12, icon: '🪶' }, 4);
  Assert.isTrue(FalconryPerchWorkbench.trainCompanion(testRecipe, inv), 'Taming failed with valid feathers');
  Assert.isTrue(inv.getItemCount('rap_golden_eagle_item') === 1, 'Trained raptor not found in inventory');

  console.log('✓ All Dragon Eyrie & Falconry tests passed successfully.');
}
