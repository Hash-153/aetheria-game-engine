/**
 * AncientRelics.test.ts
 * Tests for Ancient Mythic Relic catalog stats and activatable power cooldowns.
 */

import { AncientRelicsCatalog, RelicActiveAbilities } from '../src/gameplay/content/relics/AncientRelicsCatalog';
import { Assert } from '../src/core/diagnostics/Assert';

export function runRelicTests(): void {
  console.log('--- Running Ancient Relics Tests ---');

  // 1. Relic Catalog Tests
  Assert.isTrue(AncientRelicsCatalog.RELICS.length >= 3, 'Ancient Relics catalog missing items');
  const stone = AncientRelicsCatalog.RELICS.find(r => r.id === 'rel_philosophers_stone');
  Assert.isTrue(stone !== undefined && stone.stats?.mana === 400, 'Philosopher stone stats mismatch');

  // 2. Relic Active Powers Test
  Assert.isTrue(RelicActiveAbilities.RELIC_POWERS.length >= 1, 'Relic powers catalog missing skills');
  const gjallarhorn = RelicActiveAbilities.RELIC_POWERS[0];
  Assert.isTrue(gjallarhorn.cooldown === 180.0, 'Gjallarhorn cooldown mismatch');

  console.log('✓ All Ancient Relics tests passed successfully.');
}
