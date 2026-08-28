/**
 * HedgeLabyrinthAndTraps.test.ts & ToymakingAndAutomatonPets.test.ts
 * Tests for Thorny Hedge Labyrinths, Bleed damage formulas, Clockwork Toys, and Toymaker crafting.
 */

import { HedgeLabyrinthGenerator, LabyrinthMazePhysics } from '../src/procgen/titan_labyrinth/HedgeLabyrinthGenerator';
import { ClockworkToysCatalog, ToymakerWorkbenchStation } from '../src/gameplay/content/toymaking/ClockworkToysCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runLabyrinthAndToyTests(): void {
  console.log('--- Running Titan Hedge Labyrinth & Toymaking Tests ---');

  // 1. Hedge Labyrinth Generator Test
  const lab = HedgeLabyrinthGenerator.generateLabyrinth(10, 8.0);
  Assert.isTrue(lab.walls.length > 0, 'Labyrinth failed to generate hedge wall segments');
  Assert.isTrue(lab.props.some(p => p.type === 'prop_minotaur_horns_altar'), 'Labyrinth missing minotaur altar');

  // 2. Thorny Bramble Bleed Damage Physics Test
  const bleedDamage = LabyrinthMazePhysics.computeBrambleBleedDamage(8.0, 50.0);
  Assert.isTrue(bleedDamage > 0, 'Failed to compute bramble bleed damage on high speed contact');

  // 3. Clockwork Toys Catalog Test
  const jesterToy = ClockworkToysCatalog.TOYS.find(t => t.id === 'toy_clockwork_jester')!;
  Assert.isTrue(jesterToy !== undefined && jesterToy.threatTauntRadiusMeters === 20.0, 'Clockwork jester decoy stats mismatch');

  // 4. Toymaker Workbench Assembly Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_jester_toy',
    name: 'Clockwork Jester',
    brassAndGearIngredients: [{ itemId: 'mat_brass_cogs', count: 3 }],
    resultingToy: jesterToy,
    escapementBalanceScore: 90
  };

  Assert.isTrue(!ToymakerWorkbenchStation.assembleToy(testRecipe, inv), 'Assembly should fail with missing brass cogs');

  inv.addItem({ id: 'mat_brass_cogs', name: 'Brass Cogs', description: '', category: 3, rarity: 'Common' as any, maxStack: 99, buyPrice: 20, sellPrice: 10, icon: '⚙️' }, 3);
  Assert.isTrue(ToymakerWorkbenchStation.assembleToy(testRecipe, inv), 'Assembly failed with valid brass cogs');
  Assert.isTrue(inv.getItemCount('toy_jester_item') === 1, 'Assembled toy not found in inventory');

  console.log('✓ All Titan Hedge Labyrinth & Toymaking tests passed successfully.');
}
