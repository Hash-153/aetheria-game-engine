/**
 * SonicChoirRaidBoss.test.ts
 * Tests for 15-Player Cooperative Sonic Choir Raid Boss, Harmonic Triad Chord Matching, and Golem Defeat.
 */

import { SonicChoirRaidManager } from '../src/network/sonic_choir/SonicChoirRaidManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runSonicChoirTests(): void {
  console.log('--- Running Sonic Choir Raid Boss Tests ---');

  // 1. Initial State Test
  const choirRaid = new SonicChoirRaidManager('raid_sonic_choir_01');
  Assert.isTrue(choirRaid.bossHealth === 25000, 'Initial boss health should be 25000');
  Assert.isTrue(!choirRaid.isHarmonicTriadActive, 'Harmonic triad should not be active initially');

  // 2. Channel Individual Notes Test
  choirRaid.channelNote('player_tenor', 'ROOT_C');
  Assert.isTrue(!choirRaid.isHarmonicTriadActive, 'Triad should require all 3 notes');

  choirRaid.channelNote('player_soprano', 'MAJOR_THIRD_E');
  Assert.isTrue(!choirRaid.isHarmonicTriadActive, 'Triad should require perfect fifth');

  // 3. Complete Triad with Perfect Fifth
  const triadComplete = choirRaid.channelNote('player_alto', 'PERFECT_FIFTH_G');
  Assert.isTrue(triadComplete && choirRaid.isHarmonicTriadActive, 'Failed to activate harmonic chord triad');
  Assert.isTrue(choirRaid.bossHealth === 20000, 'Boss failed to take 5000 harmonic resonance damage');

  console.log('✓ All Sonic Choir Raid Boss tests passed successfully.');
}
