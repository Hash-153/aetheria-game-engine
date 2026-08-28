/**
 * SupernovaCollapseRaidBoss.test.ts
 * Tests for 30-Player Collapsing Star Titan Raids, Magnetic Confinement, and Titan Collapse.
 */

import { SupernovaRaidManager } from '../src/network/supernova_raid/SupernovaRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSupernovaRaidTests(): void {
  console.log('--- Running Supernova Collapse Raid Boss Tests ---');

  // 1. Initial State Test
  const raid = new SupernovaRaidManager('raid_supernova_01');
  Assert.isTrue(raid.titanHealth === 40000, 'Initial titan health should be 40000');
  Assert.isTrue(!raid.isMagneticConfinementActive, 'Magnetic confinement should be inactive initially');

  // 2. Energize 3 Pylons (Partial Confinement)
  raid.energizePylon('pylon_north');
  raid.energizePylon('pylon_south');
  raid.energizePylon('pylon_east');
  Assert.isTrue(!raid.isMagneticConfinementActive && raid.titanHealth === 40000, 'Confinement should require all 4 pylons');

  // 3. Energize 4th Pylon (Full Confinement Active -> 10,000 damage)
  const isFullConfinement = raid.energizePylon('pylon_west');
  Assert.isTrue(isFullConfinement && raid.isMagneticConfinementActive, 'Failed to activate full magnetic confinement');
  Assert.isTrue(raid.titanHealth === 30000, 'Titan failed to take 10000 confinement damage');

  console.log('✓ All Supernova Collapse Raid Boss tests passed successfully.');
}
