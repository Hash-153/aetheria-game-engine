/**
 * LeyLineConquestWars.test.ts
 * Tests for Megalithic Ley-Line Territory Capture and Point Accumulation.
 */

import { LeyLineConquestManager } from '../src/network/leyline_conquest/LeyLineConquestManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runLeyLineConquestTests(): void {
  console.log('--- Running Ley-Line Conquest War Tests ---');

  // 1. Initial State Test
  const war = new LeyLineConquestManager();
  const heelNode = war.nodes.get('node_heel_stone')!;
  Assert.isTrue(heelNode.controllingFaction === 'NEUTRAL', 'Heel stone should be neutral by default');

  // 2. Node Capture Test (Solar Alliance captures node)
  war.captureNode('node_heel_stone', 'SOLAR_ALLIANCE', 50);
  Assert.isTrue(!war.nodes.get('node_heel_stone')!.controllingFaction.includes('SOLAR'), 'Node should not be captured at 50%');

  const cap2 = war.captureNode('node_heel_stone', 'SOLAR_ALLIANCE', 50);
  Assert.isTrue(cap2.captured && heelNode.controllingFaction === 'SOLAR_ALLIANCE', 'Node failed to capture for Solar Alliance at 100%');

  // 3. Point Ticking Test
  war.tickPoints();
  Assert.isTrue(war.solarTotalPoints === 10 && war.lunarTotalPoints === 0, 'Solar faction points failed to tick up');

  console.log('✓ All Ley-Line Conquest War tests passed successfully.');
}
