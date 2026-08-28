/**
 * CoralLabyrinthAndSirens.test.ts & ShellcraftAndPearls.test.ts
 * Tests for Coral Reef Labyrinths, Saltwater Acoustic Speeds, Pearl relics, and Shellcrafting.
 */

import { CoralLabyrinthGenerator, SirenAcousticHydrophonePhysics } from '../src/procgen/coral_labyrinth/CoralLabyrinthGenerator';
import { EnchantedPearlsCatalog, ShellcraftingLapidaryWorkbench } from '../src/gameplay/content/shellcraft/EnchantedPearlsCatalog';
import { Inventory } from '../src/gameplay/inventory/Inventory';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCoralAndShellcraftTests(): void {
  console.log('--- Running Coral Labyrinth & Shellcraft Tests ---');

  // 1. Coral Labyrinth Generator Test
  const coralMaze = CoralLabyrinthGenerator.generateCoralMaze(8, 10.0);
  Assert.isTrue(coralMaze.walls.length > 0, 'Coral labyrinth failed to spawn wall segments');
  Assert.isTrue(coralMaze.props.some(p => p.type === 'prop_siren_singing_stone'), 'Maze missing siren singing stone');

  // 2. Saltwater Sound Propagation Speed Test (15 deg C, 35 ppt salinity, 300m depth -> ~1505 m/s)
  const soundSpeed = SirenAcousticHydrophonePhysics.computeSaltwaterSoundSpeedMps(15.0, 35.0, 300.0);
  Assert.isTrue(soundSpeed > 1490 && soundSpeed < 1520, 'Saltwater sound speed equation calculation mismatch');

  // 3. Enchanted Pearls Catalog Test
  const blackPearl = EnchantedPearlsCatalog.PEARLS.find(p => p.id === 'acc_abyssal_black_pearl')!;
  Assert.isTrue(blackPearl !== undefined && blackPearl.stats?.mana === 400, 'Black pearl mana stats mismatch');

  // 4. Shellcrafting Lapidary Crafting Test
  const inv = new Inventory(10);
  const testRecipe = {
    id: 'rcp_black_pearl',
    name: 'Black Pearl Charm',
    shellAndPearlIngredients: [{ itemId: 'mat_abalone_nacre', count: 3 }],
    resultingItem: blackPearl,
    nacreLusterScore: 95
  };

  Assert.isTrue(!ShellcraftingLapidaryWorkbench.polishShellRelic(testRecipe, inv), 'Crafting should fail with missing nacre');

  inv.addItem({ id: 'mat_abalone_nacre', name: 'Abalone Nacre Flake', description: '', category: 3, rarity: 'Epic' as any, maxStack: 99, buyPrice: 40, sellPrice: 20, icon: '🦪' }, 3);
  Assert.isTrue(ShellcraftingLapidaryWorkbench.polishShellRelic(testRecipe, inv), 'Crafting failed with valid nacre');
  Assert.isTrue(inv.getItemCount('acc_abyssal_black_pearl') === 1, 'Polished pearl relic not found in inventory');

  console.log('✓ All Coral Labyrinth & Shellcraft tests passed successfully.');
}
