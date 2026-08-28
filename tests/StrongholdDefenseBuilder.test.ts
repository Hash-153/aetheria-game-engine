/**
 * StrongholdDefenseBuilder.test.ts
 * Tests for Guild Stronghold Turret defense placement and Asynchronous Siege Raid simulations.
 */

import { StrongholdDefenseBuilder, StrongholdRaidSimulator } from '../src/network/stronghold/StrongholdDefenseBuilder';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runStrongholdTests(): void {
  console.log('--- Running Stronghold Defense Tests ---');

  // 1. Stronghold Defense Placement Test
  const builder = new StrongholdDefenseBuilder('guild_alpha');
  Assert.isTrue(builder.defenseBudgetPoints === 500, 'Initial defense budget should be 500 points');

  const p1 = builder.placeDefense('FLAME_TURRET', new Vector2(10, 10)); // 150 pts
  const p2 = builder.placeDefense('ARCHER_TOWER', new Vector2(-10, 10)); // 100 pts
  Assert.isTrue(p1 && p2 && builder.defenses.length === 2, 'Failed to place stronghold defenses');
  Assert.isTrue(builder.defenseBudgetPoints === 250, 'Defense budget deduction mismatch');

  // 2. Siege Raid Simulation Test
  // Defender power ~ (400 + 60*5) + (400 + 35*5) = 700 + 575 = 1275
  const weakAttack = StrongholdRaidSimulator.simulateSiege(builder, 500);
  Assert.isTrue(!weakAttack.victory, 'Weak attacker should fail against fortified stronghold');

  const strongAttack = StrongholdRaidSimulator.simulateSiege(builder, 3000);
  Assert.isTrue(strongAttack.victory && strongAttack.ratingDelta === 32, 'Overwhelming attacker should conquer stronghold');

  console.log('✓ All Stronghold Defense tests passed successfully.');
}
