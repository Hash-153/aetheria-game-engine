/**
 * GlobalMonumentBuilder.test.ts
 * Tests for Server-Wide Cooperative World Monument Material Contributions and Milestone Unlocks.
 */

import { GlobalMonumentBuilder } from '../src/network/monument_construction/GlobalMonumentBuilder';
import { Assert } from '../src/core/diagnostics/Assert';

export function runMonumentBuilderTests(): void {
  console.log('--- Running Global Monument Builder Tests ---');

  // 1. Material Contribution & Progress Percentage Test
  const builder = new GlobalMonumentBuilder();
  const c1 = builder.contributeMaterials('p_builder_1', 10000, 5000); // 10% stone, 10% iron -> 10% total
  Assert.isTrue(!c1.completed && c1.currentPct === 10.0, 'Monument progress percentage mismatch (expected 10%)');

  // 2. Contributor Leaderboard Points Test (10000 stone + 5000 iron*2 = 20000 pts)
  Assert.isTrue(builder.contributors.get('p_builder_1') === 20000, 'Contributor points calculation mismatch');

  // 3. Final Milestone Completion Test
  const cFinal = builder.contributeMaterials('p_builder_2', 90000, 45000);
  Assert.isTrue(cFinal.completed && builder.isMonumentCompleted && cFinal.currentPct === 100.0, 'Monument failed to complete upon reaching 100k stone and 50k iron');

  console.log('✓ All Global Monument Builder tests passed successfully.');
}
