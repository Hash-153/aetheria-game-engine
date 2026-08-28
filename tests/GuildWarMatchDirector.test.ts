/**
 * GuildWarMatchDirector.test.ts
 * Tests for 25v25 GvG Fortress Siege Match victory point ticks and winner determination.
 */

import { GuildWarMatchDirector } from '../src/network/guild_wars/GuildWarMatchDirector';
import { Assert } from '../src/core/diagnostics/Assert';

export function runGuildWarTests(): void {
  console.log('--- Running Guild Wars GvG Tests ---');

  // 1. Match Director Initialization Test
  const gvg = new GuildWarMatchDirector('guild_knights', 'guild_dragons');
  Assert.isTrue(gvg.scoreA === 0 && gvg.scoreB === 0, 'Initial scores should be 0');

  // 2. Control Point Node Ticker Test (Guild A controls 3 nodes, Guild B controls 1 node)
  gvg.nodesControlledByA = 3;
  gvg.nodesControlledByB = 1;

  gvg.updateMatchTick(10.0); // 10 seconds elapsed
  Assert.isTrue(gvg.scoreA === 300, 'Guild A score calculation mismatch (expected 300)');
  Assert.isTrue(gvg.scoreB === 100, 'Guild B score calculation mismatch (expected 100)');

  // 3. Victory Condition Test (Target 2000 points)
  gvg.updateMatchTick(60.0); // 60s * 30 pts/s = +1800 pts -> 2100 total
  Assert.isTrue(gvg.isMatchOver && gvg.winnerGuildId === 'guild_knights', 'Guild A failed to be declared winner upon reaching 2000 points');

  console.log('✓ All Guild Wars GvG tests passed successfully.');
}
