/**
 * ArenaMatchDirector.test.ts
 * Tests for Competitive Gladiatorial 3v3 Arena Matches, Dampening Overtime, and Team Victory conditions.
 */

import { ArenaMatchDirector, ArenaCombatant, ArenaMapLayouts } from '../src/network/arena/ArenaMatchDirector';
import { Vector2 } from '../src/core/math/Vector2';
import { Assert } from '../src/core/diagnostics/Assert';

export function runArenaMatchTests(): void {
  console.log('--- Running Arena Match Director Tests ---');

  // 1. Arena Match Director 3v3 Setup
  const director = new ArenaMatchDirector();
  const c1: ArenaCombatant = { playerId: 'p1', team: 'GOLD', health: 1000, maxHealth: 1000, isAlive: true, position: new Vector2(-20, 0) };
  const c2: ArenaCombatant = { playerId: 'p2', team: 'CRIMSON', health: 1000, maxHealth: 1000, isAlive: true, position: new Vector2(20, 0) };

  director.addCombatant(c1);
  director.addCombatant(c2);

  // 2. Overtime Dampening Test (Simulate 180s match = 60s overtime -> +6% dampening)
  director.update(180.0);
  Assert.isTrue(director.dampeningPct === 0.06, 'Arena healing dampening calculation mismatch');
  Assert.isTrue(!director.isMatchOver, 'Match should not be over while both combatants alive');

  // 3. Victory Condition Test
  c2.isAlive = false;
  director.update(1.0);
  Assert.isTrue(director.isMatchOver && director.winningTeam === 'GOLD', 'Arena match failed to award victory to GOLD team');

  // 4. Arena Pillars Layout Test
  const pillars = ArenaMapLayouts.getNagrandRingLayout();
  Assert.isTrue(pillars.length === 4, 'Nagrand arena should have 4 line-of-sight pillars');

  console.log('✓ All Arena Match Director tests passed successfully.');
}
