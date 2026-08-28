/**
 * LootDropTables.test.ts
 * Tests for Undead & Demon Drop tables over simulated monster kill batches.
 */

import { UndeadDropTables, DemonDropTables } from '../src/gameplay/content/loot_tables/UndeadDropTables';
import { BossGuaranteedDrops } from '../src/gameplay/content/loot_tables/BossGuaranteedDrops';
import { Assert } from '../src/core/diagnostics/Assert';

export function runLootTableTests(): void {
  console.log('--- Running Loot Drop Tables Tests ---');

  // 1. Skeleton Loot Table Drop Simulation
  const skelTable = UndeadDropTables.getSkeletonLootTable();
  const drops = skelTable.rollDrops();
  Assert.isTrue(drops.length >= 1, 'Skeleton loot table failed to produce items');

  // 2. Boss Guaranteed Drops Test
  const lichGuaranteed = BossGuaranteedDrops.getGuaranteedDrops('mon_lich_archon');
  Assert.isTrue(lichGuaranteed.includes('wpn_steel_claymore'), 'Lich boss missing guaranteed claymore drop');

  // 3. Demon Drop Table Test
  const impTable = DemonDropTables.getBrimstoneImpTable();
  const impDrops = impTable.rollDrops();
  Assert.isTrue(impDrops.length >= 1, 'Brimstone imp loot table failed to produce drops');

  console.log('✓ All Loot Drop Tables tests passed successfully.');
}
