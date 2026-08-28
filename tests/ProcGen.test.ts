/**
 * ProcGen.test.ts
 * Tests for Cellular Automata, BSP Dungeons, and Loot Tables.
 */

import { CellularAutomata } from '../src/procgen/CellularAutomata';
import { BSPDungeon } from '../src/procgen/BSPDungeon';
import { LootTable } from '../src/procgen/LootTableGenerator';
import { Assert } from '../src/core/diagnostics/Assert';

export function runProcGenTests(): void {
  console.log('--- Running ProcGen Tests ---');

  // 1. Cellular Automata
  const ca = new CellularAutomata(30, 20, 0.45);
  const caveGrid = ca.generate(4, 42);
  Assert.isTrue(caveGrid.length === 20 && caveGrid[0].length === 30, 'Cellular Automata invalid grid dimensions');

  // 2. BSP Dungeon
  const bsp = new BSPDungeon(40, 40);
  const dungeonGrid = bsp.generate(3);
  Assert.isTrue(bsp.rooms.length > 0, 'BSP failed to generate rooms');
  Assert.isTrue(dungeonGrid.length === 40, 'BSP invalid grid size');

  // 3. Loot Table Generator
  const lootTable = new LootTable('chest_loot', 3);
  lootTable.addEntry('gold_coins', 100, 10, 50);
  lootTable.addEntry('iron_sword', 20, 1, 1);

  const drops = lootTable.roll();
  Assert.isTrue(drops.length === 3, 'LootTable roll count mismatch');

  console.log('✓ All ProcGen tests passed successfully.');
}
