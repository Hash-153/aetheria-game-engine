/**
 * Combat.test.ts
 * Tests for StatFormulas, CharacterStats, and Damage calculation.
 */

import { CharacterStats } from '../src/gameplay/stats/CharacterStats';
import { StatFormulas } from '../src/gameplay/stats/StatFormulas';
import { Assert } from '../src/core/diagnostics/Assert';

export function runCombatTests(): void {
  console.log('--- Running Combat Tests ---');

  const stats = new CharacterStats();
  stats.maxHealth = 100;
  stats.health = 100;
  stats.defensePower = 50;

  // Test damage reduction
  const { damage } = StatFormulas.calculateDamage(60, stats.defensePower);
  Assert.isTrue(damage < 60 && damage > 0, 'Damage mitigation formula invalid');

  // Test vital reduction & death flag
  stats.takeDamage(120);
  Assert.isTrue(stats.health === 0 && stats.isDead, 'Health clamp and death trigger failed');

  console.log('✓ All Combat tests passed successfully.');
}
