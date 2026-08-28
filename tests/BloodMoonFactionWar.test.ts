/**
 * BloodMoonFactionWar.test.ts
 * Tests for Server-Wide Blood Moon Celestial Events and Faction War Scores.
 */

import { BloodMoonWarManager, MoonCyclePhase } from '../src/network/blood_moon_war/BloodMoonWarManager';
import { Assert } from '../src/core/diagnostics/Assert';

export function runBloodMoonWarTests(): void {
  console.log('--- Running Blood Moon Faction War Tests ---');

  // 1. Initial State Test
  const war = new BloodMoonWarManager();
  Assert.isTrue(war.currentPhase === MoonCyclePhase.WAXING_CRESCENT, 'Initial moon phase should be Waxing Crescent');
  Assert.isTrue(war.getVampireLifestealMultiplier() === 1.0, 'Default lifesteal multiplier should be 1.0');

  // 2. Trigger Blood Moon Event Test
  war.triggerBloodMoon(86400);
  Assert.isTrue(war.currentPhase === MoonCyclePhase.BLOOD_MOON_ECLIPSE, 'Moon phase failed to transition to Blood Moon');
  Assert.isTrue(war.getVampireLifestealMultiplier() === 2.0, 'Vampires should have 2.0x lifesteal during Blood Moon');
  Assert.isTrue(war.getInquisitorHolyDamageMultiplier() === 1.5, 'Inquisitors should have 1.5x holy damage during Blood Moon');

  // 3. Faction Kill Score Tracking Test
  war.recordFactionKill('VAMPIRE');
  war.recordFactionKill('VAMPIRE');
  war.recordFactionKill('INQUISITOR');
  Assert.isTrue(war.vampireWarScore === 50 && war.inquisitorWarScore === 25, 'Faction war score tracking mismatch');

  console.log('✓ All Blood Moon Faction War tests passed successfully.');
}
